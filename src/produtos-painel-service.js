export async function garantirCadastroProdutos(env) {
  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS produtos_painel_config (
      codigo_produto TEXT PRIMARY KEY,
      pacotes_por_caixa INTEGER,
      cmv REAL,
      grupo TEXT NOT NULL DEFAULT '',
      habilitado INTEGER NOT NULL DEFAULT 0,
      unidade_sankhya TEXT NOT NULL DEFAULT '',
      atualizado_em TEXT NOT NULL,
      atualizado_por TEXT NOT NULL
    )
  `).run();

  const colunas = await env.DB.prepare(
    'PRAGMA table_info(produtos_painel_config)'
  ).all();

  const possuiCmv = (colunas.results || []).some(coluna =>
    String(coluna.name || '').toLowerCase() === 'cmv'
  );

    if (!possuiCmv) {
    try {
      await env.DB.prepare(
        'ALTER TABLE produtos_painel_config ADD COLUMN cmv REAL'
      ).run();
    } catch (erro) {
      if (!/duplicate column name/i.test(String(erro?.message || erro))) {
        throw erro;
      }
    }
  }

  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS grupos_produtos (
      nome TEXT PRIMARY KEY COLLATE NOCASE,
      criado_em TEXT NOT NULL,
      criado_por TEXT NOT NULL
    )
  `).run();

  await env.DB.prepare(`
    INSERT OR IGNORE INTO grupos_produtos (
      nome,
      criado_em,
      criado_por
    )
    SELECT
      TRIM(grupo),
      datetime('now'),
      'MIGRACAO'
    FROM produtos_painel_config
    WHERE TRIM(grupo) <> ''
    GROUP BY TRIM(grupo)
  `).run();
}

function normalizarNomeGrupo(valor) {
  return String(valor || '')
    .trim()
    .replace(/\s+/g, ' ');
}

export async function listarGruposProdutos(env) {
  await garantirCadastroProdutos(env);

  const resultado = await env.DB.prepare(`
    SELECT nome
    FROM grupos_produtos
    ORDER BY nome COLLATE NOCASE
  `).all();

  return (resultado.results || []).map(function(grupo) {
    return String(grupo.nome || '').trim();
  });
}

export async function criarGrupoProduto(env, nome, usuario) {
  const grupo = normalizarNomeGrupo(nome);

  if (!grupo || grupo.length > 80) {
    return {
      error:
        'Informe um nome de grupo entre 1 e 80 caracteres.',
      status: 400
    };
  }

  await garantirCadastroProdutos(env);

  const existente = await env.DB.prepare(`
    SELECT nome
    FROM grupos_produtos
    WHERE nome COLLATE NOCASE = ?
  `).bind(grupo).first();

  if (existente) {
    return {
      error: 'Este grupo já está cadastrado.',
      status: 409
    };
  }

  const agora = new Date().toISOString();

  await env.DB.batch([
    env.DB.prepare(`
      INSERT INTO grupos_produtos (
        nome,
        criado_em,
        criado_por
      )
      VALUES (?, ?, ?)
    `).bind(grupo, agora, usuario),

    env.DB.prepare(`
      INSERT INTO audit_log (
        id,
        created_at,
        username,
        action,
        detail
      )
      VALUES (?, ?, ?, ?, ?)
    `).bind(
      crypto.randomUUID(),
      agora,
      usuario,
      'GRUPO_PRODUTO_CRIADO',
      JSON.stringify({ grupo })
    )
  ]);

  return { grupo };
}

async function consultarProdutosOmie(env, codigo = '') {
  const familiaPaFinalizado = '2908677332';

  if (codigo && !/^\d{1,10}$/.test(codigo)) {
    throw new Error('Código de produto inválido.');
  }

  if (!env.OMIE_APP_KEY || !env.OMIE_APP_SECRET) {
    throw new Error('A integração com o Omie não está configurada.');
  }

  async function chamarOmie(call, parametros) {
    for (let tentativa = 0; tentativa < 2; tentativa++) {
      const resposta = await fetch('https://app.omie.com.br/api/v1/geral/produtos/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          call,
          app_key: env.OMIE_APP_KEY,
          app_secret: env.OMIE_APP_SECRET,
          param: [parametros]
        })
      });

      const dados = await resposta.json().catch(() => null);

      if (resposta.ok && dados && !dados.faultcode) return dados;

      const mensagem = String(dados?.faultstring || '');
      const redundante = /REDUNDANT|consumo redundante/i.test(mensagem);
      const prazo = /aguarde\s+(\d+)\s+segundos?/i.exec(mensagem);
      const segundos = prazo ? Number(prazo[1]) : 5;

      if (
        call === 'ListarProdutos' &&
        tentativa === 0 &&
        redundante &&
        segundos <= 25
      ) {
        await new Promise(resolve => setTimeout(resolve, (segundos + 1) * 1000));
        continue;
      }

      const codigo = String(dados?.faultcode || '').trim();
      const codigoSeguro = /^[A-Za-z0-9_.:-]{1,60}$/.test(codigo)
        ? ' · ' + codigo
        : '';

      throw new Error(
        'Não foi possível consultar os produtos no Omie (HTTP ' +
          resposta.status + codigoSeguro +
          (redundante ? ' · REDUNDANT' : '') + ').'
      );
    }
  }

  function normalizarProduto(item) {
    const codigoProduto = String(item?.codigo ?? '').trim();
    const codigoProdutoOmie = String(item?.codigo_produto ?? '').trim();
    const produto = String(item?.descricao ?? '').trim();
    const unidade = String(item?.unidade ?? '').trim().toUpperCase();

    if (
      String(item?.codigo_familia) !== familiaPaFinalizado ||
      !/^\d{1,10}$/.test(codigoProduto) ||
      !/^[1-9]\d*$/.test(codigoProdutoOmie) ||
      !produto || !unidade ||
      !['S', 'N'].includes(item.inativo)
    ) {
      throw new Error('Um produto do Omie veio com cadastro incompleto ou fora da família PA FINALIZADO.');
    }

    return {
      codigoProduto,
      codigoProdutoOmie,
      produto,
      // Nomes mantidos por compatibilidade com a tela e o banco atuais.
      unidadeSankhya: unidade,
      ativoSankhya: item.inativo === 'N'
    };
  }

  if (codigo) {
    const item = await chamarOmie('ConsultarProduto', { codigo });

    if (
      String(item.codigo ?? '').trim() !== codigo ||
      String(item.codigo_familia) !== familiaPaFinalizado
    ) {
      return [];
    }

    return [normalizarProduto(item)];
  }

  const produtos = [];
  const codigos = new Set();
  let totalPaginas = 1;
  let totalRegistros = 0;

  for (let pagina = 1; pagina <= totalPaginas; pagina++) {
    const dados = await chamarOmie('ListarProdutos', {
      pagina,
      registros_por_pagina: 50,
      filtrar_apenas_familia: familiaPaFinalizado,
      filtrar_apenas_omiepdv: 'N',
      apenas_importado_api: 'N'
    });

    if (pagina === 1) {
      totalPaginas = dados.total_de_paginas;
      totalRegistros = dados.total_de_registros;
    }

    if (
      dados.pagina !== pagina ||
      !Number.isSafeInteger(totalPaginas) || totalPaginas < 1 ||
      !Number.isSafeInteger(totalRegistros) || totalRegistros < 1 ||
      dados.total_de_paginas !== totalPaginas ||
      dados.total_de_registros !== totalRegistros ||
      !Array.isArray(dados.produto_servico_cadastro) ||
      !dados.produto_servico_cadastro.length
    ) {
      throw new Error('O Omie não confirmou a lista completa da família PA FINALIZADO.');
    }

    for (const item of dados.produto_servico_cadastro) {
      const produto = normalizarProduto(item);

      if (codigos.has(produto.codigoProduto)) {
        throw new Error('O Omie retornou um código de produto duplicado.');
      }

      codigos.add(produto.codigoProduto);
      produtos.push(produto);
    }
  }

  if (produtos.length !== totalRegistros) {
    throw new Error('A quantidade de produtos não confere com o total do Omie.');
  }

  return produtos.sort((a, b) => a.produto.localeCompare(b.produto, 'pt-BR'));
}


function juntarConfiguracao(produto, configuracao) {
  const pacotes = Number(configuracao?.pacotes_por_caixa);
  const cmv = configuracao?.cmv == null
    ? null
    : Number(configuracao.cmv);
  const grupo = String(configuracao?.grupo || '').trim();

  const unidadeConfirmada =
    !!configuracao &&
    configuracao.unidade_sankhya === produto.unidadeSankhya;

  const configurado =
    Number.isInteger(pacotes) &&
    pacotes > 0 &&
    !!grupo &&
    unidadeConfirmada;

  const habilitado =
    produto.ativoSankhya &&
    configurado &&
    Number(configuracao?.habilitado) === 1;

  let situacao = 'Pendente de configuração';

  if (!produto.ativoSankhya) {
    situacao = 'Inativo no Sankhya';
  } else if (configuracao && !unidadeConfirmada) {
    situacao = 'Revisar unidade de venda';
  } else if (configurado) {
    situacao = habilitado ? 'Habilitado' : 'Fora do painel';
  }

  return {
    ...produto,
    pacotesPorCaixa: pacotes > 0 ? pacotes : null,
    cmv: Number.isFinite(cmv) && cmv >= 0 ? cmv : null,
    grupo,
    habilitado,
    configurado,
    situacao,
    atualizadoEm: configuracao?.atualizado_em || null
  };
}

async function listarCatalogoProdutosComCache(env) {
  const validade = 2 * 60_000;
  const limiteReuso = 10 * 60_000;

  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS produtos_catalogo_omie_cache (
      id INTEGER PRIMARY KEY,
      resultado TEXT,
      consultado_em INTEGER NOT NULL DEFAULT 0,
      reserva TEXT,
      reservado_ate INTEGER NOT NULL DEFAULT 0
    )
  `).run();

  await env.DB.prepare(`
    INSERT OR IGNORE INTO produtos_catalogo_omie_cache (id) VALUES (1)
  `).run();

  const ler = () => env.DB.prepare(`
    SELECT resultado, consultado_em
    FROM produtos_catalogo_omie_cache
    WHERE id = 1
  `).first();

  function reaproveitar(registro, prazo) {
    if (!registro?.resultado || Date.now() - registro.consultado_em >= prazo) {
      return null;
    }

    const produtos = JSON.parse(registro.resultado);
    return Array.isArray(produtos) ? produtos : null;
  }

  const salvo = await ler();
  const recente = reaproveitar(salvo, validade);
  if (recente) return recente;

  const agora = Date.now();
  const reserva = crypto.randomUUID();

  const bloqueio = await env.DB.prepare(`
    UPDATE produtos_catalogo_omie_cache
    SET reserva = ?, reservado_ate = ?
    WHERE id = 1
      AND reservado_ate <= ?
      AND (resultado IS NULL OR consultado_em <= ?)
  `).bind(reserva, agora + 120_000, agora, agora - validade).run();

  if (bloqueio.meta.changes === 0) {
    const anterior = reaproveitar(salvo, limiteReuso);
    if (anterior) return anterior;

    for (let tentativa = 0; tentativa < 30; tentativa++) {
      const pronto = reaproveitar(await ler(), validade);
      if (pronto) return pronto;

      await new Promise(resolve => setTimeout(resolve, 1000));
    }

    throw new Error('A lista de produtos ainda está sendo atualizada. Tente novamente em instantes.');
  }

  try {
    const produtos = await consultarProdutosOmie(env);

    await env.DB.prepare(`
      UPDATE produtos_catalogo_omie_cache
      SET resultado = ?, consultado_em = ?
      WHERE id = 1 AND reserva = ?
    `).bind(JSON.stringify(produtos), Date.now(), reserva).run();

    return produtos;
  } catch (erro) {
    const anterior = reaproveitar(salvo, limiteReuso);
    if (anterior) return anterior;
    throw erro;
  } finally {
    await env.DB.prepare(`
      UPDATE produtos_catalogo_omie_cache
      SET reserva = NULL, reservado_ate = 0
      WHERE id = 1 AND reserva = ?
    `).bind(reserva).run();
  }
}

export async function listarCadastroProdutos(env) {
  await garantirCadastroProdutos(env);

    const [
    produtos,
    cadastro,
    grupos
  ] = await Promise.all([
    listarCatalogoProdutosComCache(env),

    env.DB.prepare(`
      SELECT *
      FROM produtos_painel_config
    `).all(),

    listarGruposProdutos(env)
  ]);

  const configuracoes = new Map(
    (cadastro.results || []).map(item => [
      String(item.codigo_produto),
      item
    ])
  );

  return {
    produtos: produtos.map(produto => juntarConfiguracao(
      produto,
      configuracoes.get(produto.codigoProduto)
    )),

        grupos
  };
}

export async function listarCmvProdutosConfigurados(env) {
  await garantirCadastroProdutos(env);

  const cadastro = await env.DB.prepare(`
    SELECT codigo_produto, cmv
    FROM produtos_painel_config
    WHERE cmv IS NOT NULL
      AND cmv >= 0
  `).all();

  return new Map(
    (cadastro.results || []).map(item => [
      String(item.codigo_produto || '').trim(),
      Number(item.cmv)
    ]).filter(([, cmv]) => Number.isFinite(cmv))
  );
}

export async function salvarConfiguracaoProduto(
  env,
  dados,
  usuario
) {
  const invalido = mensagem => ({
    error: mensagem,
    status: 400
  });

  if (
    !dados ||
    typeof dados !== 'object' ||
    Array.isArray(dados)
  ) {
    return invalido('Dados do produto inválidos.');
  }

  const codigo = String(dados.codigoProduto ?? '').trim();

  if (!/^\d+$/.test(codigo) || codigo.length > 10) {
    return invalido('Código do produto inválido.');
  }

  if (typeof dados.habilitado !== 'boolean') {
    return invalido(
      'Informe se o produto participa do painel.'
    );
  }

  if (
    typeof dados.grupo !== 'string' ||
    dados.grupo.length > 80
  ) {
    return invalido(
      'O grupo deve ter no máximo 80 caracteres.'
    );
  }

  let grupo = dados.grupo.trim().replace(/\s+/g, ' ');
  const pacotes = dados.pacotesPorCaixa;
  const cmv = dados.cmv;

  if (
    pacotes !== null &&
    (
      typeof pacotes !== 'number' ||
      !Number.isInteger(pacotes) ||
      pacotes <= 0 ||
      pacotes > 1000000
    )
  ) {
    return invalido(
      'Informe uma quantidade inteira de pacotes por caixa, maior que zero.'
    );
  }

  if (
    cmv !== null &&
    (
      typeof cmv !== 'number' ||
      !Number.isFinite(cmv) ||
      cmv < 0 ||
      cmv > 1000000000
    )
  ) {
    return invalido(
      'Informe um CMV válido, igual ou maior que zero.'
    );
  }

  if (dados.habilitado && (!pacotes || !grupo)) {
    return invalido(
      'Preencha os pacotes por caixa e o grupo antes de habilitar.'
    );
  }

    const [produto] = await consultarProdutosOmie(
    env,
    codigo
  );

  if (!produto) {
    return invalido(
      'Produto não encontrado como Venda (fabricação própria) no Sankhya.'
    );
  }

  if (dados.habilitado && !produto.ativoSankhya) {
    return invalido(
      'Um produto inativo no Sankhya não pode ser habilitado.'
    );
  }

    const grupos = await listarGruposProdutos(env);

  const grupoCadastrado = grupos.find(function(nome) {
    return nome.toLocaleLowerCase('pt-BR') ===
      grupo.toLocaleLowerCase('pt-BR');
  });

  if (grupo && !grupoCadastrado) {
    return invalido(
      'Cadastre o grupo global antes de vinculá-lo ao produto.'
    );
  }

  grupo = grupoCadastrado || '';

  const agora = new Date().toISOString();

  const registro = {
    codigo_produto: produto.codigoProduto,
    pacotes_por_caixa: pacotes,
    cmv,
    grupo,
    habilitado: dados.habilitado ? 1 : 0,
    unidade_sankhya: produto.unidadeSankhya,
    atualizado_em: agora,
    atualizado_por: usuario
  };

  // Salva a configuração e o histórico no mesmo lote.
  await env.DB.batch([
    env.DB.prepare(`
      INSERT INTO produtos_painel_config (
        codigo_produto,
        pacotes_por_caixa,
        cmv,
        grupo,
        habilitado,
        unidade_sankhya,
        atualizado_em,
        atualizado_por
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)

      ON CONFLICT(codigo_produto) DO UPDATE SET
        pacotes_por_caixa = excluded.pacotes_por_caixa,
        cmv = excluded.cmv,
        grupo = excluded.grupo,
        habilitado = excluded.habilitado,
        unidade_sankhya = excluded.unidade_sankhya,
        atualizado_em = excluded.atualizado_em,
        atualizado_por = excluded.atualizado_por
    `).bind(
      registro.codigo_produto,
      pacotes,
      cmv,
      grupo,
      registro.habilitado,
      produto.unidadeSankhya,
      agora,
      usuario
    ),

    env.DB.prepare(`
      INSERT INTO audit_log (
        id,
        created_at,
        username,
        action,
        detail
      )
      VALUES (?, ?, ?, ?, ?)
    `).bind(
      crypto.randomUUID(),
      agora,
      usuario,
      'PRODUTO_PAINEL_CONFIGURADO',
      JSON.stringify(registro)
    )
  ]);

  return {
    ok: true,
    produto: juntarConfiguracao(produto, registro)
  };
}

export async function salvarConfiguracoesProdutos(
  env,
  configuracoes,
  usuario
) {
  if (
    !Array.isArray(configuracoes) ||
    configuracoes.length === 0
  ) {
    return {
      error: 'Nenhuma alteração de produto foi informada.',
      status: 400
    };
  }

  if (configuracoes.length > 1000) {
    return {
      error: 'Quantidade máxima de produtos excedida.',
      status: 400
    };
  }

  const produtos = [];

  for (let indice = 0; indice < configuracoes.length; indice++) {
    const resultado = await salvarConfiguracaoProduto(
      env,
      configuracoes[indice],
      usuario
    );

    if (resultado.error) {
      return {
        error:
          'Produto ' + (indice + 1) + ': ' +
          resultado.error,
        status: resultado.status || 400
      };
    }

    produtos.push(resultado.produto);
  }

  return {
    ok: true,
    produtos
  };
}

export async function listarProdutosHabilitadosPainel(env) {
  const cadastro = await listarCadastroProdutos(env);

  return cadastro.produtos.filter(
    produto => produto.habilitado
  );
}
