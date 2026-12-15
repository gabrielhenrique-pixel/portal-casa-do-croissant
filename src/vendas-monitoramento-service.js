import {
  listarCaixasDoPainel
} from './vendas-caixas-painel-service.js';
import {
  listarVendedoresCadastrados
} from './vendas-metas-caixas-service.js';
import { listarCadastroProdutos } from './produtos-painel-service.js';

const META_MAXIMA = 999999999.99;

const codigosLegadosMonitoramento = new Map([
  ['1', '2894191151'],  // JACKSON
  ['2', '2894196151'],  // SERGIO MARTINS
  ['3', '2894195675'],  // MAURO
  ['4', '2894193677'],  // ADATIHARA
  ['10', '2894196303'], // EMPRESA
  ['11', '2894192166'], // GILMAR
  ['13', '2894192595'], // ERNANI
  ['17', '2894195177'], // IZAURA ROSA
  ['20', '2894191384'], // THOMAZ
  ['22', '2926577805'], // RENAN
  ['23', '2894194092'], // THIAGO
  ['24', '2926618091'], // ALTIRES
  ['25', '2926581064']  // ANA PAULA SERAFIIM
]);

async function usarCacheFaturamentoOmie(env, inicio, fim, consultar) {
  const chave = 'v1:' + inicio + ':' + fim;
  const validadeMs = 90_000;

  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS vendas_omie_cache_periodo (
      chave TEXT PRIMARY KEY,
      resultado TEXT,
      consultado_em INTEGER NOT NULL DEFAULT 0,
      reservado_ate INTEGER NOT NULL DEFAULT 0,
      reserva TEXT
    )
  `).run();

  await env.DB.prepare(`
    INSERT OR IGNORE INTO vendas_omie_cache_periodo (chave)
    VALUES (?)
  `).bind(chave).run();

  const ler = () => env.DB.prepare(`
    SELECT resultado, consultado_em
    FROM vendas_omie_cache_periodo
    WHERE chave = ?
  `).bind(chave).first();

  const montar = (registro, desatualizado) => ({
    notas: JSON.parse(registro.resultado),
    consultadoEm: new Date(registro.consultado_em).toISOString(),
    desatualizado
  });

  const salvo = await ler();
  const agora = Date.now();

  if (salvo?.resultado && agora - salvo.consultado_em < validadeMs) {
    return montar(salvo, false);
  }

  const reserva = crypto.randomUUID();
  const atualizacao = await env.DB.prepare(`
    UPDATE vendas_omie_cache_periodo
    SET reserva = ?, reservado_ate = ?
    WHERE chave = ?
      AND reservado_ate <= ?
      AND (resultado IS NULL OR consultado_em <= ?)
  `).bind(reserva, agora + 180_000, chave, agora, agora - validadeMs).run();

  if (atualizacao.meta.changes === 0) {
    for (let tentativa = 0; tentativa <= 25; tentativa++) {
      const pronto = await ler();

      if (pronto?.resultado) {
        return montar(pronto, Date.now() - pronto.consultado_em >= validadeMs);
      }

      if (tentativa < 25) {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }

    return {
      error: 'A primeira consulta deste período ainda não terminou. Tente novamente em instantes.',
      status: 503
    };
  }

  let novo;

  try {
    novo = await consultar();
  } catch (erro) {
    if (inicio.startsWith('pedidos-abertos-v1:')) {
      let detalhe = String(erro?.message || erro?.name || 'Erro sem detalhe');

      for (const credencial of [env.OMIE_APP_KEY, env.OMIE_APP_SECRET]) {
        if (credencial) {
          detalhe = detalhe.split(String(credencial)).join('[oculto]');
        }
      }

      console.error('[PEDIDOS_ABERTOS_OMIE]', detalhe.slice(0, 400));
    }

    let codigo = '';

    if (inicio.startsWith('pedidos-abertos-v1:')) {
      const mensagem = String(erro?.message || '');

      if (/too many subrequests/i.test(mensagem)) {
        codigo = 'LIMITE_DE_CHAMADAS';
      } else if (/timeout|timed out|abort/i.test(mensagem)) {
        codigo = 'TEMPO_ESGOTADO';
      } else if (/network|fetch failed|connection|socket/i.test(mensagem)) {
        codigo = 'FALHA_DE_CONEXAO';
      } else if (/cannot read properties of (null|undefined)/i.test(mensagem)) {
        codigo = 'REGISTRO_INCOMPLETO';
      } else {
        codigo = 'ERRO_NAO_CLASSIFICADO';
      }
    }

    novo = {
      error: codigo
        ? 'Não foi possível consultar os pedidos no Omie. Código: ' + codigo
        : 'Não foi possível consultar as notas no Omie.',
      status: 502
    };
  }

  if (novo.error) {
    await env.DB.prepare(`
      UPDATE vendas_omie_cache_periodo
      SET reserva = NULL, reservado_ate = ?
      WHERE chave = ? AND reserva = ?
    `).bind(Date.now() + 45_000, chave, reserva).run();

    return salvo?.resultado ? montar(salvo, true) : novo;
  }

  const consultadoEm = Date.now();

  await env.DB.prepare(`
    UPDATE vendas_omie_cache_periodo
    SET resultado = ?, consultado_em = ?, reserva = NULL, reservado_ate = 0
    WHERE chave = ? AND reserva = ?
  `).bind(JSON.stringify(novo.notas), consultadoEm, chave, reserva).run();

  return {
    notas: novo.notas,
    consultadoEm: new Date(consultadoEm).toISOString(),
    desatualizado: false
  };
}

export async function listarNotasDevolucaoOmie(env, inicio, fim) {
  return usarCacheFaturamentoOmie(
    env,
    'devolucoes-detalhadas-com-item:' + inicio,
    fim,
    async () => {
      const dataBr = data => data.split('-').reverse().join('/');
      const notasVistas = new Set();
      let totalPaginas = 1;
      let totalRegistros = 0;
      const notas = [];

      for (let pagina = 1; pagina <= totalPaginas; pagina++) {
        const resposta = await fetch(
          'https://app.omie.com.br/api/v1/produtos/nfconsultar/',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              call: 'ListarNF',
              app_key: env.OMIE_APP_KEY,
              app_secret: env.OMIE_APP_SECRET,
              param: [{
                pagina,
                registros_por_pagina: 100,
                dEmiInicial: dataBr(inicio),
                dEmiFinal: dataBr(fim),
                tpAmb: '1',
                opPedido: '13',
                cDetalhesPedido: 'S'
              }]
            })
          }
        );

        const dados = await resposta.json().catch(() => null);
        const paginas = dados?.total_de_paginas;
        const registros = dados?.total_de_registros;

        if (
          !resposta.ok || dados?.faultcode ||
          !Array.isArray(dados?.nfCadastro) ||
          !Number.isInteger(paginas) || paginas < 0 || paginas > 30 ||
          !Number.isInteger(registros) || registros < 0
        ) {
          return { error: 'Não foi possível carregar as devoluções do Omie.', status: 502 };
        }

        if (pagina === 1) {
          totalPaginas = paginas;
          totalRegistros = registros;
        }

        if (
          paginas !== totalPaginas || registros !== totalRegistros ||
          (dados.nfCadastro.length > 0 && dados.pagina !== pagina)
        ) {
          return { error: 'A lista de devoluções mudou durante a consulta.', status: 502 };
        }

        for (const nota of dados.nfCadastro) {
          const id = nota.compl?.nIdNF;
          const ide = nota.ide;

          if (!id || !ide || notasVistas.has(id)) {
            return { error: 'A lista de devoluções voltou incompleta ou duplicada.', status: 502 };
          }

          notasVistas.add(id);

          if (
            String(ide.finNFe) !== '4' ||
            ide.dCan || ide.dInut || ide.cDeneg === 'S' ||
            nota.pedido?.cCancelado === 'S'
          ) continue;

          const valor = nota.total?.ICMSTot?.vNF;

          if (!Number.isFinite(valor)) {
            return { error: 'Uma devolução veio sem valor fiscal válido.', status: 502 };
          }

           notas.push({
            id: String(id),
            numeroNota: String(ide.nNF || ''),
            chaveNfe: String(nota.compl?.cChaveNFe || ''),
            dataEmissao: String(ide.dEmi || ''),
            codigoParceiro: String(nota.nfDestInt?.nCodCli || ''),
            parceiro: String(nota.nfDestInt?.cRazao || ''),
            valorCentavos: Math.round(Math.abs(valor) * 100),
            itens: (Array.isArray(nota.det) ? nota.det : []).map(item => ({
              idItem: String(item.nfProdInt?.nCodItem || ''),
              codigoProduto: String(item.nfProdInt?.nCodProd || ''),
              produto: String(item.prod?.xProd || ''),
              quantidade: item.prod?.qCom ?? null,
              unidade: String(item.prod?.uCom || ''),
              valorCentavos: Number.isFinite(item.prod?.vProd)
                ? Math.round(Math.abs(item.prod.vProd) * 100)
                : null
            }))
          });
        }
      }

      if (notasVistas.size !== totalRegistros) {
        return { error: 'O Omie não retornou todas as devoluções.', status: 502 };
      }

      return { notas };
    }
  );
}

async function consultarTotalDevolucoesOmie(env, inicio, fim) {
  const consulta = await listarNotasDevolucaoOmie(env, inicio, fim);

  if (consulta.error) return null;

  const valorCentavos = consulta.notas.reduce(
    (total, nota) => total + nota.valorCentavos,
    0
  );

  let caixas = 0;
  let quantidadeConferida = true;

  for (const nota of consulta.notas) {
    if (!nota.itens.length) quantidadeConferida = false;

    for (const item of nota.itens) {
      const unidade = String(item.unidade || '').trim().toUpperCase();

      if (!unidade) {
        quantidadeConferida = false;
        continue;
      }

      if (unidade !== 'CX') continue;

      if (!Number.isFinite(item.quantidade) || item.quantidade < 0) {
        quantidadeConferida = false;
        continue;
      }

      caixas += item.quantidade;
    }
  }

  return {
    valor: valorCentavos / 100,
    caixas: quantidadeConferida ? caixas : null,
    consultadoEm: consulta.consultadoEm,
    dadosDesatualizados: consulta.desatualizado
  };
}

export async function listarNotasVendaOmie(
  env,
  inicio,
  fim,
  projetarItens = null
) {
  const chaveInicio = projetarItens ? 'rentabilidade-itens-v1:' + inicio : inicio;

  return usarCacheFaturamentoOmie(env, chaveInicio, fim, async () => {
    const dataBr = data => data.split('-').reverse().join('/');
    const notas = [];
    const notasVistas = new Set();
    let totalPaginas = 1;

  for (let pagina = 1; pagina <= totalPaginas; pagina++) {
    const consultarPaginaOmie = () => fetch(
      'https://app.omie.com.br/api/v1/produtos/nfconsultar/',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          call: 'ListarNF',
          app_key: env.OMIE_APP_KEY,
          app_secret: env.OMIE_APP_SECRET,
          param: [{
            pagina,
            registros_por_pagina: 100,
            dEmiInicial: dataBr(inicio),
            dEmiFinal: dataBr(fim),
            tpNF: '1',
            tpAmb: '1',
            opPedido: '11',
            cDetalhesPedido: 'S'
          }]
        })
      }
    );

    let resposta = await consultarPaginaOmie();
    let dados = await resposta.json().catch(() => null);

    const mensagemOmie = String(dados?.faultstring || '');

    if (/REDUNDANT|consumo redundante/i.test(mensagemOmie)) {
      const prazo = mensagemOmie.match(/aguarde\s+(\d+)\s+segundos?/i);
      const segundos = prazo ? Number(prazo[1]) : null;

      if (segundos !== null && segundos <= 25) {
        await new Promise(resolve => setTimeout(resolve, (segundos + 1) * 1000));

        resposta = await consultarPaginaOmie();
        dados = await resposta.json().catch(() => null);
      }

      if (/REDUNDANT|consumo redundante/i.test(String(dados?.faultstring || ''))) {
        return {
          error: 'O Omie pediu um intervalo entre consultas iguais. Aguarde alguns segundos e tente novamente.',
          status: 429
        };
      }
    }

    if (!resposta.ok || dados?.faultcode || !Array.isArray(dados?.nfCadastro)) {
      return {
        error: 'O Omie não retornou uma lista válida de notas fiscais.',
        status: 502
      };
    }

    const paginas = Number(dados.total_de_paginas);
    if (!Number.isInteger(paginas) || paginas < 0 || paginas > 30) {
      return {
        error: 'Não foi possível conferir todas as páginas. Teste um período menor.',
        status: 502
      };
    }

    if (pagina === 1) totalPaginas = paginas;

    if ((dados.nfCadastro.length && Number(dados.pagina) !== pagina) ||
        paginas !== totalPaginas) {
      return {
        error: 'A listagem mudou durante a consulta. Tente novamente.',
        status: 502
      };
    }

    for (const nota of dados.nfCadastro) {
      if (!nota.ide || !nota.pedido) {
        return { error: 'Uma nota veio sem dados do pedido.', status: 502 };
      }

      if (
        nota.ide.dCan ||
        nota.ide.dInut ||
        nota.ide.cDeneg === 'S' ||
        nota.pedido.cCancelado === 'S'
      ) continue;

      const id = String(nota.compl?.nIdNF || '');
      const valores = nota.total?.ICMSTot;

      if (!id || ![valores?.vProd, valores?.vDesc, valores?.vST].every(Number.isFinite)) {
        return { error: 'Uma nota veio sem identificação ou valores válidos.', status: 502 };
      }

      if (notasVistas.has(id)) {
        return { error: 'O Omie repetiu uma nota durante a consulta.', status: 502 };
      }

      notasVistas.add(id);

      const codigo = String(nota.pedido.nIdVendedor || '');

      const centavos =
        Math.round(valores.vProd * 100) -
        Math.round(valores.vDesc * 100) +
        Math.round(valores.vST * 100);

      if (projetarItens) {
        notas.push([codigo, centavos, projetarItens(nota)]);
      } else {
        notas.push([codigo, centavos]);
      }
    }
  }

    return { notas };
  });
}

async function consultarPedidosAbertosOmie(env, inicio, fim, vendedor) {
  const consulta = await usarCacheFaturamentoOmie(
    env,
    'caixas-devolvidas-itens-v3:' + inicio,
    fim,
    async () => {
      const agora = Date.now();
      const limite = agora - 24 * 60 * 60 * 1000;
      const resultado = new Map();
      const novas = new Map();

      function assinatura(nota) {
        return JSON.stringify([
          nota.id,
          nota.valorCentavos,
          nota.itens.map(item => [
            item.idItem, item.codigoProduto, item.quantidade,
            item.unidade, item.valorCentavos
          ])
        ]);
      }

      await env.DB.prepare(`
        CREATE TABLE IF NOT EXISTS devolucoes_itens_cache_nf (
          chave TEXT PRIMARY KEY,
          assinatura TEXT NOT NULL,
          itens TEXT NOT NULL,
          salvo_em INTEGER NOT NULL
        )
      `).run();

      const salvas = await env.DB.prepare(`
        SELECT chave, assinatura, itens
        FROM devolucoes_itens_cache_nf
        WHERE salvo_em >= ?
          AND chave IN (SELECT value FROM json_each(?))
      `).bind(limite, JSON.stringify([...porChave.keys()])).all();

      for (const linha of salvas.results || []) {
        const nota = porChave.get(linha.chave);
        if (!nota || linha.assinatura !== assinatura(nota)) continue;

        try {
          const itens = JSON.parse(linha.itens);
          if (Array.isArray(itens) && itens.length) resultado.set(linha.chave, itens);
        } catch {
          // Se o conteúdo salvo não puder ser lido, consulta a nota novamente.
        }
      }

      const faltam = new Set(
        [...porChave.keys()].filter(chave => !resultado.has(chave))
      );

      if (!faltam.size) return { notas: [...resultado.values()].flat() };

      async function consultarOmie(call, param) {
        const resposta = await fetch(
          'https://app.omie.com.br/api/v1/produtos/recebimentonfe/',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              call,
              app_key: env.OMIE_APP_KEY,
              app_secret: env.OMIE_APP_SECRET,
              param: [param]
            })
          }
        );

        const dados = await resposta.json().catch(() => null);
        if (!resposta.ok || !dados || dados.faultcode) {
          throw new Error('Não foi possível consultar os recebimentos no Omie.');
        }
        return dados;
      }

      function guardarRecebimento(recebimento) {
        const chave = String(
          recebimento.cabec?.cChaveNFe || recebimento.cabec?.cChaveNfe || ''
        );

        if (novas.has(chave)) {
          throw new Error('O Omie repetiu um recebimento de devolução.');
        }
        if (!faltam.has(chave)) return;

        const nota = porChave.get(chave);
        const itensRecebidos = recebimento.itensRecebimento;

        if (
          recebimento.infoCadastro?.cCancelada === 'S' ||
          Math.round(Number(recebimento.cabec?.nValorNFe) * 100) !== nota.valorCentavos ||
          !Array.isArray(itensRecebidos) || !itensRecebidos.length
        ) {
          throw new Error('Um recebimento não confere com a NF-e de devolução.');
        }

        const itens = itensRecebidos.map(item => {
          const original = item.itensCabec;
          const quantidade = original?.nQtdeNFe;
          const unidade = String(original?.cUnidadeNfe || '').trim().toUpperCase();

          if (!Number.isFinite(quantidade) || quantidade < 0 || !unidade) {
            throw new Error('Uma devolução veio sem quantidade ou unidade original.');
          }

          return {
            chaveItem: nota.id + ':' + String(original.nIdItem || ''),
            idOmie: String(original.nIdProduto || ''),
            quantidade,
            unidade
          };
        });

        novas.set(chave, itens);
        faltam.delete(chave);
      }

      try {
        if (faltam.size <= 3) {
          for (const chave of [...faltam]) {
            guardarRecebimento(
              await consultarOmie('ConsultarRecebimento', { cChaveNfe: chave })
            );
          }
        } else {
          const datas = [...faltam].map(chave =>
            porChave.get(chave).dataEmissao.split('/').reverse().join('-')
          ).sort();

          const br = data => data.split('-').reverse().join('/');
          let paginas = 1;

          for (let pagina = 1; pagina <= paginas && faltam.size; pagina++) {
            const dados = await consultarOmie('ListarRecebimentos', {
              nPagina: pagina,
              nRegistrosPorPagina: 100,
              dtEmissaoDe: br(datas[0]),
              dtEmissaoAte: br(datas[datas.length - 1]),
              cExibirDetalhes: 'S'
            });

            if (
              !Array.isArray(dados.recebimentos) ||
              dados.nPagina !== pagina ||
              !Number.isSafeInteger(dados.nTotalPaginas) ||
              dados.nTotalPaginas < 1 || dados.nTotalPaginas > 30 ||
              (pagina > 1 && dados.nTotalPaginas !== paginas)
            ) {
              throw new Error('A listagem de recebimentos do Omie não pôde ser conferida.');
            }

            paginas = dados.nTotalPaginas;
            for (const recebimento of dados.recebimentos) {
              guardarRecebimento(recebimento);
            }
          }
        }

        if (faltam.size) {
          throw new Error('Faltam recebimentos para apurar todas as devoluções.');
        }

        const cadastro = await listarCadastroProdutos(env);
        const codigos = new Map(cadastro.produtos.map(produto => [
          String(produto.codigoProdutoOmie), String(produto.codigoProduto)
        ]));

        const gravar = [];
        for (const [chave, itens] of novas) {
          const completos = itens.map(item => ({
            ...item,
            codigo: codigos.get(item.idOmie) || ''
          }));

          resultado.set(chave, completos);
          gravar.push({
            chave,
            assinatura: assinatura(porChave.get(chave)),
            itens: completos
          });
        }

        for (let i = 0; i < gravar.length; i += 20) {
          await env.DB.prepare(`
            INSERT INTO devolucoes_itens_cache_nf (chave, assinatura, itens, salvo_em)
            SELECT
              json_extract(value, '$.chave'),
              json_extract(value, '$.assinatura'),
              json_extract(value, '$.itens'),
              ?
            FROM json_each(?)
            WHERE 1
            ON CONFLICT(chave) DO UPDATE SET
              assinatura = excluded.assinatura,
              itens = excluded.itens,
              salvo_em = excluded.salvo_em
          `).bind(agora, JSON.stringify(gravar.slice(i, i + 20))).run();
        }

        await env.DB.prepare(`
          DELETE FROM devolucoes_itens_cache_nf WHERE salvo_em < ?
        `).bind(limite).run();

        return { notas: [...resultado.values()].flat() };
      } catch (erro) {
        return {
          error: erro.message || 'Não foi possível conferir os itens devolvidos.',
          status: 502
        };
      }
    }
  );
  if (consulta.error) return consulta;

  let aFaturar = 0;
  let emSeparacao = 0;

  for (const [etapa, codigoVendedor, centavos] of consulta.notas) {
    if (vendedor && codigoVendedor !== vendedor) continue;
    if (etapa === '50') aFaturar += centavos;
    if (etapa === '20') emSeparacao += centavos;
  }

  return { aFaturar: aFaturar / 100, emSeparacao: emSeparacao / 100 };
}

const locaisCaixasDevolvidas = new Set(['2893579347', '2908675806']);

async function consultarCaixasDevolvidasEstoque(env, inicio, fim, local) {
  const reduzirPeriodo = () => ({
    error: 'Consulta de estoque precisa de um período menor.',
    status: 413
  });

  const consulta = await usarCacheFaturamentoOmie(
    env,
    'devolucoes-estoque-v1:' + local + ':' + inicio,
    fim,
    async () => {
      const dataBr = data => data.split('-').reverse().join('/');
      const porProduto = new Map();
      const movimentosVistos = new Set();
      let paginas = 1;
      let totalRegistros = 0;

      async function chamarOmie(servico, call, parametros) {
        const resposta = await fetch('https://app.omie.com.br/api/v1/' + servico, {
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
        if (!resposta.ok || !dados || dados.faultcode) return null;
        return dados;
      }

      for (let pagina = 1; pagina <= paginas; pagina++) {
        const dados = await chamarOmie('estoque/consulta/', 'ListarMovimentoEstoque', {
          nPagina: pagina,
          nRegPorPagina: 50,
          codigo_local_estoque: Number(local),
          dDtInicial: dataBr(inicio),
          dDtFinal: dataBr(fim)
        });

        if (
          !Array.isArray(dados?.movProdutoListar) ||
          !Number.isSafeInteger(dados.nTotPaginas) || dados.nTotPaginas < 0 ||
          !Number.isSafeInteger(dados.nTotRegistros) || dados.nTotRegistros < 0
        ) {
          return { error: 'O Omie não retornou uma lista válida de estoque.', status: 502 };
        }

        const lista = dados.movProdutoListar;
        if (pagina === 1 && dados.nTotRegistros === 0 && !lista.length) break;

        if (pagina === 1) {
          paginas = dados.nTotPaginas;
          totalRegistros = dados.nTotRegistros;
          if (paginas > 25) return reduzirPeriodo();
        }

        if (
          paginas < 1 || dados.nPagina !== pagina ||
          dados.nTotPaginas !== paginas || dados.nTotRegistros !== totalRegistros ||
          !lista.length
        ) {
          return { error: 'A lista de estoque mudou durante a consulta.', status: 502 };
        }

        for (const movimento of lista) {
          const id = String(movimento.idMov || '');

          if (!id || movimentosVistos.has(id) ||
              String(movimento.codigo_local_estoque) !== local) {
            return { error: 'O Omie retornou um movimento de estoque inconsistente.', status: 502 };
          }
          movimentosVistos.add(id);

          if (
            movimento.codOrigem !== 'DVP' ||
            movimento.tipo !== 'entrada' ||
            movimento.cancelamento !== 'N'
          ) continue;

          const produto = movimento.idProd;
          const quantidade = movimento.qtde;

          if (!Number.isSafeInteger(produto) || produto < 1 ||
              !Number.isFinite(quantidade) || quantidade <= 0) {
            return { error: 'Uma devolução veio sem produto ou quantidade válida.', status: 502 };
          }

          porProduto.set(produto, (porProduto.get(produto) || 0) + quantidade);
        }
      }

      if (movimentosVistos.size !== totalRegistros) {
        return { error: 'A contagem de movimentos não confere com o Omie.', status: 502 };
      }

      if (paginas + porProduto.size > 40) return reduzirPeriodo();

      let caixas = 0;

      for (const [codigo, quantidade] of porProduto) {
        const produto = await chamarOmie('geral/produtos/', 'ConsultarProduto', {
          codigo_produto: codigo
        });

        const unidade = String(produto?.unidade || '').trim().toUpperCase();

        if (!unidade || Number(produto.codigo_produto) !== codigo) {
          return { error: 'Não foi possível confirmar a unidade de um produto.', status: 502 };
        }

        if (unidade === 'CX') caixas += quantidade;
      }

      return { notas: [caixas] };
    }
  );

  if (consulta.error) return consulta;
  return { caixas: consulta.notas[0] };
}

export async function consultarCaixasDevolvidasPeloCadastro(env, inicio, fim, detalhar = false) {
  const fiscais = await listarNotasDevolucaoOmie(env, inicio, fim);
  if (fiscais.error) return fiscais;

  const porChave = new Map(fiscais.notas.map(nota => [nota.chaveNfe, nota]));

  if (porChave.size !== fiscais.notas.length ||
      [...porChave.keys()].some(chave => !/^\d{44}$/.test(chave))) {
    return { error: 'Não foi possível identificar as notas de devolução.', status: 502 };
  }

  if (!porChave.size) return detalhar ? { caixasPorItem: [] } : { caixas: 0 };

  const consulta = await usarCacheFaturamentoOmie(
    env,
    'caixas-devolvidas-itens-v2:' + inicio,
    fim,
    async () => {
      const br = data => data.split('-').reverse().join('/');
      const conferidas = new Set();
      const itens = [];
      let paginas = 1;

      for (let pagina = 1; pagina <= paginas; pagina++) {
        const resposta = await fetch(
          'https://app.omie.com.br/api/v1/produtos/recebimentonfe/',
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              call: 'ListarRecebimentos',
              app_key: env.OMIE_APP_KEY,
              app_secret: env.OMIE_APP_SECRET,
              param: [{
                nPagina: pagina,
                nRegistrosPorPagina: 100,
                dtEmissaoDe: br(inicio),
                dtEmissaoAte: br(fim),
                cExibirDetalhes: 'S'
              }]
            })
          }
        );

        const dados = await resposta.json().catch(() => null);

        if (
          !resposta.ok || dados?.faultcode ||
          !Array.isArray(dados?.recebimentos) ||
          dados.nPagina !== pagina ||
          !Number.isSafeInteger(dados.nTotalPaginas) ||
          dados.nTotalPaginas < 1 || dados.nTotalPaginas > 30 ||
          (pagina > 1 && dados.nTotalPaginas !== paginas)
        ) {
          return { error: 'Não foi possível conferir os recebimentos do Omie.', status: 502 };
        }

        paginas = dados.nTotalPaginas;

        for (const recebimento of dados.recebimentos) {
          const chave = String(recebimento.cabec?.cChaveNFe || recebimento.cabec?.cChaveNfe || '');
          const nota = porChave.get(chave);
          if (!nota) continue;

          if (
            conferidas.has(chave) ||
            recebimento.infoCadastro?.cCancelada === 'S' ||
            Math.round(Number(recebimento.cabec?.nValorNFe) * 100) !== nota.valorCentavos ||
            !recebimento.itensRecebimento?.length
          ) {
            return { error: 'Um recebimento não confere com a NF-e de devolução.', status: 502 };
          }

          for (const item of recebimento.itensRecebimento) {
            const original = item.itensCabec;
            const quantidade = original?.nQtdeNFe;
            const unidade = String(original?.cUnidadeNfe || '').trim().toUpperCase();

            if (!Number.isFinite(quantidade) || quantidade < 0 || !unidade) {
              return { error: 'Uma devolução veio sem quantidade ou unidade original.', status: 502 };
            }

            itens.push({
              chaveItem: nota.id + ':' + String(original.nIdItem || ''),
              idOmie: String(original.nIdProduto || ''),
              quantidade,
              unidade
            });
          }

          conferidas.add(chave);
        }

        if (conferidas.size === porChave.size) {
          const cadastro = await listarCadastroProdutos(env);
          const codigos = new Map(cadastro.produtos.map(produto => [
            String(produto.codigoProdutoOmie), String(produto.codigoProduto)
          ]));

          return {
            notas: itens.map(item => ({
              ...item,
              codigo: codigos.get(item.idOmie) || ''
            }))
          };
        }
      }

      return { error: 'Faltam recebimentos para apurar todas as devoluções.', status: 502 };
    }
  );

  if (consulta.error) return consulta;

  const [configuracoes, vinculos] = await Promise.all([
    env.DB.prepare(
      'SELECT codigo_produto, pacotes_por_caixa FROM produtos_painel_config'
    ).all(),
    env.DB.prepare(
      'SELECT id_produto_omie, codigo_produto FROM produtos_painel_vinculos_devolucao'
    ).all()
  ]);

  const fatores = new Map((configuracoes.results || []).map(produto => [
    String(produto.codigo_produto), Number(produto.pacotes_por_caixa)
  ]));
  const aliases = new Map((vinculos.results || []).map(produto => [
    String(produto.id_produto_omie), String(produto.codigo_produto)
  ]));

    let caixas = 0;
  const caixasPorItem = new Map();

  for (const item of consulta.notas) {
    let quantidadeCaixas;

    if (item.unidade === 'CX' || item.unidade === 'CAIXA') {
      quantidadeCaixas = item.quantidade;
    } else {
      const codigo = aliases.get(item.idOmie) || item.codigo;
      const fator = fatores.get(codigo);
      const embalagem = /^CX([1-9]\d*)$/.exec(item.unidade);

      if (!Number.isSafeInteger(fator) || fator <= 0 ||
          (!embalagem && !['UN', 'UN1', '1UN'].includes(item.unidade))) {
        if (detalhar) continue;

        return {
          error: 'Confira Pacotes por caixa e a unidade da devolução do produto ' +
            (codigo || item.idOmie) + '.',
          status: 422
        };
      }

      const unidades = embalagem ? Number(embalagem[1]) : 1;
      quantidadeCaixas = item.quantidade * unidades / fator;
    }

    caixas += quantidadeCaixas;

    if (detalhar && item.chaveItem && !item.chaveItem.endsWith(':')) {
      if (caixasPorItem.has(item.chaveItem)) {
        return { error: 'Um item de devolução foi retornado mais de uma vez.', status: 502 };
      }

      caixasPorItem.set(item.chaveItem, quantidadeCaixas);
    }
  }

  return detalhar
    ? { caixasPorItem: [...caixasPorItem] }
    : { caixas };
}

export async function testarFaturamentoVendasOmie(
  request,
  env,
  vendedorObrigatorio = '',
  incluirDevolucoes = true
) {
  const parametros = new URL(request.url).searchParams;
  const inicio = parametros.get('inicio') || '';
  const fim = parametros.get('fim') || '';
  const formatoData = /^\d{4}-\d{2}-\d{2}$/;

  if (!formatoData.test(inicio) || !formatoData.test(fim) || inicio > fim) {
    return { error: 'Informe um período válido.', status: 400 };
  }

  if (!env.OMIE_APP_KEY || !env.OMIE_APP_SECRET) {
    return { error: 'A integração com o Omie não está configurada.', status: 503 };
  }

  const vendedores = await listarVendedoresCadastrados(env);
  const codigoSelecionado = String(
    vendedorObrigatorio || parametros.get('vendedor') || ''
  ).trim();

  const codigosOmiePorVinculo = new Map(
    vendedores.map(({ codigoVendedor }) => [
      codigoVendedor,
      codigosLegadosMonitoramento.get(codigoVendedor) || codigoVendedor
    ])
  );

  const codigoOmieSelecionado = codigosOmiePorVinculo.get(codigoSelecionado);

  if (codigoSelecionado && !codigoOmieSelecionado) {
    return { error: 'Vendedor não cadastrado no portal.', status: 400 };
  }

  if (new URL(request.url).pathname === '/api/vendas/monitoramento') {
    if (parametros.get('parte') === 'pedidos-abertos') {
      return consultarPedidosAbertosOmie(env, inicio, fim, codigoOmieSelecionado);
    }

    if (parametros.get('parte') === 'caixas-devolvidas-estoque') {
      if (codigoSelecionado) {
        return { error: 'A quantidade de estoque não está disponível por vendedor.', status: 403 };
      }

      const local = parametros.get('local') || '';

      if (!locaisCaixasDevolvidas.has(local)) {
        return { error: 'Local de estoque inválido.', status: 400 };
      }

      return consultarCaixasDevolvidasEstoque(env, inicio, fim, local);
    }
  }

  if (
    new URL(request.url).pathname === '/api/vendas/monitoramento' &&
    parametros.get('parte') === 'caixas-devolvidas-cadastro'
  ) {
    if (codigoSelecionado) {
      return { error: 'A quantidade devolvida não está disponível por vendedor.', status: 403 };
    }

    return consultarCaixasDevolvidasPeloCadastro(env, inicio, fim);
  }

  const consulta = await listarNotasVendaOmie(env, inicio, fim);
  if (consulta.error) return consulta;
  const totaisPorVendedor = new Map();
  let totalCentavos = 0;
  let semVendedorCentavos = 0;
  let quantidadeNotas = 0;

  for (const [codigo, centavos] of consulta.notas) {
    if (codigoOmieSelecionado && codigo !== codigoOmieSelecionado) continue;

    totalCentavos += centavos;
    quantidadeNotas++;

    if (codigo) {
      totaisPorVendedor.set(codigo, (totaisPorVendedor.get(codigo) || 0) + centavos);
    } else {
      semVendedorCentavos += centavos;
    }
  }

  await garantirTabelaMetaEmpresa(env);

  const [metasVendedores, metaEmpresa] = await Promise.all([
    listarMetasVendedores(env),
    carregarMetaEmpresa(env)
  ]);

  const metasPorCodigo = new Map(
    metasVendedores.map(meta => [String(meta.codigoVendedor), meta])
  );

  const vendedoresPermitidos = vendedorObrigatorio
    ? vendedores.filter(item => item.codigoVendedor === codigoSelecionado)
    : vendedores;

  const opcoesVendedores = vendedoresPermitidos.map(item => {
    const meta = metasPorCodigo.get(item.codigoVendedor);

    return {
      codigoVendedor: item.codigoVendedor,
      vendedor: meta?.vendedor || item.usuario.toUpperCase(),
      meta: numero(meta?.meta)
    };
  }).sort((a, b) => a.vendedor.localeCompare(b.vendedor, 'pt-BR'));

  const ranking = opcoesVendedores
    .filter(item => !codigoSelecionado || item.codigoVendedor === codigoSelecionado)
    .map(item => {
      const codigoOmie = codigosOmiePorVinculo.get(item.codigoVendedor);
      const faturamento = (totaisPorVendedor.get(codigoOmie) || 0) / 100;

      return {
        ...item,
        faturamento,
        percentualMeta: item.meta > 0 ? faturamento / item.meta : null
      };
    })
    .sort((a, b) =>
      (b.percentualMeta ?? -Infinity) - (a.percentualMeta ?? -Infinity) ||
      b.faturamento - a.faturamento ||
      a.vendedor.localeCompare(b.vendedor, 'pt-BR')
    );

  const totalFaturamento = totalCentavos / 100;
  const totalMeta = codigoSelecionado
    ? numero(metasPorCodigo.get(codigoSelecionado)?.meta)
    : numero(metaEmpresa);

    const devolucoes = !incluirDevolucoes || codigoSelecionado
      ? null
      : await consultarTotalDevolucoesOmie(env, inicio, fim);

  return {
    origem: 'omie',
    devolucoes,
    consultadoEm: consulta.consultadoEm,
    dadosDesatualizados: consulta.desatualizado,
    inicio,
    fim,
    vendedorSelecionado: codigoSelecionado,
    vendedorBloqueado: Boolean(vendedorObrigatorio),
    quantidadeNotas,
    totalFaturamento,
    totalMeta,
    percentualMeta: totalMeta > 0 ? totalFaturamento / totalMeta : null,
    semVendedor: semVendedorCentavos / 100,
    vendedores: ranking,
    opcoesVendedores,
    faturamentoPorVendedor: [...totaisPorVendedor].map(([codigoOmie, centavos]) => ({
      codigoOmie,
      faturamento: centavos / 100
    }))
  };
}

export async function listarMonitoramentoVendasSankhya(
  request,
  env,
  vendedorObrigatorio = ''
) {
  const url = new URL(request.url);

const detalharVendedores =
  url.searchParams.get('detalhes') === 'vendedores';
  const hoje = new Date();

  const primeiroDiaDoMes = new Date(
    hoje.getFullYear(),
    hoje.getMonth(),
    1
  );

  const inicio = dataValida(
    url.searchParams.get('inicio'),
    primeiroDiaDoMes
  );

  const fim = dataValida(
    url.searchParams.get('fim'),
    hoje
  );

  const vendedorSolicitado = String(
    url.searchParams.get('vendedor') || ''
  ).trim();

  const codigoVendedorObrigatorio = String(
    vendedorObrigatorio || ''
  ).trim();

  const vendedorSelecionado =
    codigoVendedorObrigatorio || vendedorSolicitado;

  const vendedorBloqueado =
    codigoVendedorObrigatorio !== '';

  if (inicio > fim) {
    return {
      error: 'A data inicial não pode ser maior que a data final.',
      status: 400
    };
  }

  if (vendedorSelecionado && !/^\d+$/.test(vendedorSelecionado)) {
    return {
      error: 'Vendedor inválido.',
      status: 400
    };
  }

  if (
    !env.SANKHYA_CLIENT_ID ||
    !env.SANKHYA_CLIENT_SECRET ||
    !env.SANKHYA_X_TOKEN
  ) {
    return {
      error: 'A integração com o Sankhya ainda não foi configurada.',
      status: 503
    };
  }

  await Promise.all([
  garantirTabelaMetasVendedores(env),
  garantirTabelaMetasProdutos(env),
  garantirTabelaMetaEmpresa(env)
]);
  
  const token = await obterTokenSankhya(env);

  const vendedoresCadastrados =
  await listarVendedoresCadastrados(env);

const codigosVendedoresCadastrados =
  vendedoresCadastrados.map(function(vendedor) {
    return vendedor.codigoVendedor;
  });

const filtroVendedoresCadastrados =
  codigosVendedoresCadastrados.length
    ? 'WHERE CODVEND IN (' +
      codigosVendedoresCadastrados.map(Number).join(',') +
      ')'
    : 'WHERE 1 = 0';
  const filtroCabVendedoresCadastrados =
  codigosVendedoresCadastrados.length
    ? '  AND CAB.CODVEND IN (' +
      codigosVendedoresCadastrados.map(Number).join(',') +
      ')'
    : '  AND 1 = 0';

  const filtroVendedor = vendedorSelecionado
    ? '  AND CAB.CODVEND = ' + Number(vendedorSelecionado)
    : '';

  const sqlVendedores = [
    'SELECT',
    '  CAB.CODVEND AS CODIGO_VENDEDOR,',
    "  NVL(VEN.APELIDO, 'SEM VENDEDOR') AS VENDEDOR,",
    '  SUM((NVL(ITE.VLRTOT, 0) - NVL(ITE.VLRDESC, 0))+ NVL(ITE.VLRSUBST, 0)) AS FATURAMENTO',
    'FROM TGFCAB CAB',
    'INNER JOIN TGFITE ITE ON ITE.NUNOTA = CAB.NUNOTA',
    'LEFT JOIN TGFVEN VEN ON VEN.CODVEND = CAB.CODVEND',
    "WHERE CAB.DTNEG >= TO_DATE('" + inicio + "', 'YYYY-MM-DD')",
    "  AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    "  AND CAB.TIPMOV = 'V'",
    "  AND CAB.STATUSNOTA = 'L'",
    '  AND CAB.CODTIPOPER IN (1101, 1107)',
     filtroCabVendedoresCadastrados,
    'GROUP BY CAB.CODVEND, VEN.APELIDO',
    'ORDER BY FATURAMENTO DESC'
  ].filter(Boolean).join('\n');

  const sqlOpcoesVendedores = [
  'SELECT',
  '  CODVEND AS CODIGO_VENDEDOR,',
  "  NVL(APELIDO, 'SEM VENDEDOR') AS VENDEDOR",
  'FROM TGFVEN',
  filtroVendedoresCadastrados,
  'ORDER BY APELIDO'
].join('\n');

  const basePedidosAFaturar = [
    'FROM TGFCAB CAB',
    'INNER JOIN TGFITE ITE ON ITE.NUNOTA = CAB.NUNOTA',
    'INNER JOIN TGFPRO PRO ON PRO.CODPROD = ITE.CODPROD',
    'INNER JOIN TGFTOP TOP ON TOP.CODTIPOPER = CAB.CODTIPOPER',
    '  AND TOP.DHALTER = CAB.DHTIPOPER',
    "WHERE CAB.DTNEG >= TO_DATE('" + inicio + "', 'YYYY-MM-DD')",
    "  AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    "  AND CAB.PENDENTE = 'S'",
    "  AND UPPER(TRIM(TOP.DESCROPER)) = 'PEDIDO DE VENDA'",
    filtroCabVendedoresCadastrados,
    filtroVendedor
  ].filter(Boolean).join('\n');

  const valorItemPedido =
    'NVL(ITE.VLRTOT, 0) - NVL(ITE.VLRDESC, 0) + NVL(ITE.VLRSUBST, 0)';

  const sqlPedidosAFaturar = [
    'SELECT NVL(SUM(' + valorItemPedido + '), 0) AS VALOR',
    basePedidosAFaturar
  ].join('\n');

  const sqlPedidosPorProduto = [
    'SELECT ITE.CODPROD,',
    "       UPPER(TRIM(PRO.CODVOL)) AS UNIDADE_BASE,",
    '       SUM(NVL(ITE.QTDNEG, 0)) AS QUANTIDADE,',
    '       SUM(' + valorItemPedido + ') AS VALOR,',
    '       COUNT(*) OVER () AS TOTAL_GRUPOS',
    basePedidosAFaturar,
    'GROUP BY ITE.CODPROD, UPPER(TRIM(PRO.CODVOL))',
    'ORDER BY ITE.CODPROD'
  ].join('\n');

    const sqlDevolucoes = [
    'SELECT',
    '  ABS(NVL(SUM(',
    '    NVL(ITE.VLRTOT, 0)',
    '    - NVL(ITE.VLRDESC, 0)',
    '    + NVL(ITE.VLRSUBST, 0)',
    '    + NVL(CAB.VLRDESTAQUE, 0) * CASE',
    '        WHEN DEVBASE.BASE_RATEIO <> 0 THEN',
    '          (NVL(ITE.VLRTOT, 0) - NVL(ITE.VLRDESC, 0))',
    '          / DEVBASE.BASE_RATEIO',
    '        ELSE 1 / DEVBASE.QTD_ITENS',
    '      END',
    '  ), 0)) AS VALOR,',
    '  NVL(SUM(CASE',
    "    WHEN UPPER(TRIM(NVL(ITE.CODVOL, PRO.CODVOL))) IN ('CX', 'CAIXA') THEN ABS(NVL(ITE.QTDNEG, 0))",
    '    WHEN NVL(PRO.MULTIPVENDA, 0) > 0 THEN ABS(NVL(ITE.QTDNEG, 0)) / PRO.MULTIPVENDA',
    '    ELSE ABS(NVL(ITE.QTDNEG, 0))',
    '  END), 0) AS CAIXAS,',
    '  NVL(SUM(CASE WHEN CAB.CODTIPOPER = 1202 THEN NVL(ITE.VLRTOT, 0) ELSE 0 END), 0) AS ITENS_1202,',
    '  NVL(SUM(CASE WHEN CAB.CODTIPOPER = 1202 THEN NVL(ITE.VLRDESC, 0) ELSE 0 END), 0) AS DESCONTOS_1202,',
    '  NVL(SUM(CASE WHEN CAB.CODTIPOPER = 1202 THEN NVL(ITE.VLRSUBST, 0) ELSE 0 END), 0) AS ST_1202,',
    '  NVL(SUM(CASE WHEN CAB.CODTIPOPER = 1203 THEN NVL(ITE.VLRTOT, 0) ELSE 0 END), 0) AS ITENS_1203,',
    '  NVL(SUM(CASE WHEN CAB.CODTIPOPER = 1203 THEN NVL(ITE.VLRDESC, 0) ELSE 0 END), 0) AS DESCONTOS_1203,',
    '  NVL(SUM(CASE WHEN CAB.CODTIPOPER = 1203 THEN NVL(ITE.VLRSUBST, 0) ELSE 0 END), 0) AS ST_1203',
    'FROM TGFCAB CAB',
    'INNER JOIN TGFITE ITE ON ITE.NUNOTA = CAB.NUNOTA',
    'INNER JOIN TGFPRO PRO ON PRO.CODPROD = ITE.CODPROD',
    'INNER JOIN (',
    '  SELECT',
    '    NUNOTA,',
    '    SUM(NVL(VLRTOT, 0) - NVL(VLRDESC, 0)) AS BASE_RATEIO,',
    '    COUNT(*) AS QTD_ITENS',
    '  FROM TGFITE',
    '  GROUP BY NUNOTA',
    ') DEVBASE ON DEVBASE.NUNOTA = CAB.NUNOTA',
    "WHERE CAB.DTNEG >= TO_DATE('" + inicio + "', 'YYYY-MM-DD')",
    "  AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    "  AND CAB.TIPMOV = 'D'",
    "  AND CAB.STATUSNOTA = 'L'",
    '  AND CAB.CODTIPOPER IN (1202, 1203)',
    filtroCabVendedoresCadastrados,
    filtroVendedor
  ].filter(Boolean).join('\n');

      const resultados = await Promise.all([
    executarConsultaSankhya(token, sqlVendedores),

    executarConsultaSankhya(token, sqlOpcoesVendedores),

    listarMetasVendedores(env),

    carregarMetaEmpresa(env),

        listarCaixasDoPainel(
      env,
      token,
      inicio,
      fim,
      vendedorSelecionado,
      codigosVendedoresCadastrados
    ),
        executarConsultaSankhya(token, sqlPedidosPorProduto),
        executarConsultaSankhya(token, sqlDevolucoes)
  ]);

  const detalhesVendedores = detalharVendedores
  ? await Promise.all([
      executarConsultaSankhya(
        token,
        sqlPedidosAFaturar.replace(
          'SELECT',
          'SELECT CAB.CODVEND AS CODIGO_VENDEDOR,'
        ) + '\nGROUP BY CAB.CODVEND'
      ),
      executarConsultaSankhya(
        token,
        sqlDevolucoes.replace(
          'SELECT',
          'SELECT CAB.CODVEND AS CODIGO_VENDEDOR,'
        ) + '\nGROUP BY CAB.CODVEND'
      )
    ])
  : [[], []];

const pedidosPorVendedor = new Map(
  detalhesVendedores[0].map(function (linha) {
    return [
      String(linha[0]).trim(),
      numero(linha[1])
    ];
  })
);

const devolucoesPorVendedor = new Map(
  detalhesVendedores[1].map(function (linha) {
    return [
      String(linha[0]).trim(),
      numero(linha[1])
    ];
  })
);

const linhasVendedores = resultados[0];
  const linhasOpcoesVendedores = resultados[1];
  const metasVendedores = resultados[2];
  const metaEmpresa = numero(resultados[3]);
  const gruposCaixas = resultados[4];
  const linhasPedidos = resultados[5];
  const linhaDevolucoes = resultados[6][0] || [];

  if (!Array.isArray(linhasPedidos) || linhasPedidos.some(
    linha => Number(linha[4]) !== linhasPedidos.length
  )) {
    throw new Error('A consulta de pedidos a faturar retornou dados incompletos.');
  }

  const cadastroConversoes = await env.DB.prepare(`
    SELECT codigo_produto, pacotes_por_caixa
    FROM produtos_painel_config
    WHERE pacotes_por_caixa > 0
  `).all();

  const fatoresPorProduto = new Map(
    cadastroConversoes.results.map(item => [
      String(item.codigo_produto).trim(),
      Number(item.pacotes_por_caixa)
    ])
  );

  let valorPedidos = 0;
  let caixasPedidos = 0;
  const produtosSemConversao = new Set();

  for (const linha of linhasPedidos) {
    const codigo = String(linha[0]).trim();
    const unidadeBase = String(linha[1] || '').trim().toUpperCase();
    const quantidade = numero(linha[2]);

    // O valor em reais não depende do cadastro de conversão.
    valorPedidos += numero(linha[3]);

    if (quantidade === 0) continue;

    if (['CX', 'CAIXA'].includes(unidadeBase)) {
      caixasPedidos += quantidade;
      continue;
    }

    const fator = fatoresPorProduto.get(codigo);

    if (
      ['PA', 'PCT', 'PAC', 'PACOTE'].includes(unidadeBase) &&
      Number.isSafeInteger(fator) && fator > 0
    ) {
      caixasPedidos += quantidade / fator;
    } else {
      produtosSemConversao.add(codigo);
    }
  }

  const pedidosAFaturar = {
    valor: Math.round(valorPedidos * 100) / 100,
    caixas: produtosSemConversao.size ? null : caixasPedidos,
    produtosSemConversao: [...produtosSemConversao]
  };

const devolucoes = {
  valor: numero(linhaDevolucoes[0]),
  caixas: numero(linhaDevolucoes[1])
};

if (url.searchParams.get('auditoria') === 'devolucoes') {
  const sqlAuditoria = [
    'SELECT',
    '  CAB.NUNOTA,',
    '  CAB.NUMNOTA,',
    '  CAB.CODTIPOPER,',
    '  CAB.CODPARC,',
    '  CAB.CODVEND,',
    '  ITE.CODPROD,',
    '  NVL(CAB.VLRNOTA, 0),',
    '  NVL(CAB.VLRDESCTOT, 0),',
    '  NVL(CAB.VLRDESCTOTITEM, 0),',
    '  SUM(NVL(ITE.VLRTOT, 0)),',
    '  SUM(NVL(ITE.VLRDESC, 0)),',
    '  SUM(NVL(ITE.VLRSUBST, 0))',
    'FROM TGFCAB CAB',
    'INNER JOIN TGFITE ITE ON ITE.NUNOTA = CAB.NUNOTA',
    'INNER JOIN TGFPRO PRO ON PRO.CODPROD = ITE.CODPROD',
    "WHERE CAB.DTNEG >= TO_DATE('" + inicio + "', 'YYYY-MM-DD')",
    "  AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    "  AND CAB.TIPMOV = 'D'",
    "  AND CAB.STATUSNOTA = 'L'",
    '  AND CAB.CODTIPOPER IN (1202, 1203)',
    filtroCabVendedoresCadastrados,
    filtroVendedor,
    'GROUP BY',
    '  CAB.NUNOTA, CAB.NUMNOTA, CAB.CODTIPOPER,',
    '  CAB.CODPARC, CAB.CODVEND, ITE.CODPROD,',
    '  CAB.VLRNOTA, CAB.VLRDESCTOT, CAB.VLRDESCTOTITEM',
    'ORDER BY CAB.NUNOTA, ITE.CODPROD'
  ].filter(Boolean).join('\n');

  const linhas = await executarConsultaSankhya(token, sqlAuditoria);
  const notas = new Map();
  const produtos = new Map();
  const arredondar = valor => Math.round(valor * 100) / 100;

  for (const linha of linhas) {
    const id = String(linha[0]);
    const produto = String(linha[5]);
    const bruto = numero(linha[9]);
    const desconto = numero(linha[10]);
    const st = numero(linha[11]);
    const liquido = bruto - desconto + st;

    if (!notas.has(id)) {
      notas.set(id, {
        numeroUnico: id,
        numeroNota: String(linha[1]),
        top: numero(linha[2]),
        parceiro: String(linha[3]),
        vendedor: String(linha[4]),
        valorNotaCabecalho: numero(linha[6]),
        descontoTotalCabecalho: numero(linha[7]),
        descontoItensCabecalho: numero(linha[8]),
        somaItensComSt: 0,
        produtos: []
      });
    }

    const nota = notas.get(id);
    nota.somaItensComSt += liquido;
    nota.produtos.push({
      codigo: produto,
      bruto: arredondar(bruto),
      desconto: arredondar(desconto),
      st: arredondar(st),
      liquido: arredondar(liquido)
    });

    produtos.set(produto, (produtos.get(produto) || 0) + liquido);
  }

  const listaNotas = [...notas.values()].map(nota => ({
    ...nota,
    somaItensComSt: arredondar(nota.somaItensComSt),
    diferencaCabecalhoItens: arredondar(
      nota.valorNotaCabecalho - nota.somaItensComSt
    )
  }));

  return {
    inicio,
    fim,
    totalMonitoramento: devolucoes.valor,
    totalCabecalhos: arredondar(
      listaNotas.reduce((total, nota) => total + nota.valorNotaCabecalho, 0)
    ),
    totalItensComSt: arredondar(
      listaNotas.reduce((total, nota) => total + nota.somaItensComSt, 0)
    ),
    quantidadeNotas: listaNotas.length,
    totaisPorProduto: [...produtos.entries()].map(([codigo, valor]) => ({
      codigo,
      valor: arredondar(valor)
    })),
    notas: listaNotas
  };
}

  const metasPorVendedor = new Map(
    metasVendedores.map((meta) => [
      String(meta.codigoVendedor),
      numero(meta.meta)
    ])
  );


    const nomesPorCodigo = new Map(
  linhasOpcoesVendedores.map(function(linha) {
    return [
      String(linha[0] || '').trim(),
      String(linha[1] || 'SEM VENDEDOR').trim()
    ];
  })
);

const vendasPorCodigo = new Map(
  linhasVendedores.map(function(linha) {
    return [
      String(linha[0] || '').trim(),
      {
        vendedor: String(
          linha[1] || 'SEM VENDEDOR'
        ).trim(),
        faturamento: numero(linha[2])
      }
    ];
  })
);

const vendedores = vendedoresCadastrados
  .map(function(vendedorCadastrado) {
    const codigoVendedor =
      vendedorCadastrado.codigoVendedor;

    const venda = vendasPorCodigo.get(codigoVendedor);
    const meta =
      metasPorVendedor.get(codigoVendedor) || 0;

    const faturamentoReal = venda
      ? venda.faturamento
      : 0;

    const podeVerFaturamento =
      !vendedorBloqueado ||
      codigoVendedor === vendedorSelecionado;

    return {
      codigoVendedor,
      vendedor:
        nomesPorCodigo.get(codigoVendedor) ||
        venda?.vendedor ||
        vendedorCadastrado.usuario.toUpperCase(),
      faturamento: podeVerFaturamento
  ? faturamentoReal
  : null,

meta: podeVerFaturamento
  ? meta
  : null,

pedidosAFaturar: podeVerFaturamento
  ? (pedidosPorVendedor.get(String(codigoVendedor).trim()) || 0)
  : null,

devolucoes: podeVerFaturamento
  ? (devolucoesPorVendedor.get(String(codigoVendedor).trim()) || 0)
  : null,

percentualMeta: meta > 0
  ? faturamentoReal / meta
  : null
    };
  })
  .sort(function(primeiro, segundo) {
    const primeiroTemMeta =
      primeiro.percentualMeta !== null;

    const segundoTemMeta =
      segundo.percentualMeta !== null;

    if (!primeiroTemMeta && !segundoTemMeta) {
      return primeiro.vendedor.localeCompare(
        segundo.vendedor,
        'pt-BR'
      );
    }

    if (!primeiroTemMeta) return 1;
    if (!segundoTemMeta) return -1;

    const diferenca =
      segundo.percentualMeta - primeiro.percentualMeta;

    if (diferenca !== 0) return diferenca;

    return primeiro.vendedor.localeCompare(
      segundo.vendedor,
      'pt-BR'
    );
  });

    const produtos = gruposCaixas;

  const opcoesVendedores = vendedores.map(
  function(vendedor) {
    return {
      codigoVendedor: vendedor.codigoVendedor,
      vendedor: vendedor.vendedor,
      meta: vendedor.meta
    };
  }
);
    const vendedorDoFiltro = vendedores.find(
    (vendedor) =>
      String(vendedor.codigoVendedor) === vendedorSelecionado
  );

  const totalFaturamento = vendedorSelecionado
    ? numero(vendedorDoFiltro?.faturamento)
    : vendedores.reduce(
        (total, vendedor) => total + vendedor.faturamento,
        0
      );

  const totalMeta = vendedorSelecionado
  ? metasPorVendedor.get(vendedorSelecionado) || 0
  : metaEmpresa;

    return {
    inicio,
    fim,
    vendedorSelecionado,
    vendedores,
    opcoesVendedores,
    produtos,
    totalFaturamento,
    pedidosAFaturar,
    devolucoes,
    totalMeta,
    percentualMeta: totalMeta > 0
      ? totalFaturamento / totalMeta
      : null
  };
}

export async function salvarMetaVendedor(env, dados) {
  const codigoVendedor = String(
    dados.codigoVendedor || ''
  ).trim();

  const vendedor = String(
    dados.vendedor || ''
  ).trim().toUpperCase();

  const meta = Number(dados.meta);

  if (!/^\d+$/.test(codigoVendedor)) {
    return {
      error: 'Código do vendedor inválido.',
      status: 400
    };
  }

  if (!vendedor) {
    return {
      error: 'Informe o nome do vendedor.',
      status: 400
    };
  }

  if (
    !Number.isFinite(meta) ||
    meta < 0 ||
    meta > META_MAXIMA
  ) {
    return {
      error: 'Informe uma meta válida.',
      status: 400
    };
  }

  await garantirTabelaMetasVendedores(env);

  await env.DB.prepare(
    `INSERT INTO vendas_metas_vendedores
      (codigo_vendedor, vendedor, meta, atualizado_em)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(codigo_vendedor) DO UPDATE SET
       vendedor = excluded.vendedor,
       meta = excluded.meta,
       atualizado_em = excluded.atualizado_em`
  ).bind(
    codigoVendedor,
    vendedor,
    meta,
    new Date().toISOString()
  ).run();

  return {
    codigoVendedor,
    vendedor,
    meta
  };
}

export async function salvarMetaEmpresaVendas(env, meta) {
  const valor = Number(meta);

  if (
    !Number.isFinite(valor) ||
    valor < 0 ||
    valor > META_MAXIMA
  ) {
    return {
      error: 'Informe uma meta total válida.',
      status: 400
    };
  }

  await garantirTabelaMetaEmpresa(env);

  await env.DB.prepare(
    `INSERT INTO vendas_meta_empresa
      (id, meta, atualizado_em)
     VALUES (1, ?, ?)
     ON CONFLICT(id) DO UPDATE SET
       meta = excluded.meta,
       atualizado_em = excluded.atualizado_em`
  ).bind(
    valor,
    new Date().toISOString()
  ).run();

  return {
    meta: valor
  };
}

export async function salvarMetaProduto(env, dados) {
  const codigoProduto = String(
    dados.codigoProduto || ''
  ).trim();

  const produto = String(
    dados.produto || ''
  ).trim().toUpperCase();

  const meta = Number(dados.meta);

  if (!/^\d+$/.test(codigoProduto)) {
    return {
      error: 'Código do produto inválido.',
      status: 400
    };
  }

  if (!produto) {
    return {
      error: 'Informe o nome do produto.',
      status: 400
    };
  }

  if (
    !Number.isFinite(meta) ||
    meta < 0 ||
    meta > META_MAXIMA
  ) {
    return {
      error: 'Informe uma meta válida.',
      status: 400
    };
  }

  await garantirTabelaMetasProdutos(env);

  await env.DB.prepare(
    `INSERT INTO vendas_metas_produtos
      (codigo_produto, produto, meta, atualizado_em)
     VALUES (?, ?, ?, ?)
     ON CONFLICT(codigo_produto) DO UPDATE SET
       produto = excluded.produto,
       meta = excluded.meta,
       atualizado_em = excluded.atualizado_em`
  ).bind(
    codigoProduto,
    produto,
    meta,
    new Date().toISOString()
  ).run();

  return {
    codigoProduto,
    produto,
    meta
  };
}

async function carregarMetaEmpresa(env) {
  const resultado = await env.DB.prepare(
    `SELECT meta
     FROM vendas_meta_empresa
     WHERE id = 1`
  ).first();

  return resultado
    ? numero(resultado.meta)
    : 0;
}

async function garantirTabelaMetaEmpresa(env) {
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS vendas_meta_empresa (
      id INTEGER PRIMARY KEY,
      meta REAL NOT NULL DEFAULT 0,
      atualizado_em TEXT NOT NULL
    )`
  ).run();
}

export async function listarMetasVendedores(env) {
  await garantirTabelaMetasVendedores(env);

  const resultado = await env.DB.prepare(
    `SELECT
       codigo_vendedor AS codigoVendedor,
       vendedor,
       meta
     FROM vendas_metas_vendedores
     ORDER BY vendedor`
  ).all();

  return resultado.results || [];
}

async function listarMetasProdutos(env) {
  const resultado = await env.DB.prepare(
    `SELECT
       codigo_produto AS codigoProduto,
       produto,
       meta
     FROM vendas_metas_produtos
     ORDER BY produto`
  ).all();

  return resultado.results || [];
}

async function garantirTabelaMetasVendedores(env) {
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS vendas_metas_vendedores (
      codigo_vendedor TEXT PRIMARY KEY,
      vendedor TEXT NOT NULL,
      meta REAL NOT NULL DEFAULT 0,
      atualizado_em TEXT NOT NULL
    )`
  ).run();
}

async function garantirTabelaMetasProdutos(env) {
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS vendas_metas_produtos (
      codigo_produto TEXT PRIMARY KEY,
      produto TEXT NOT NULL,
      meta REAL NOT NULL DEFAULT 0,
      atualizado_em TEXT NOT NULL
    )`
  ).run();
}

async function obterTokenSankhya(env) {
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

  if (!resposta.ok) {
    throw new Error('Autenticação Sankhya recusada.');
  }

  const dados = await resposta.json();

  if (!dados.access_token) {
    throw new Error(
      'O Sankhya não retornou um token de acesso.'
    );
  }

  return dados.access_token;
}

async function executarConsultaSankhya(token, sql) {
  const resposta = await fetch(
    'https://api.sankhya.com.br/gateway/v1/mge/service.sbr' +
      '?serviceName=DbExplorerSP.executeQuery&outputType=json',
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

  if (!resposta.ok) {
    throw new Error('Consulta Sankhya recusada.');
  }

  const dados = await resposta.json();

  if (String(dados.status || '') === '0') {
    throw new Error(
      dados.statusMessage ||
      'O Sankhya recusou a consulta.'
    );
  }

  if (!Array.isArray(dados.responseBody?.rows)) {
    throw new Error(
      dados.statusMessage ||
      'O Sankhya retornou uma resposta sem linhas.'
    );
  }

  return dados.responseBody.rows;
}

function dataValida(valor, padrao) {
  const texto = String(valor || '').trim();

  if (/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return texto;
  }

  return padrao.toISOString().slice(0, 10);
}

function numero(valor) {
  if (typeof valor === 'number') {
    return Number.isFinite(valor) ? valor : 0;
  }

  let texto = String(valor || '').trim();

  if (texto.includes(',')) {
    texto = texto.replace(/\./g, '').replace(',', '.');
  }

  const convertido = Number(texto);

  return Number.isFinite(convertido)
    ? convertido
    : 0;
}
