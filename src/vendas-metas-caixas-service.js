import {
  listarCadastroProdutos,
  listarProdutosHabilitadosPainel
} from './produtos-painel-service.js';

const LIMITE = 999999999.99;

export async function garantirMetasPainel(env) {
  await env.DB.batch([
    env.DB.prepare(`
      CREATE TABLE IF NOT EXISTS vendas_metas_vendedores (
        codigo_vendedor TEXT PRIMARY KEY,
        vendedor TEXT NOT NULL,
        meta REAL NOT NULL DEFAULT 0,
        atualizado_em TEXT NOT NULL
      )
    `),

    env.DB.prepare(`
      CREATE TABLE IF NOT EXISTS vendas_meta_empresa (
        id INTEGER PRIMARY KEY,
        meta REAL NOT NULL DEFAULT 0,
        atualizado_em TEXT NOT NULL
      )
    `),

    env.DB.prepare(`
      CREATE TABLE IF NOT EXISTS vendas_metas_caixas (
        codigo_vendedor TEXT NOT NULL,
        codigo_produto TEXT NOT NULL,
        meta_caixas REAL NOT NULL DEFAULT 0,
        atualizado_em TEXT NOT NULL,
        atualizado_por TEXT NOT NULL,
        PRIMARY KEY (codigo_vendedor, codigo_produto)
      )
    `)
  ]);
}

export async function listarMetasCaixas(env) {
  await garantirMetasPainel(env);

  const resultado = await env.DB.prepare(`
    SELECT
      codigo_vendedor AS codigoVendedor,
      codigo_produto AS codigoProduto,
      meta_caixas AS metaCaixas
    FROM vendas_metas_caixas
  `).all();

  return resultado.results || [];
}

async function consultar(token, sql) {
  const resposta = await fetch(
    'https://api.sankhya.com.br/gateway/v1/mge/service.sbr?serviceName=DbExplorerSP.executeQuery&outputType=json',
    {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        serviceName: 'DbExplorerSP.executeQuery',
        requestBody: { sql }
      })
    }
  );

  const dados = await resposta.json();

  if (
    !resposta.ok ||
    String(dados.status) === '0' ||
    !Array.isArray(dados.responseBody?.rows)
  ) {
    throw new Error(
      dados.statusMessage || 'Não foi possível consultar o Sankhya.'
    );
  }

  return dados.responseBody.rows;
}

async function autenticar(env) {
  const resposta = await fetch(
    'https://api.sankhya.com.br/authenticate',
    {
      method: 'POST',
      headers: {
        'X-Token': env.SANKHYA_X_TOKEN,
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        client_id: env.SANKHYA_CLIENT_ID,
        client_secret: env.SANKHYA_CLIENT_SECRET,
        grant_type: 'client_credentials'
      }).toString()
    }
  );

  const dados = await resposta.json();

  if (!resposta.ok || !dados.access_token) {
    throw new Error('Autenticação Sankhya recusada.');
  }

  return dados.access_token;
}

export async function listarVendedoresCadastrados(env) {
  const resultado = await env.DB.prepare(`
    SELECT
      uv.codigo_vendedor AS codigoVendedor,
      u.username AS usuario,
      u.nome AS nome
    FROM usuarios_vendedores uv
    INNER JOIN users u
      ON u.id = uv.user_id
    ORDER BY u.username
  `).all();

  return (resultado.results || [])
    .map(function(vendedor) {
      return {
        codigoVendedor: String(
          vendedor.codigoVendedor || ''
        ).trim(),
        usuario: String(vendedor.usuario || '').trim(),
        nome: String(vendedor.nome || '').trim()
      };
    })
    .filter(function(vendedor) {
      return /^\d+$/.test(vendedor.codigoVendedor);
    });
}

export async function carregarCadastroMetasPainel(env) {
  await garantirMetasPainel(env);

  const [vendedoresCadastrados, produtos, metas, empresa, caixas] =
    await Promise.all([
      listarVendedoresCadastrados(env),
      listarCadastroProdutos(env).then(cadastro => cadastro.produtos),

      env.DB.prepare(`
        SELECT codigo_vendedor AS codigoVendedor, meta
        FROM vendas_metas_vendedores
      `).all(),

      env.DB.prepare(`
        SELECT meta
        FROM vendas_meta_empresa
        WHERE id = 1
      `).first(),

      listarMetasCaixas(env)
    ]);

  const metasPorCodigo = new Map(
    (metas.results || []).map(meta => [
      String(meta.codigoVendedor),
      Number(meta.meta) || 0
    ])
  );

  const vendedores = new Map();

  for (const cadastrado of vendedoresCadastrados) {
    const codigo = cadastrado.codigoVendedor;

    vendedores.set(codigo, {
      codigoVendedor: codigo,
      vendedor: cadastrado.nome ||
        (cadastrado.usuario || 'SEM VENDEDOR').toUpperCase(),
      meta: metasPorCodigo.get(codigo) ?? 0
    });
  }

  return {
    metaEmpresa: Number(empresa?.meta) || 0,

    vendedores: Array.from(vendedores.values()).sort((a, b) =>
      a.vendedor.localeCompare(b.vendedor, 'pt-BR')
    ),

    produtos: produtos.map(produto => ({
      codigoProduto: String(produto.codigoProduto),
      produto: produto.produto,
      grupo: produto.grupo,
      pacotesPorCaixa: produto.pacotesPorCaixa
    })),

    metasCaixas: caixas.filter(meta =>
      vendedores.has(String(meta.codigoVendedor))
    )
  };
}
function valorValido(valor) {
  return (
    typeof valor === 'number' &&
    Number.isFinite(valor) &&
    valor >= 0 &&
    valor <= LIMITE
  );
}

async function salvarEdicaoMetasSelecionadas(env, edicao, usuario) {
  const invalido = error => ({ error, status: 400 });
  const financeiras = edicao?.financeiras;
  const caixas = edicao?.caixas;

  if (!Array.isArray(financeiras) || !Array.isArray(caixas) ||
      financeiras.length + caixas.length === 0) {
    return invalido('Nenhuma meta alterada.');
  }

  const vendedores = new Map(
    (await listarVendedoresCadastrados(env)).map(item => [
      item.codigoVendedor, item
    ])
  );

  const produtos = caixas.length
    ? new Set((await listarCadastroProdutos(env)).produtos.map(item => String(item.codigoProduto)))
    : new Set();

  const vistosFinanceiros = new Set();
  const vistosCaixas = new Set();
  const vendedoresFinanceiros = [];
  const metasCaixas = [];
  let metaEmpresa = null;

  for (const item of financeiras) {
    if (!item || !Object.hasOwn(item, 'codigoVendedor') || !valorValido(item.meta)) {
      return invalido('Informe uma meta financeira válida.');
    }

    const codigo = item.codigoVendedor === null ? '' : String(item.codigoVendedor);
    const chave = item.codigoVendedor === null ? 'empresa' : codigo;
    const vendedor = vendedores.get(codigo);

    if (vistosFinanceiros.has(chave) ||
        (item.codigoVendedor !== null && !vendedor)) {
      return invalido('A edição contém uma meta repetida ou um vendedor não cadastrado.');
    }

    vistosFinanceiros.add(chave);

    if (item.codigoVendedor === null) {
      metaEmpresa = item.meta;
    } else {
      vendedoresFinanceiros.push({
        codigo,
        nome: vendedor.nome || vendedor.usuario,
        meta: item.meta
      });
    }
  }

  for (const item of caixas) {
    const vendedor = String(item?.codigoVendedor ?? '');
    const produto = String(item?.codigoProduto ?? '');
    const chave = vendedor + ':' + produto;

    if (!vendedores.has(vendedor) || !produtos.has(produto) ||
        vistosCaixas.has(chave) || !valorValido(item?.metaCaixas)) {
      return invalido('Confira o vendedor, o produto e a meta em caixas.');
    }

    vistosCaixas.add(chave);
    metasCaixas.push({ vendedor, produto, meta: item.metaCaixas });
  }

  await garantirMetasPainel(env);
  const agora = new Date().toISOString();
  const comandos = [];

  if (metaEmpresa !== null) {
    comandos.push(env.DB.prepare(`
      INSERT INTO vendas_meta_empresa (id, meta, atualizado_em)
      VALUES (1, ?, ?)
      ON CONFLICT(id) DO UPDATE SET
        meta = excluded.meta,
        atualizado_em = excluded.atualizado_em
    `).bind(metaEmpresa, agora));
  }

  if (vendedoresFinanceiros.length) {
    comandos.push(env.DB.prepare(`
      INSERT INTO vendas_metas_vendedores
        (codigo_vendedor, vendedor, meta, atualizado_em)
      SELECT json_extract(value, '$.codigo'), json_extract(value, '$.nome'),
             json_extract(value, '$.meta'), ?
      FROM json_each(?)
      WHERE 1
      ON CONFLICT(codigo_vendedor) DO UPDATE SET
        meta = excluded.meta,
        atualizado_em = excluded.atualizado_em
    `).bind(agora, JSON.stringify(vendedoresFinanceiros)));
  }

  if (metasCaixas.length) {
    comandos.push(env.DB.prepare(`
      INSERT INTO vendas_metas_caixas
        (codigo_vendedor, codigo_produto, meta_caixas, atualizado_em, atualizado_por)
      SELECT json_extract(value, '$.vendedor'), json_extract(value, '$.produto'),
             json_extract(value, '$.meta'), ?, ?
      FROM json_each(?)
      WHERE 1
      ON CONFLICT(codigo_vendedor, codigo_produto) DO UPDATE SET
        meta_caixas = excluded.meta_caixas,
        atualizado_em = excluded.atualizado_em,
        atualizado_por = excluded.atualizado_por
    `).bind(agora, usuario, JSON.stringify(metasCaixas)));
  }

  comandos.push(env.DB.prepare(`
    INSERT INTO audit_log (id, created_at, username, action, detail)
    VALUES (?, ?, ?, ?, ?)
  `).bind(
    crypto.randomUUID(),
    agora,
    usuario,
    'METAS_VENDAS_ATUALIZADAS',
    JSON.stringify({ financeiras, caixas })
  ));

  await env.DB.batch(comandos);
  return { ok: true };
}

export async function salvarMetasPainel(env, dados, usuario) {
  if (dados && Object.hasOwn(dados, 'edicaoMetas')) {
    return salvarEdicaoMetasSelecionadas(env, dados.edicaoMetas, usuario);
  }
  if (
    !dados ||
    typeof dados !== 'object' ||
    Array.isArray(dados)
  ) {
    return {
      error: 'Dados de metas inválidos.',
      status: 400
    };
  }

  if (Object.hasOwn(dados, 'metasFinanceiras')) {
    const metas = dados.metasFinanceiras;
    const invalido = error => ({ error, status: 400 });

    if (!Array.isArray(metas) || !metas.length || metas.length > 100) {
      return invalido('Selecione de 1 a 100 metas para salvar.');
    }

    const vendedores = new Map(
      (await listarVendedoresCadastrados(env)).map(v => [v.codigoVendedor, v])
    );
    const vistos = new Set();
    const comandos = [];
    const agora = new Date().toISOString();

    await garantirMetasPainel(env);

    for (const item of metas) {
      if (!item || !Object.hasOwn(item, 'codigoVendedor') || !valorValido(item.meta)) {
        return invalido('Informe uma meta financeira válida.');
      }

      const empresa = item.codigoVendedor === null;
      const codigo = empresa ? 'empresa' : String(item.codigoVendedor);
      const vendedor = vendedores.get(codigo);

      if (vistos.has(codigo) || (!empresa && !vendedor)) {
        return invalido('A seleção contém uma meta repetida ou um vendedor não cadastrado.');
      }

      vistos.add(codigo);

      if (empresa) {
        comandos.push(env.DB.prepare(`
          INSERT INTO vendas_meta_empresa (id, meta, atualizado_em)
          VALUES (1, ?, ?)
          ON CONFLICT(id) DO UPDATE SET
            meta = excluded.meta,
            atualizado_em = excluded.atualizado_em
        `).bind(item.meta, agora));
      } else {
        comandos.push(env.DB.prepare(`
          INSERT INTO vendas_metas_vendedores
            (codigo_vendedor, vendedor, meta, atualizado_em)
          VALUES (?, ?, ?, ?)
          ON CONFLICT(codigo_vendedor) DO UPDATE SET
            meta = excluded.meta,
            atualizado_em = excluded.atualizado_em
        `).bind(codigo, vendedor.nome || vendedor.usuario, item.meta, agora));
      }
    }

    comandos.push(env.DB.prepare(`
      INSERT INTO audit_log (id, created_at, username, action, detail)
      VALUES (?, ?, ?, ?, ?)
    `).bind(
      crypto.randomUUID(),
      agora,
      usuario,
      'METAS_VENDAS_ATUALIZADAS',
      JSON.stringify({ metasFinanceiras: metas })
    ));

    await env.DB.batch(comandos);
    return { ok: true };
  }

  const temEmpresa = Object.hasOwn(dados, 'metaEmpresa');
  const temVendedor = Object.hasOwn(dados, 'vendedor');

  if (!temEmpresa && !temVendedor) {
    return {
      error: 'Nenhuma meta informada.',
      status: 400
    };
  }

  if (temEmpresa && !valorValido(dados.metaEmpresa)) {
    return {
      error: 'Informe uma meta financeira total válida.',
      status: 400
    };
  }

  const vendedor = dados.vendedor;

  if (temVendedor) {
    if (
      !vendedor ||
      !/^\d+$/.test(String(vendedor.codigoVendedor ?? '')) ||
      typeof vendedor.vendedor !== 'string' ||
      !vendedor.vendedor.trim() ||
      vendedor.vendedor.length > 200 ||
      !valorValido(vendedor.meta)
    ) {
      return {
        error: 'Vendedor ou meta financeira inválidos.',
        status: 400
      };
    }

        if (!Array.isArray(dados.metasCaixas)) {
      return {
        error: 'Informe as metas em caixas dos produtos.',
        status: 400
      };
    }

    const produtosHabilitados =
      await listarProdutosHabilitadosPainel(env);

    const permitidos = new Set(
      produtosHabilitados.map(
        produto => String(produto.codigoProduto)
      )
    );

    if (dados.metasCaixas.length !== permitidos.size) {
      return {
        error: 'A lista de produtos foi alterada. Recarregue a página de metas antes de salvar.',
        status: 409
      };
    }

    for (const item of dados.metasCaixas) {
      if (
        !item ||
        !permitidos.delete(String(item.codigoProduto)) ||
        !valorValido(item.metaCaixas)
      ) {
        return {
          error: 'Produto repetido, não habilitado ou meta inválida. Confira o cadastro e recarregue a página de metas.',
          status: 400
        };
      }
    }
  }

    if (temVendedor) {
    const vendedoresCadastrados =
      await listarVendedoresCadastrados(env);

    const vendedorCadastrado = vendedoresCadastrados.some(
      function(vendedorCadastrado) {
        return (
          vendedorCadastrado.codigoVendedor ===
          String(vendedor.codigoVendedor)
        );
      }
    );

    if (!vendedorCadastrado) {
      return {
        error:
          'Este código não possui um login cadastrado como vendedor.',
        status: 403
      };
    }
  }

  await garantirMetasPainel(env);

  const agora = new Date().toISOString();
  const comandos = [];

  if (temEmpresa) {
    comandos.push(
      env.DB.prepare(`
        INSERT INTO vendas_meta_empresa (
          id,
          meta,
          atualizado_em
        )
        VALUES (1, ?, ?)
        ON CONFLICT(id) DO UPDATE SET
          meta = excluded.meta,
          atualizado_em = excluded.atualizado_em
      `).bind(dados.metaEmpresa, agora)
    );
  }

  if (temVendedor) {
    comandos.push(
      env.DB.prepare(`
        INSERT INTO vendas_metas_vendedores (
          codigo_vendedor,
          vendedor,
          meta,
          atualizado_em
        )
        VALUES (?, ?, ?, ?)
        ON CONFLICT(codigo_vendedor) DO UPDATE SET
          vendedor = excluded.vendedor,
          meta = excluded.meta,
          atualizado_em = excluded.atualizado_em
      `).bind(
        String(vendedor.codigoVendedor),
        vendedor.vendedor.trim().toUpperCase(),
        vendedor.meta,
        agora
      )
    );

    for (const item of dados.metasCaixas) {
      comandos.push(
        env.DB.prepare(`
          INSERT INTO vendas_metas_caixas (
            codigo_vendedor,
            codigo_produto,
            meta_caixas,
            atualizado_em,
            atualizado_por
          )
          VALUES (?, ?, ?, ?, ?)
          ON CONFLICT(codigo_vendedor, codigo_produto)
          DO UPDATE SET
            meta_caixas = excluded.meta_caixas,
            atualizado_em = excluded.atualizado_em,
            atualizado_por = excluded.atualizado_por
        `).bind(
          String(vendedor.codigoVendedor),
          String(item.codigoProduto),
          item.metaCaixas,
          agora,
          usuario
        )
      );
    }
  }

  comandos.push(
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
      'METAS_VENDAS_ATUALIZADAS',
      JSON.stringify({
        metaEmpresa: temEmpresa ? dados.metaEmpresa : undefined,
        vendedor: temVendedor ? vendedor : undefined,
        metasCaixas: temVendedor ? dados.metasCaixas : undefined
      })
    )
  );

  await env.DB.batch(comandos);

  return { ok: true };
}
