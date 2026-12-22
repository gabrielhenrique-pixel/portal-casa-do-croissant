import {carregarClientesRentabilidade} from './clientes-rentabilidade.js';
import {listarMetasVendedores, listarNotasVendaOmie} from './vendas-monitoramento-service.js';
import { listarCadastroProdutos } from './produtos-painel-service.js';

export async function listarBscVolumeProduto(request, env) {
  const url = new URL(request.url);
  const hoje = dataHoje();
  const inicio = dataValida(url.searchParams.get('inicio'), hoje.slice(0, 8) + '01');
  const fim = dataValida(url.searchParams.get('fim'), hoje);

  if (inicio > fim) {
    return { error: 'A data inicial não pode ser maior que a data final.', status: 400 };
  }
  if (!env.OMIE_APP_KEY || !env.OMIE_APP_SECRET) {
    return { error: 'A integração com o Omie ainda não foi configurada.', status: 503 };
  }

  const inicioAnterior = mesmoPeriodoAnoAnterior(inicio);
  const fimAnterior = mesmoPeriodoAnoAnterior(fim);
  const inicioAcumuladoAnterior = fimAnterior.slice(0, 4) + '-01-01';
  const inicioAcumuladoAtual = fim.slice(0, 4) + '-01-01';
  const periodos = [
    [inicioAnterior, fimAnterior, inicioAcumuladoAnterior],
    [inicio, fim, inicioAcumuladoAtual]
  ];

  const somenteBloco = url.searchParams.get('modo') === 'bloco';

if (somenteBloco) {
  const dias = (
    Date.parse(fim + 'T00:00:00Z') -
    Date.parse(inicio + 'T00:00:00Z')
  ) / 86400000 + 1;

  if (!Number.isInteger(dias) || dias < 1 || dias > 7) {
    return {
      error: 'O bloco de vendas deve ter entre 1 e 7 dias.',
      status: 400
    };
  }
}

  function projetar(nota) {
    const data = String(nota.ide.dEmi || '').split('/').reverse().join('-');
    return (nota.det || []).map(({ prod }) => [
      data,
      String(prod?.cProd ?? '').trim(),
      String(prod?.xProd ?? '').trim(),
      prod?.qCom,
      String(prod?.uCom ?? '').trim().toUpperCase(),
      String(nota.compl?.cChaveNFe ?? '').trim()
    ]);
  }

  const [config, unidades, eventos, ...consultas] = await Promise.all([
    env.DB.prepare('SELECT codigo_produto, pacotes_por_caixa FROM produtos_painel_config').all(),
    env.DB.prepare('SELECT codigo_produto, unidade_erp, modo, pacotes_por_unidade FROM bsc_unidades_volume').all(),
    env.DB.prepare('SELECT chave_nfe FROM bsc_nfe_canceladas').all(),
...periodos.map(([de, ate, acum], indice) => {
  if (somenteBloco) {
    if (indice === 0) return Promise.resolve({ notas: [] });

return listarNotasVendaOmie(
  env, de, ate, projetar, 'bsc-volume-v2',
  url.searchParams.get('atualizar') === '1'
);
  }

  return listarNotasVendaOmie(
    env, de < acum ? de : acum, ate, projetar, 'bsc-volume-v2'
  );
})
  ]);

  const erro = consultas.find(consulta => consulta.error);
  if (erro) return erro;

  const fatores = new Map((config.results || []).map(p =>
    [String(p.codigo_produto), Number(p.pacotes_por_caixa)]
  ));
    const regras = new Map((unidades.results || []).map(regra => [
    regra.codigo_produto + ':' + regra.unidade_erp,
    regra
  ]));
  const canceladas = new Set((eventos.results || []).map(evento => evento.chave_nfe));
  const mapa = new Map();
  const temVolume = [false, false];

  for (let i = 0; i < consultas.length; i++) {
    const [de, ate, acum] = periodos[i];

    for (const [, , itens, mascaraVenda] of consultas[i].notas) {
      if (!Array.isArray(itens) || !itens.length) {
        return { error: 'Uma nota de venda veio sem itens.', status: 502 };
      }

         if (canceladas.has(itens[0][5])) continue;

      for (const [j, [data, codigo, nome, qtd, unidade]] of itens.entries()) {
        if (mascaraVenda && !mascaraVenda[j]) continue;
        if (!/^\d{4}-\d{2}-\d{2}$/.test(data) || !codigo ||
            !Number.isFinite(qtd) || qtd < 0) {
          return { error: 'Uma nota de venda veio sem data, produto ou quantidade válidos.', status: 502 };
        }
        if (data > ate || (data < de && data < acum)) continue;

        const regra = regras.get(codigo + ':' + unidade) || regras.get(':' + unidade);

        if (!regra) {
          return {
            error: 'Unidade ' + (unidade || '(vazia)') +
              ' sem regra de volume para o produto ' + codigo + '.',
            status: 422
          };
        }
        if (regra.modo === 'IGNORAR') continue;

        let caixas = qtd;
        if (regra.modo === 'PACOTE') {
          const fator = fatores.get(codigo);
          if (!Number.isFinite(fator) || fator <= 0) {
            return {
              error: 'Confira os Pacotes por caixa do produto ' + codigo + '.',
              status: 422
            };
          }

          caixas = qtd * regra.pacotes_por_unidade / fator;
        }

        const linha = mapa.get(codigo) || {
          codigoProduto: codigo, produto: nome, p: [0, 0], a: [0, 0]
        };

        if (nome) linha.produto = nome;
        if (data >= de) linha.p[i] += caixas;
        if (data >= acum) linha.a[i] += caixas;

        temVolume[i] = true;
        mapa.set(codigo, linha);
      }
    }
  }

  const valor = (n, i) => temVolume[i] ? n : null;
  const variacao = (anterior, atual) =>
    anterior > 0 && atual !== null ? (atual - anterior) / anterior : null;

  const produtos = [...mapa.values()].map(({ codigoProduto, produto, p, a }) => ({
    codigoProduto,
    produto,
    quantidadeAnterior: valor(p[0], 0),
    quantidadeAtual: valor(p[1], 1),
    acumuladoAnterior: valor(a[0], 0),
    acumuladoAtual: valor(a[1], 1),
    variacao: variacao(valor(p[0], 0), valor(p[1], 1)),
    variacaoAcumulado: variacao(valor(a[0], 0), valor(a[1], 1))
  })).sort((a, b) => a.produto.localeCompare(b.produto, 'pt-BR'));

  const total = (campo, i) =>
    valor(produtos.reduce((soma, linha) => soma + (linha[campo] ?? 0), 0), i);

  const totalAnterior = total('quantidadeAnterior', 0);
  const totalAtual = total('quantidadeAtual', 1);
  const totalAcumuladoAnterior = total('acumuladoAnterior', 0);
  const totalAcumuladoAtual = total('acumuladoAtual', 1);

  return {
    inicio, fim, inicioAnterior, fimAnterior,
    inicioAcumuladoAnterior, inicioAcumuladoAtual,
    produtos, totalAnterior, totalAtual,
    totalAcumuladoAnterior, totalAcumuladoAtual,
    variacaoTotal: variacao(totalAnterior, totalAtual),
    variacaoTotalAcumulado: variacao(totalAcumuladoAnterior, totalAcumuladoAtual)
  };
}

export async function listarBscDevolucoesVolume(request, env) {
  const url = new URL(request.url);
  const hoje = dataHoje();
  const inicio = dataValida(url.searchParams.get('inicio'), hoje.slice(0, 8) + '01');
  const fim = dataValida(url.searchParams.get('fim'), hoje);

  if (inicio > fim) {
    return { error: 'A data inicial não pode ser maior que a data final.', status: 400 };
  }

  const inicioAnterior = mesmoPeriodoAnoAnterior(inicio);
  const fimAnterior = mesmoPeriodoAnoAnterior(fim);
  const janelas = [
    [inicioAnterior, fimAnterior],
    [inicio, fim],
    [fimAnterior.slice(0, 4) + '-01-01', fimAnterior],
    [fim.slice(0, 4) + '-01-01', fim]
  ];
  const primeira = janelas.map(j => j[0]).sort()[0];

  const [lotes, itens, unidades, cadastro] = await Promise.all([
    env.DB.prepare(
      'SELECT inicio, fim FROM bsc_devolucoes_xml_lotes ' +
      'WHERE fim >= ? AND inicio <= ? ORDER BY inicio'
    ).bind(primeira, fim).all(),

    env.DB.prepare(
      'SELECT dia, codigo_produto, unidade_erp, SUM(quantidade) AS quantidade ' +
      'FROM bsc_devolucoes_xml_itens_bsc WHERE dia BETWEEN ? AND ? ' +
      'AND cancelada = 0 AND codigo_produto IS NOT NULL ' +
      'GROUP BY dia, codigo_produto, unidade_erp'
    ).bind(primeira, fim).all(),

    env.DB.prepare(
      'SELECT codigo_produto, unidade_erp, modo, pacotes_por_unidade FROM bsc_unidades_volume'
    ).all(),

    listarCadastroProdutos(env)
  ]);

  const regras = new Map((unidades.results || []).map(r => [
    r.codigo_produto + ':' + r.unidade_erp, r
  ]));
  const produtos = new Map(cadastro.produtos.map(p => [String(p.codigoProduto), p]));

  function temCobertura(de, ate) {
    for (const lote of lotes.results || []) {
      if (lote.fim < de) continue;
      if (lote.inicio > de) return false;
      if (lote.fim >= ate) return true;

      const proximo = new Date(lote.fim + 'T00:00:00Z');
      proximo.setUTCDate(proximo.getUTCDate() + 1);
      de = proximo.toISOString().slice(0, 10);
    }
    return false;
  }

  const disponivel = janelas.map(([de, ate]) => temCobertura(de, ate));
  const totais = disponivel.map(ok => ok ? 0 : null);
  const porProduto = new Map();

  for (const item of itens.results || []) {
    const entra = janelas.map(([de, ate], i) =>
      disponivel[i] && item.dia >= de && item.dia <= ate
    );
    if (!entra.some(Boolean)) continue;

    const codigo = String(item.codigo_produto);
    const regra = regras.get(codigo + ':' + item.unidade_erp) ||
      regras.get(':' + item.unidade_erp);

    if (!regra) {
      return {
        error: 'Unidade ' + item.unidade_erp + ' sem regra para o produto ' + codigo + '.',
        status: 422
      };
    }
    if (regra.modo === 'IGNORAR') continue;

    const produto = produtos.get(codigo);
    let caixas = Number(item.quantidade);

    if (regra.modo === 'PACOTE') {
      const fator = Number(produto?.pacotesPorCaixa);
      if (!Number.isFinite(fator) || fator <= 0) {
        return {
          error: 'Confira Pacotes por caixa do produto ' + codigo + '.',
          status: 422
        };
      }
      caixas = caixas * Number(regra.pacotes_por_unidade) / fator;
    }

    const linha = porProduto.get(codigo) || {
      codigoProduto: codigo,
      produto: produto?.produto || 'Produto ' + codigo,
      valores: disponivel.map(ok => ok ? 0 : null)
    };

    entra.forEach((ok, i) => {
      if (ok) {
        linha.valores[i] += caixas;
        totais[i] += caixas;
      }
    });
    porProduto.set(codigo, linha);
  }

  return {
    devolucoes: [...porProduto.values()].map(({ codigoProduto, produto, valores: v }) => ({
      codigoProduto,
      produto,
      devolucaoAnterior: v[0],
      devolucaoAtual: v[1],
      devolucaoAcumuladaAnterior: v[2],
      devolucaoAcumuladaAtual: v[3]
    })).sort((a, b) => a.produto.localeCompare(b.produto, 'pt-BR')),

    totalAnterior: totais[0],
    totalAtual: totais[1],
    totalAcumuladoAnterior: totais[2],
    totalAcumuladoAtual: totais[3]
  };
}

export async function listarBscFinanceiroProduto(request, env) {
  const params = new URL(request.url).searchParams;
  if (params.get('modo') === 'teste-omie') {
    return testarBscFinanceiroProdutoOmie(params, env);
  }
  return consultarBscFinanceiroProduto(request, env, false);
}

async function testarBscFinanceiroProdutoOmie(params, env) {
  const inicio = params.get('inicio') || '';
  const fim = params.get('fim') || '';
  const diaMs = 86400000;
  const iso = ms => new Date(ms).toISOString().slice(0, 10);

  function milissegundos(dia) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dia)) return NaN;
    const ms = Date.parse(dia + 'T00:00:00Z');
    return Number.isFinite(ms) && iso(ms) === dia ? ms : NaN;
  }

  const primeiro = milissegundos(inicio);
  const ultimo = milissegundos(fim);
  const dias = (ultimo - primeiro) / diaMs + 1;

  if (!Number.isInteger(dias) || dias < 1 || dias > 31) {
    return { error: 'Informe um período válido de até 31 dias.', status: 400 };
  }
  if (!env.OMIE_APP_KEY || !env.OMIE_APP_SECRET) {
    return { error: 'Integração com o Omie não configurada.', status: 503 };
  }

  const eventos = await env.DB.prepare(
    'SELECT chave_nfe FROM bsc_nfe_canceladas'
  ).all();
  const canceladas = new Set(
    (eventos.results || []).map(x => String(x.chave_nfe).trim())
  );
  const produtos = new Map();

  function projetar(nota) {
    const dia = String(nota.ide.dEmi || '').split('/').reverse().join('-');
    const chave = String(nota.compl?.cChaveNFe || '').trim();

    return (nota.det || []).map(({ prod }) => [
      dia,
      chave,
      String(prod?.cProd ?? '').trim(),
      String(prod?.xProd ?? '').trim(),
      prod?.vProd ?? null,
      prod?.vDesc ?? 0,
      prod?.vICMSST ?? 0
    ]);
  }

  function centavos(valor) {
    if (typeof valor !== 'number' && typeof valor !== 'string') return NaN;
    if (typeof valor === 'string' && !valor.trim()) return NaN;
    const n = Number(valor);
    return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) : NaN;
  }

  let total = 0;
  for (let ms = primeiro; ms <= ultimo; ms += 7 * diaMs) {
    const de = iso(ms);
    const ate = iso(Math.min(ultimo, ms + 6 * diaMs));
    const consulta = await listarNotasVendaOmie(
      env, de, ate, projetar, 'bsc-financeiro-produto-teste-v1'
    );

    if (consulta.error) {
      return {
        error: 'Vendas de ' + de + ' a ' + ate + ': ' + consulta.error,
        status: consulta.status || 502
      };
    }

    for (const [, , itens, mascara] of consulta.notas) {
      if (!Array.isArray(itens) || !itens.length) {
        return { error: 'O Omie retornou uma nota de venda sem itens.', status: 502 };
      }

      for (const [i, [dia, chave, codigo, nome, mercadoria, desconto, st]] of itens.entries()) {
        if ((mascara && !mascara[i]) || canceladas.has(chave)) continue;

        const campos = [mercadoria, desconto, st].map(centavos);
        if (!codigo || !Number.isFinite(milissegundos(dia)) ||
            dia < de || dia > ate || !campos.every(Number.isSafeInteger)) {
          return { error: 'Item de venda sem data, código ou valor válido.', status: 502 };
        }

        const [bruto, desc, icmsSt] = campos;
        const valor = bruto - desc + icmsSt;
        const linha = produtos.get(codigo) || {
          codigoProduto: codigo, produto: nome || codigo, valor: 0
        };

        if (nome) linha.produto = nome;
        linha.valor += valor;
        total += valor;
        produtos.set(codigo, linha);
      }
    }
  }

  return {
    origem: 'omie',
    modo: 'teste',
    inicio,
    fim,
    totalAtual: total / 100,
    produtos: [...produtos.values()]
      .sort((a, b) => a.produto.localeCompare(b.produto, 'pt-BR'))
      .map(p => ({
        codigoProduto: p.codigoProduto,
        produto: p.produto,
        quantidadeAtual: p.valor / 100
      }))
  };
}

export async function listarBscDevolucoesFinanceiroProduto(request, env) {
  return consultarBscFinanceiroProduto(request, env, true);
}

async function consultarBscFinanceiroProduto(
  request,
  env,
  ehDevolucao
) {
  const url = new URL(request.url);
  const hoje = dataHoje();

  const inicio = dataValida(
    url.searchParams.get('inicio'),
    hoje.slice(0, 8) + '01'
  );

  const fim = dataValida(
    url.searchParams.get('fim'),
    hoje
  );

  if (inicio > fim) {
    return {
      error: 'A data inicial não pode ser maior que a data final.',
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

  const inicioAnterior = mesmoPeriodoAnoAnterior(inicio);
  const fimAnterior = mesmoPeriodoAnoAnterior(fim);

  const inicioAcumuladoAtual = fim.slice(0, 4) + '-01-01';
  const inicioAcumuladoAnterior =
    fimAnterior.slice(0, 4) + '-01-01';

  const valor = ehDevolucao
  ? 'ABS(NVL(ITE.VLRTOT, 0))'
  : '(NVL(ITE.VLRTOT, 0) - NVL(ITE.VLRDESC, 0) + NVL(ITE.VLRSUBST, 0))';

  const filtrosOperacao = ehDevolucao
    ? [
        '  AND CAB.CODTIPOPER = 1202',
        "  AND CAB.TIPMOV = 'D'"
      ]
    : [
        '  AND CAB.CODTIPOPER IN (1101, 1107)',
        "  AND CAB.TIPMOV = 'V'"
      ];

  const token = await obterTokenSankhya(env);

  const sql = [
    'SELECT',
    '  ITE.CODPROD AS CODIGO_PRODUTO,',
    "  NVL(PRO.DESCRPROD, 'SEM PRODUTO') AS PRODUTO,",

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicioAnterior + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fimAnterior + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ANTERIOR,',

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicio + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ATUAL,',

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicioAcumuladoAnterior + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fimAnterior + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ACUMULADO_ANTERIOR,',

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicioAcumuladoAtual + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ACUMULADO_ATUAL',

    'FROM TGFCAB CAB',
    'INNER JOIN TGFITE ITE ON ITE.NUNOTA = CAB.NUNOTA',
    'LEFT JOIN TGFPRO PRO ON PRO.CODPROD = ITE.CODPROD',

    "WHERE CAB.DTNEG >= TO_DATE('" + inicioAcumuladoAnterior + "', 'YYYY-MM-DD')",
    "  AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    ...filtrosOperacao,
    "  AND CAB.STATUSNOTA = 'L'",

    'GROUP BY ITE.CODPROD, PRO.DESCRPROD',
    'ORDER BY PRODUTO'
  ].join('\n');

  const linhas = await executarConsultaSankhya(token, sql);

  const itens = linhas.map(function(linha) {
    const anterior = numero(linha[2]);
    const atual = numero(linha[3]);
    const acumuladoAnterior = numero(linha[4]);
    const acumuladoAtual = numero(linha[5]);

    if (ehDevolucao) {
      return {
        codigoProduto: String(linha[0] || '').trim(),
        produto: String(linha[1] || 'Sem produto').trim(),
        devolucaoAnterior: anterior,
        devolucaoAtual: atual,
        devolucaoAcumuladaAnterior: acumuladoAnterior,
        devolucaoAcumuladaAtual: acumuladoAtual
      };
    }

    return {
      codigoProduto: String(linha[0] || '').trim(),
      produto: String(linha[1] || 'Sem produto').trim(),
      quantidadeAnterior: anterior,
      quantidadeAtual: atual,
      acumuladoAnterior: acumuladoAnterior,
      acumuladoAtual: acumuladoAtual,
      variacao:
        anterior > 0 ? (atual - anterior) / anterior : null,
      variacaoAcumulado:
        acumuladoAnterior > 0
          ? (acumuladoAtual - acumuladoAnterior) / acumuladoAnterior
          : null
    };
  });

  const totalAnterior = itens.reduce(function(total, item) {
    return total + (ehDevolucao
      ? item.devolucaoAnterior
      : item.quantidadeAnterior);
  }, 0);

  const totalAtual = itens.reduce(function(total, item) {
    return total + (ehDevolucao
      ? item.devolucaoAtual
      : item.quantidadeAtual);
  }, 0);

  const totalAcumuladoAnterior = itens.reduce(function(total, item) {
    return total + (ehDevolucao
      ? item.devolucaoAcumuladaAnterior
      : item.acumuladoAnterior);
  }, 0);

  const totalAcumuladoAtual = itens.reduce(function(total, item) {
    return total + (ehDevolucao
      ? item.devolucaoAcumuladaAtual
      : item.acumuladoAtual);
  }, 0);

  return {
    produtos: ehDevolucao ? undefined : itens,
    devolucoes: ehDevolucao ? itens : undefined,

    inicio: inicio,
    fim: fim,
    inicioAnterior: inicioAnterior,
    fimAnterior: fimAnterior,

    totalAnterior: totalAnterior,
    totalAtual: totalAtual,
    totalAcumuladoAnterior: totalAcumuladoAnterior,
    totalAcumuladoAtual: totalAcumuladoAtual,

    variacaoTotal:
      totalAnterior > 0
        ? (totalAtual - totalAnterior) / totalAnterior
        : null,

    variacaoTotalAcumulado:
      totalAcumuladoAnterior > 0
        ? (totalAcumuladoAtual - totalAcumuladoAnterior) /
          totalAcumuladoAnterior
        : null
  };
}

export async function listarBscFinanceiroCliente(request, env) {
  return consultarBscFinanceiroCliente(request, env, false);
}

export async function listarBscDevolucoesFinanceiroCliente(
  request,
  env
) {
  return consultarBscFinanceiroCliente(request, env, true);
}

async function consultarBscFinanceiroCliente(
  request,
  env,
  ehDevolucao
) {
  const url = new URL(request.url);
  const hoje = dataHoje();

  const inicio = dataValida(
    url.searchParams.get('inicio'),
    hoje.slice(0, 8) + '01'
  );

  const fim = dataValida(
    url.searchParams.get('fim'),
    hoje
  );

  if (inicio > fim) {
    return {
      error: 'A data inicial não pode ser maior que a data final.',
      status: 400
    };
  }

  const inicioAnterior = mesmoPeriodoAnoAnterior(inicio);
  const fimAnterior = mesmoPeriodoAnoAnterior(fim);

  const inicioAcumuladoAtual = fim.slice(0, 4) + '-01-01';
  const inicioAcumuladoAnterior =
    fimAnterior.slice(0, 4) + '-01-01';

  const valor = ehDevolucao
    ? 'ABS(NVL(ITE.VLRTOT, 0))'
    : '(NVL(ITE.VLRTOT, 0) - NVL(ITE.VLRDESC, 0) + NVL(ITE.VLRSUBST, 0))';

  const filtrosOperacao = ehDevolucao
    ? [
        '  AND CAB.CODTIPOPER = 1202',
        "  AND CAB.TIPMOV = 'D'"
      ]
    : [
        '  AND CAB.CODTIPOPER IN (1101, 1107)',
        "  AND CAB.TIPMOV = 'V'"
      ];

  const token = await obterTokenSankhya(env);

  const sql = [
    'SELECT',
    '  CAB.CODPARC AS CODIGO_PARCEIRO,',
    "  NVL(PAR.NOMEPARC, 'SEM CLIENTE') AS PARCEIRO,",

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicioAnterior + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fimAnterior + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ANTERIOR,',

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicio + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ATUAL,',

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicioAcumuladoAnterior + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fimAnterior + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ACUMULADO_ANTERIOR,',

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicioAcumuladoAtual + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ACUMULADO_ATUAL',

    'FROM TGFCAB CAB',
    'INNER JOIN TGFITE ITE ON ITE.NUNOTA = CAB.NUNOTA',
    'LEFT JOIN TGFPAR PAR ON PAR.CODPARC = CAB.CODPARC',

    "WHERE CAB.DTNEG >= TO_DATE('" + inicioAcumuladoAnterior + "', 'YYYY-MM-DD')",
    "  AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    ...filtrosOperacao,
    "  AND CAB.STATUSNOTA = 'L'",

    'GROUP BY CAB.CODPARC, PAR.NOMEPARC'
  ].join('\n');

  const resultados = await Promise.all([
    executarConsultaSankhya(token, sql),
    carregarClientesRentabilidade(env)
  ]);

  const linhas = resultados[0];
  const clientesPortal = resultados[1];

  const redePorCodigo = new Map(
    clientesPortal.map(function(cliente) {
      return [
        String(cliente.codigoParceiro || '').trim(),
        String(cliente.rede || '').trim()
      ];
    })
  );

  const grupos = new Map();

  linhas.forEach(function(linha) {
    const codigoParceiro = String(linha[0] || '').trim();
    const redeCadastrada = redePorCodigo.get(codigoParceiro);

    const cliente =
      redeCadastrada &&
      redeCadastrada !== 'SEM REDE'
        ? redeCadastrada
        : 'OUTROS';

    if (!grupos.has(cliente)) {
      grupos.set(cliente, {
        cliente: cliente,
        anterior: 0,
        atual: 0,
        acumuladoAnterior: 0,
        acumuladoAtual: 0
      });
    }

    const grupo = grupos.get(cliente);

    grupo.anterior += numero(linha[2]);
    grupo.atual += numero(linha[3]);
    grupo.acumuladoAnterior += numero(linha[4]);
    grupo.acumuladoAtual += numero(linha[5]);
  });

  const itens = Array.from(grupos.values())
    .sort(function(a, b) {
      if (a.cliente === 'OUTROS') return 1;
      if (b.cliente === 'OUTROS') return -1;

      return a.cliente.localeCompare(b.cliente, 'pt-BR');
    })
    .map(function(grupo) {
      if (ehDevolucao) {
        return {
          cliente: grupo.cliente,
          devolucaoAnterior: grupo.anterior,
          devolucaoAtual: grupo.atual,
          devolucaoAcumuladaAnterior: grupo.acumuladoAnterior,
          devolucaoAcumuladaAtual: grupo.acumuladoAtual
        };
      }

      return {
        cliente: grupo.cliente,
        quantidadeAnterior: grupo.anterior,
        quantidadeAtual: grupo.atual,
        acumuladoAnterior: grupo.acumuladoAnterior,
        acumuladoAtual: grupo.acumuladoAtual,
        variacao:
          grupo.anterior > 0
            ? (grupo.atual - grupo.anterior) / grupo.anterior
            : null,
        variacaoAcumulado:
          grupo.acumuladoAnterior > 0
            ? (grupo.acumuladoAtual - grupo.acumuladoAnterior) /
              grupo.acumuladoAnterior
            : null
      };
    });

  const totalAnterior = itens.reduce(function(total, item) {
    return total + (
      ehDevolucao
        ? item.devolucaoAnterior
        : item.quantidadeAnterior
    );
  }, 0);

  const totalAtual = itens.reduce(function(total, item) {
    return total + (
      ehDevolucao
        ? item.devolucaoAtual
        : item.quantidadeAtual
    );
  }, 0);

  const totalAcumuladoAnterior = itens.reduce(function(total, item) {
    return total + (
      ehDevolucao
        ? item.devolucaoAcumuladaAnterior
        : item.acumuladoAnterior
    );
  }, 0);

  const totalAcumuladoAtual = itens.reduce(function(total, item) {
    return total + (
      ehDevolucao
        ? item.devolucaoAcumuladaAtual
        : item.acumuladoAtual
    );
  }, 0);

  return {
    clientes: ehDevolucao ? undefined : itens,
    devolucoes: ehDevolucao ? itens : undefined,

    inicio: inicio,
    fim: fim,
    inicioAnterior: inicioAnterior,
    fimAnterior: fimAnterior,

    totalAnterior: totalAnterior,
    totalAtual: totalAtual,
    totalAcumuladoAnterior: totalAcumuladoAnterior,
    totalAcumuladoAtual: totalAcumuladoAtual,

    variacaoTotal:
      totalAnterior > 0
        ? (totalAtual - totalAnterior) / totalAnterior
        : null,

    variacaoTotalAcumulado:
      totalAcumuladoAnterior > 0
        ? (totalAcumuladoAtual - totalAcumuladoAnterior) /
          totalAcumuladoAnterior
        : null
  };
}

export async function listarBscFinanceiroPraca(request, env) {
  return consultarBscFinanceiroPraca(request, env, false);
}

export async function listarBscDevolucoesFinanceiroPraca(
  request,
  env
) {
  return consultarBscFinanceiroPraca(request, env, true);
}

async function consultarBscFinanceiroPraca(
  request,
  env,
  ehDevolucao
) {
  const url = new URL(request.url);
  const hoje = dataHoje();

  const inicio = dataValida(
    url.searchParams.get('inicio'),
    hoje.slice(0, 8) + '01'
  );

  const fim = dataValida(
    url.searchParams.get('fim'),
    hoje
  );

  if (inicio > fim) {
    return {
      error: 'A data inicial não pode ser maior que a data final.',
      status: 400
    };
  }

  const inicioAnterior = mesmoPeriodoAnoAnterior(inicio);
  const fimAnterior = mesmoPeriodoAnoAnterior(fim);

  const inicioAcumuladoAtual = fim.slice(0, 4) + '-01-01';
  const inicioAcumuladoAnterior =
    fimAnterior.slice(0, 4) + '-01-01';

  const valor = ehDevolucao
    ? 'ABS(NVL(ITE.VLRTOT, 0))'
    : '(NVL(ITE.VLRTOT, 0) - NVL(ITE.VLRDESC, 0) + NVL(ITE.VLRSUBST, 0))';

  const filtrosOperacao = ehDevolucao
    ? [
        '  AND CAB.CODTIPOPER = 1202',
        "  AND CAB.TIPMOV = 'D'"
      ]
    : [
        '  AND CAB.CODTIPOPER IN (1101, 1107)',
        "  AND CAB.TIPMOV = 'V'"
      ];

  const token = await obterTokenSankhya(env);

  const sql = [
    'SELECT',
    "  NVL(UFS.UF, 'SEM UF') AS UF,",

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicioAnterior + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fimAnterior + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ANTERIOR,',

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicio + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ATUAL,',

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicioAcumuladoAnterior + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fimAnterior + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ACUMULADO_ANTERIOR,',

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicioAcumuladoAtual + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ACUMULADO_ATUAL',

    'FROM TGFCAB CAB',
    'INNER JOIN TGFITE ITE ON ITE.NUNOTA = CAB.NUNOTA',
    'LEFT JOIN TGFPAR PAR ON PAR.CODPARC = CAB.CODPARC',
    'LEFT JOIN TSICID CID ON CID.CODCID = PAR.CODCID',
    'LEFT JOIN TSIUFS UFS ON UFS.CODUF = CID.UF',

    "WHERE CAB.DTNEG >= TO_DATE('" + inicioAcumuladoAnterior + "', 'YYYY-MM-DD')",
    "  AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    ...filtrosOperacao,
    "  AND CAB.STATUSNOTA = 'L'",

    'GROUP BY UFS.UF'
  ].join('\n');

  const linhas = await executarConsultaSankhya(token, sql);

  const pracas = linhas.map(function(linha) {
    const anterior = numero(linha[1]);
    const atual = numero(linha[2]);
    const acumuladoAnterior = numero(linha[3]);
    const acumuladoAtual = numero(linha[4]);

    if (ehDevolucao) {
      return {
        praca: nomeDaPraca(linha[0]),
        devolucaoAnterior: anterior,
        devolucaoAtual: atual,
        devolucaoAcumuladaAnterior: acumuladoAnterior,
        devolucaoAcumuladaAtual: acumuladoAtual
      };
    }

    return {
      praca: nomeDaPraca(linha[0]),
      quantidadeAnterior: anterior,
      quantidadeAtual: atual,
      acumuladoAnterior: acumuladoAnterior,
      acumuladoAtual: acumuladoAtual,
      variacao:
        anterior > 0
          ? (atual - anterior) / anterior
          : null,
      variacaoAcumulado:
        acumuladoAnterior > 0
          ? (acumuladoAtual - acumuladoAnterior) /
            acumuladoAnterior
          : null
    };
  }).sort(function(a, b) {
    return a.praca.localeCompare(b.praca, 'pt-BR');
  });

  const totalAnterior = pracas.reduce(function(total, item) {
    return total + (
      ehDevolucao
        ? item.devolucaoAnterior
        : item.quantidadeAnterior
    );
  }, 0);

  const totalAtual = pracas.reduce(function(total, item) {
    return total + (
      ehDevolucao
        ? item.devolucaoAtual
        : item.quantidadeAtual
    );
  }, 0);

  const totalAcumuladoAnterior = pracas.reduce(function(total, item) {
    return total + (
      ehDevolucao
        ? item.devolucaoAcumuladaAnterior
        : item.acumuladoAnterior
    );
  }, 0);

  const totalAcumuladoAtual = pracas.reduce(function(total, item) {
    return total + (
      ehDevolucao
        ? item.devolucaoAcumuladaAtual
        : item.acumuladoAtual
    );
  }, 0);

  return {
    pracas: ehDevolucao ? undefined : pracas,
    devolucoes: ehDevolucao ? pracas : undefined,

    inicio: inicio,
    fim: fim,
    inicioAnterior: inicioAnterior,
    fimAnterior: fimAnterior,

    totalAnterior: totalAnterior,
    totalAtual: totalAtual,
    totalAcumuladoAnterior: totalAcumuladoAnterior,
    totalAcumuladoAtual: totalAcumuladoAtual,

    variacaoTotal:
      totalAnterior > 0
        ? (totalAtual - totalAnterior) / totalAnterior
        : null,

    variacaoTotalAcumulado:
      totalAcumuladoAnterior > 0
        ? (totalAcumuladoAtual - totalAcumuladoAnterior) /
          totalAcumuladoAnterior
        : null
  };
}

function nomeDaPraca(uf) {
  const nomes = {
    AC:'Acre',
    AL:'Alagoas',
    AM:'Amazonas',
    AP:'Amapá',
    BA:'Bahia',
    CE:'Ceará',
    DF:'Distrito Federal',
    ES:'Espírito Santo',
    GO:'Goiás',
    MA:'Maranhão',
    MG:'Minas',
    MS:'Mato Grosso Sul',
    MT:'Mato Grosso',
    PA:'Pará',
    PB:'Paraíba',
    PE:'Pernambuco',
    PI:'Piauí',
    PR:'Paraná',
    RJ:'Rio de Janeiro',
    RN:'Rio Grande do Norte',
    RO:'Rondônia',
    RR:'Roraima',
    RS:'Rio Grande do Sul',
    SC:'Santa Catarina',
    SE:'Sergipe',
    SP:'São Paulo',
    TO:'Tocantins'
  };

  const codigo = String(uf || '').trim().toUpperCase();

  return nomes[codigo] || codigo || 'SEM UF';
}

export async function listarBscFinanceiroVendedor(request, env) {
  return consultarBscFinanceiroVendedor(request, env, false);
}

export async function listarBscDevolucoesFinanceiroVendedor(
  request,
  env
) {
  return consultarBscFinanceiroVendedor(request, env, true);
}

async function consultarBscFinanceiroVendedor(
  request,
  env,
  ehDevolucao
) {
  const url = new URL(request.url);
  const hoje = dataHoje();

  const inicio = dataValida(
    url.searchParams.get('inicio'),
    hoje.slice(0, 8) + '01'
  );

  const fim = dataValida(
    url.searchParams.get('fim'),
    hoje
  );

  if (inicio > fim) {
    return {
      error:'A data inicial não pode ser maior que a data final.',
      status:400
    };
  }

  const inicioAnterior = mesmoPeriodoAnoAnterior(inicio);
  const fimAnterior = mesmoPeriodoAnoAnterior(fim);

  const inicioAcumuladoAtual = fim.slice(0, 4) + '-01-01';
  const inicioAcumuladoAnterior =
    fimAnterior.slice(0, 4) + '-01-01';

  const valor = ehDevolucao
    ? 'ABS(NVL(ITE.VLRTOT, 0))'
    : '(NVL(ITE.VLRTOT, 0) - NVL(ITE.VLRDESC, 0) + NVL(ITE.VLRSUBST, 0))';

  const filtrosOperacao = ehDevolucao
    ? [
        '  AND CAB.CODTIPOPER = 1202',
        "  AND CAB.TIPMOV = 'D'"
      ]
    : [
        '  AND CAB.CODTIPOPER IN (1101, 1107)',
        "  AND CAB.TIPMOV = 'V'"
      ];

  const token = await obterTokenSankhya(env);

  const sql = [
    'SELECT',
    '  CAB.CODVEND AS CODIGO_VENDEDOR,',
    "  NVL(VEN.APELIDO, 'SEM VENDEDOR') AS VENDEDOR,",

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicioAnterior + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fimAnterior + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ANTERIOR,',

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicio + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ATUAL,',

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicioAcumuladoAnterior + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fimAnterior + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ACUMULADO_ANTERIOR,',

    '  SUM(CASE',
    "    WHEN CAB.DTNEG >= TO_DATE('" + inicioAcumuladoAtual + "', 'YYYY-MM-DD')",
    "     AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    '    THEN ' + valor,
    '    ELSE 0',
    '  END) AS VALOR_ACUMULADO_ATUAL',

    'FROM TGFCAB CAB',
    'INNER JOIN TGFITE ITE ON ITE.NUNOTA = CAB.NUNOTA',
    'LEFT JOIN TGFVEN VEN ON VEN.CODVEND = CAB.CODVEND',

    "WHERE CAB.DTNEG >= TO_DATE('" + inicioAcumuladoAnterior + "', 'YYYY-MM-DD')",
    "  AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    ...filtrosOperacao,
    "  AND CAB.STATUSNOTA = 'L'",

    'GROUP BY CAB.CODVEND, VEN.APELIDO'
  ].join('\n');

  const resultados = await Promise.all([
    executarConsultaSankhya(token, sql),
    ehDevolucao ? [] : listarMetasVendedores(env)
  ]);

  const linhas = resultados[0];
  const metas = resultados[1];

  const metasPorVendedor = new Map(
    metas.map(function(meta) {
      return [
        String(meta.codigoVendedor || '').trim(),
        numero(meta.meta)
      ];
    })
  );

  const vendedores = linhas.map(function(linha) {
    const codigoVendedor = String(linha[0] || '').trim();
    const vendedor = String(
      linha[1] || 'SEM VENDEDOR'
    ).trim();

    const anterior = numero(linha[2]);
    const atual = numero(linha[3]);
    const acumuladoAnterior = numero(linha[4]);
    const acumuladoAtual = numero(linha[5]);

    if (ehDevolucao) {
      return {
        codigoVendedor: codigoVendedor,
        vendedor: vendedor,
        devolucaoAnterior: anterior,
        devolucaoAtual: atual,
        devolucaoAcumuladaAnterior: acumuladoAnterior,
        devolucaoAcumuladaAtual: acumuladoAtual
      };
    }

    const meta = metasPorVendedor.get(codigoVendedor) || 0;

    return {
      codigoVendedor: codigoVendedor,
      vendedor: vendedor,
      quantidadeAnterior: anterior,
      quantidadeAtual: atual,
      acumuladoAnterior: acumuladoAnterior,
      acumuladoAtual: acumuladoAtual,
      meta: meta,
      percentualMeta: meta > 0 ? atual / meta : null,
      variacao:
        anterior > 0
          ? (atual - anterior) / anterior
          : null,
      variacaoAcumulado:
        acumuladoAnterior > 0
          ? (acumuladoAtual - acumuladoAnterior) /
            acumuladoAnterior
          : null
    };
  }).sort(function(a, b) {
    if (a.vendedor.toUpperCase() === 'EMPRESA') return -1;
    if (b.vendedor.toUpperCase() === 'EMPRESA') return 1;
    if (a.vendedor.toUpperCase() === 'OUTROS') return 1;
    if (b.vendedor.toUpperCase() === 'OUTROS') return -1;

    return a.vendedor.localeCompare(b.vendedor, 'pt-BR');
  });

  const totalAnterior = vendedores.reduce(function(total, item) {
    return total + (
      ehDevolucao
        ? item.devolucaoAnterior
        : item.quantidadeAnterior
    );
  }, 0);

  const totalAtual = vendedores.reduce(function(total, item) {
    return total + (
      ehDevolucao
        ? item.devolucaoAtual
        : item.quantidadeAtual
    );
  }, 0);

  const totalAcumuladoAnterior = vendedores.reduce(function(total, item) {
    return total + (
      ehDevolucao
        ? item.devolucaoAcumuladaAnterior
        : item.acumuladoAnterior
    );
  }, 0);

  const totalAcumuladoAtual = vendedores.reduce(function(total, item) {
    return total + (
      ehDevolucao
        ? item.devolucaoAcumuladaAtual
        : item.acumuladoAtual
    );
  }, 0);

  const totalMeta = ehDevolucao
    ? 0
    : vendedores.reduce(function(total, vendedor) {
        return total + vendedor.meta;
      }, 0);

  return {
    vendedores: ehDevolucao ? undefined : vendedores,
    devolucoes: ehDevolucao ? vendedores : undefined,

    inicio: inicio,
    fim: fim,
    inicioAnterior: inicioAnterior,
    fimAnterior: fimAnterior,

    totalAnterior: totalAnterior,
    totalAtual: totalAtual,
    totalAcumuladoAnterior: totalAcumuladoAnterior,
    totalAcumuladoAtual: totalAcumuladoAtual,
    totalMeta: totalMeta,

    percentualMetaTotal:
      totalMeta > 0 ? totalAtual / totalMeta : null,

    variacaoTotal:
      totalAnterior > 0
        ? (totalAtual - totalAnterior) / totalAnterior
        : null,

    variacaoTotalAcumulado:
      totalAcumuladoAnterior > 0
        ? (totalAcumuladoAtual - totalAcumuladoAnterior) /
          totalAcumuladoAnterior
        : null
  };
}

export async function listarBscVendedorPorProduto(request, env) {
  const url = new URL(request.url);
  const hoje = dataHoje();

  const inicio = dataValida(
    url.searchParams.get('inicio'),
    hoje.slice(0, 8) + '01'
  );

  const fim = dataValida(
    url.searchParams.get('fim'),
    hoje
  );

  if (inicio > fim) {
    return {
      error:'A data inicial não pode ser maior que a data final.',
      status:400
    };
  }

  const token = await obterTokenSankhya(env);

  const sql = [
    'SELECT',
    '  ITE.CODPROD AS CODIGO_PRODUTO,',
    "  NVL(PRO.DESCRPROD, 'SEM PRODUTO') AS PRODUTO,",
    '  CAB.CODVEND AS CODIGO_VENDEDOR,',
    "  NVL(VEN.APELIDO, 'SEM VENDEDOR') AS VENDEDOR,",
    '  SUM(NVL(ITE.QTDNEG, 0)) AS UNIDADES,',

    '  SUM(',
    '    CASE',
    '      WHEN NVL(VOA.QUANTIDADE, 0) > 0 THEN',
    '        CASE',
    "          WHEN VOA.DIVIDEMULTIPLICA = 'D'",
    '            THEN NVL(ITE.QTDNEG, 0) * VOA.QUANTIDADE',
    "          WHEN VOA.DIVIDEMULTIPLICA = 'M'",
    '            THEN NVL(ITE.QTDNEG, 0) / VOA.QUANTIDADE',
    '          ELSE NVL(ITE.QTDNEG, 0)',
    '        END',
    '      ELSE NVL(ITE.QTDNEG, 0)',
    '    END',
    '  ) AS CAIXAS',

    'FROM TGFCAB CAB',
    'INNER JOIN TGFITE ITE ON ITE.NUNOTA = CAB.NUNOTA',
    'LEFT JOIN TGFPRO PRO ON PRO.CODPROD = ITE.CODPROD',
    'LEFT JOIN TGFVEN VEN ON VEN.CODVEND = CAB.CODVEND',
    'LEFT JOIN TGFVOA VOA',
    '  ON VOA.CODPROD = ITE.CODPROD',
    '  AND VOA.CODVOL = ITE.CODVOL',
    '  AND (',
    "    (ITE.CONTROLE IS NULL AND VOA.CONTROLE = ' ')",
    '    OR (ITE.CONTROLE IS NOT NULL AND ITE.CONTROLE = VOA.CONTROLE)',
    '  )',

    "WHERE CAB.DTNEG >= TO_DATE('" + inicio + "', 'YYYY-MM-DD')",
    "  AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    "  AND CAB.TIPMOV = 'V'",
    "  AND CAB.STATUSNOTA = 'L'",
    '  AND CAB.CODTIPOPER IN (1101, 1107)',

    'GROUP BY',
    '  ITE.CODPROD,',
    '  PRO.DESCRPROD,',
    '  CAB.CODVEND,',
    '  VEN.APELIDO'
  ].join('\n');

  const linhas = await executarConsultaSankhya(token, sql);

  const produtosPorCodigo = new Map();
  const vendedoresPorCodigo = new Map();

  linhas.forEach(function(linha) {
    const codigoProduto = String(linha[0] || '').trim();
    const produto = String(linha[1] || 'SEM PRODUTO').trim();
    const codigoVendedor = String(linha[2] || '').trim();
    const vendedor = String(linha[3] || 'SEM VENDEDOR').trim();

    const unidades = numero(linha[4]);
    const caixas = numero(linha[5]);

    if (!produtosPorCodigo.has(codigoProduto)) {
      produtosPorCodigo.set(codigoProduto, {
        codigoProduto: codigoProduto,
        produto: produto,
        unidadesPorVendedor: {},
        caixasPorVendedor: {}
      });
    }

    if (!vendedoresPorCodigo.has(codigoVendedor)) {
      vendedoresPorCodigo.set(codigoVendedor, {
        codigoVendedor: codigoVendedor,
        vendedor: vendedor
      });
    }

    const produtoAtual = produtosPorCodigo.get(codigoProduto);

    produtoAtual.unidadesPorVendedor[codigoVendedor] =
      numero(produtoAtual.unidadesPorVendedor[codigoVendedor]) +
      unidades;

    produtoAtual.caixasPorVendedor[codigoVendedor] =
      numero(produtoAtual.caixasPorVendedor[codigoVendedor]) +
      caixas;
  });

  const vendedores = Array.from(vendedoresPorCodigo.values())
    .sort(function(a, b) {
      if (a.vendedor.toUpperCase() === 'EMPRESA') return -1;
      if (b.vendedor.toUpperCase() === 'EMPRESA') return 1;

      return a.vendedor.localeCompare(b.vendedor, 'pt-BR');
    });

  const produtos = Array.from(produtosPorCodigo.values())
    .sort(function(a, b) {
      return a.produto.localeCompare(b.produto, 'pt-BR');
    });

  const totaisUnidadesPorVendedor = {};
  const totaisCaixasPorVendedor = {};

  vendedores.forEach(function(vendedor) {
    totaisUnidadesPorVendedor[vendedor.codigoVendedor] = 0;
    totaisCaixasPorVendedor[vendedor.codigoVendedor] = 0;
  });

  produtos.forEach(function(produto) {
    vendedores.forEach(function(vendedor) {
      const codigo = vendedor.codigoVendedor;

      totaisUnidadesPorVendedor[codigo] +=
        numero(produto.unidadesPorVendedor[codigo]);

      totaisCaixasPorVendedor[codigo] +=
        numero(produto.caixasPorVendedor[codigo]);
    });
  });

  const totalUnidades = Object.values(
    totaisUnidadesPorVendedor
  ).reduce(function(total, valor) {
    return total + numero(valor);
  }, 0);

  const totalCaixas = Object.values(
    totaisCaixasPorVendedor
  ).reduce(function(total, valor) {
    return total + numero(valor);
  }, 0);

  return {
    inicio: inicio,
    fim: fim,
    vendedores: vendedores,
    produtos: produtos,
    totaisUnidadesPorVendedor: totaisUnidadesPorVendedor,
    totaisCaixasPorVendedor: totaisCaixasPorVendedor,
    totalUnidades: totalUnidades,
    totalCaixas: totalCaixas
  };
}

async function obterTokenSankhya(env) {
  const resposta = await fetch('https://api.sankhya.com.br/authenticate', {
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
  });

  if (!resposta.ok) {
    throw new Error('Autenticação Sankhya recusada.');
  }

  const dados = await resposta.json();

  if (!dados.access_token) {
    throw new Error('O Sankhya não retornou um token.');
  }

  return dados.access_token;
}

async function executarConsultaSankhya(token, sql) {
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
        requestBody: { sql: sql }
      })
    }
  );

  if (!resposta.ok) {
    throw new Error('Consulta Sankhya recusada.');
  }

  const dados = await resposta.json();

  if (String(dados.status || '') === '0') {
    throw new Error(
      dados.statusMessage || 'O Sankhya recusou a consulta.'
    );
  }

  if (!Array.isArray(dados.responseBody?.rows)) {
    throw new Error('O Sankhya não retornou produtos.');
  }

  return dados.responseBody.rows;
}

function dataValida(valor, padrao) {
  const texto = String(valor || '').trim();

  return /^\d{4}-\d{2}-\d{2}$/.test(texto)
    ? texto
    : padrao;
}

function mesmoPeriodoAnoAnterior(data) {
  const partes = String(data).split('-');
  const ano = Number(partes[0]) - 1;
  const mes = Number(partes[1]);
  const diaOriginal = Number(partes[2]);
  const ultimoDiaMes = new Date(Date.UTC(ano, mes, 0)).getUTCDate();
  const dia = Math.min(diaOriginal, ultimoDiaMes);

  return (
    String(ano) +
    '-' +
    String(mes).padStart(2, '0') +
    '-' +
    String(dia).padStart(2, '0')
  );
}

function dataHoje() {
  const agora = new Date();

  return (
    String(agora.getFullYear()) +
    '-' +
    String(agora.getMonth() + 1).padStart(2, '0') +
    '-' +
    String(agora.getDate()).padStart(2, '0')
  );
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
  return Number.isFinite(convertido) ? convertido : 0;
}

export async function listarBscPositivacaoProduto(request, env) {
  const url = new URL(request.url);
  const hoje = dataHoje();

  const inicio = dataValida(
    url.searchParams.get('inicio'),
    hoje.slice(0, 8) + '01'
  );

  const fim = dataValida(
    url.searchParams.get('fim'),
    hoje
  );

  if (inicio > fim) {
    return {
      error: 'A data inicial não pode ser maior que a data final.',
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

  const clientesPortal = await carregarClientesRentabilidade(env);

const codigosClientesPortal = clientesPortal
  .map(function(cliente) {
    return String(cliente.codigoParceiro || '').trim();
  })
  .filter(function(codigo) {
    return /^\d+$/.test(codigo);
  });

if (!codigosClientesPortal.length) {
  return {
    inicio: inicio,
    fim: fim,
    produtos: [],
    vendedores: [],
    indicadores: {
      clientesAtivos: 0,
      clientesPositivados: 0,
      clientesSemAtendimento: 0,
      percentualPositivacao: 0,
      percentualSemAtendimento: 0
    }
  };
}

const token = await obterTokenSankhya(env);

const sqlVendedoresClientes = [
  'SELECT',
  '  PAR.CODPARC AS CODIGO_CLIENTE,',
  '  PAR.CODVEND AS CODIGO_VENDEDOR,',
  "  NVL(VEN.APELIDO, 'SEM VENDEDOR') AS VENDEDOR",
  'FROM TGFPAR PAR',
  'LEFT JOIN TGFVEN VEN ON VEN.CODVEND = PAR.CODVEND',
  'WHERE PAR.CODPARC IN (' +
    codigosClientesPortal.join(', ') +
  ')'
].join('\n');

  const sqlVendas = [
    'SELECT',
    '  CAB.CODPARC AS CODIGO_CLIENTE,',
    '  ITE.CODPROD AS CODIGO_PRODUTO,',
    "  NVL(PRO.DESCRPROD, 'SEM PRODUTO') AS PRODUTO,",
    '  SUM(NVL(ITE.QTDNEG, 0)) AS QUANTIDADE,',
    '  SUM(' +
      '(NVL(ITE.VLRTOT, 0) - NVL(ITE.VLRDESC, 0) + ' +
      'NVL(ITE.VLRSUBST, 0))' +
    ') AS FATURAMENTO_LIQUIDO',
    'FROM TGFCAB CAB',
    'INNER JOIN TGFITE ITE ON ITE.NUNOTA = CAB.NUNOTA',
    'LEFT JOIN TGFPRO PRO ON PRO.CODPROD = ITE.CODPROD',
    "WHERE CAB.DTNEG >= TO_DATE('" + inicio + "', 'YYYY-MM-DD')",
    "  AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
    "  AND CAB.TIPMOV = 'V'",
    "  AND CAB.STATUSNOTA = 'L'",
    '  AND CAB.CODTIPOPER IN (1101, 1107)',
    'GROUP BY',
    '  CAB.CODPARC,',
    '  ITE.CODPROD,',
    '  PRO.DESCRPROD'
  ].join('\n');

  const resultados = await Promise.all([
    executarConsultaSankhya(token, sqlVendedoresClientes),
    executarConsultaSankhya(token, sqlVendas)
  ]);

  const clientesAtivosPorCodigo = new Map();
  const vendedoresPorCodigo = new Map();

 const vendedorPorCliente = new Map();

resultados[0].forEach(function(linha) {
  const codigoCliente = String(linha[0] || '').trim();

  vendedorPorCliente.set(codigoCliente, {
    codigoVendedor: String(linha[1] || '').trim() ||
      'SEM_VENDEDOR',
    vendedor: String(linha[2] || 'SEM VENDEDOR').trim()
  });
});

clientesPortal.forEach(function(cliente) {
  const codigoCliente = String(cliente.codigoParceiro || '').trim();

  if (!/^\d+$/.test(codigoCliente)) return;

  const dadosVendedor = vendedorPorCliente.get(codigoCliente) || {
    codigoVendedor: 'SEM_VENDEDOR',
    vendedor: 'SEM VENDEDOR'
  };

  clientesAtivosPorCodigo.set(codigoCliente, dadosVendedor);

  if (!vendedoresPorCodigo.has(dadosVendedor.codigoVendedor)) {
    vendedoresPorCodigo.set(dadosVendedor.codigoVendedor, {
      codigoVendedor: dadosVendedor.codigoVendedor,
      vendedor: dadosVendedor.vendedor,
      clientesAtivos: 0,
      clientesPositivados: new Set()
    });
  }

  vendedoresPorCodigo.get(
    dadosVendedor.codigoVendedor
  ).clientesAtivos += 1;
});

  const produtosPorCodigo = new Map();
  const clientesPositivados = new Set();

  resultados[1].forEach(function(linha) {
    const codigoCliente = String(linha[0] || '').trim();
    const clienteAtivo = clientesAtivosPorCodigo.get(codigoCliente);

    if (!clienteAtivo) return;

    const codigoProduto = String(linha[1] || '').trim();
    const produto = String(linha[2] || 'SEM PRODUTO').trim();
    const quantidade = numero(linha[3]);
    const faturamentoLiquido = numero(linha[4]);

    clientesPositivados.add(codigoCliente);

    const vendedor = vendedoresPorCodigo.get(
      clienteAtivo.codigoVendedor
    );

    if (vendedor) {
      vendedor.clientesPositivados.add(codigoCliente);
    }

    if (!produtosPorCodigo.has(codigoProduto)) {
      produtosPorCodigo.set(codigoProduto, {
        codigoProduto: codigoProduto,
        produto: produto,
        clientesPositivados: new Set(),
        quantidade: 0,
        faturamentoLiquido: 0
      });
    }

    const produtoAtual = produtosPorCodigo.get(codigoProduto);

    produtoAtual.clientesPositivados.add(codigoCliente);
    produtoAtual.quantidade += quantidade;
    produtoAtual.faturamentoLiquido += faturamentoLiquido;
  });

  const totalClientes = clientesAtivosPorCodigo.size;

  const produtos = Array.from(produtosPorCodigo.values())
    .map(function(produto) {
      const quantidadeClientesPositivados =
        produto.clientesPositivados.size;

      return {
        codigoProduto: produto.codigoProduto,
        produto: produto.produto,
        clientesPositivados: quantidadeClientesPositivados,
        aPositivar: totalClientes - quantidadeClientesPositivados,
        percentualPositivacao: totalClientes > 0
          ? quantidadeClientesPositivados / totalClientes
          : 0,
        quantidade: produto.quantidade,
        faturamentoLiquido: produto.faturamentoLiquido
      };
    })
    .sort(function(a, b) {
      return b.clientesPositivados - a.clientesPositivados ||
        a.produto.localeCompare(b.produto, 'pt-BR');
    });

  const vendedores = Array.from(vendedoresPorCodigo.values())
    .map(function(vendedor) {
      const positivados = vendedor.clientesPositivados.size;

      const clientesNaoPositivados = clientesPortal
  .filter(function(cliente) {
    const codigo = String(cliente.codigoParceiro || '').trim();
    const cadastro = clientesAtivosPorCodigo.get(codigo);

    return cadastro &&
      cadastro.codigoVendedor === vendedor.codigoVendedor &&
      !vendedor.clientesPositivados.has(codigo);
  })
  .map(function(cliente) {
    return {
      codigo: String(cliente.codigoParceiro || '').trim(),
      cliente: String(cliente.cliente || '').trim(),
      rede: String(cliente.rede || '').trim() || 'SEM REDE'
    };
  })
  .sort(function(a, b) {
    return a.cliente.localeCompare(b.cliente, 'pt-BR');
  });

      return {
        codigoVendedor: vendedor.codigoVendedor,
        vendedor: vendedor.vendedor,
        clientesAtivos: vendedor.clientesAtivos,
        positivados: positivados,
        naoPositivados: vendedor.clientesAtivos - positivados,
        clientesNaoPositivados: clientesNaoPositivados,
        percentualPositivacao: vendedor.clientesAtivos > 0
          ? positivados / vendedor.clientesAtivos
          : 0
      };
    })
    .sort(function(a, b) {
      if (a.vendedor.toUpperCase() === 'EMPRESA') return -1;
      if (b.vendedor.toUpperCase() === 'EMPRESA') return 1;

      return a.vendedor.localeCompare(b.vendedor, 'pt-BR');
    });

  return {
    inicio: inicio,
    fim: fim,
    produtos: produtos,
    indicadores: {
      clientesAtivos: totalClientes,
      clientesPositivados: clientesPositivados.size,
      clientesSemAtendimento: totalClientes - clientesPositivados.size,
      percentualPositivacao: totalClientes > 0
        ? clientesPositivados.size / totalClientes
        : 0,
      percentualSemAtendimento: totalClientes > 0
        ? (totalClientes - clientesPositivados.size) / totalClientes
        : 0
    },
    vendedores: vendedores
  };
}
