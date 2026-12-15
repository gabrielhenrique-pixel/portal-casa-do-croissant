import { carregarClientesRentabilidade } from './clientes-rentabilidade.js';

export async function salvarInvestimentoRentabilidade(env, dados, username) {
  await garantirTabelaInvestimentosRentabilidade(env);

  const inicio = dataIsoValida(dados?.inicio);
  const fim = dataIsoValida(dados?.fim);
  const tipo = textoObrigatorio(dados?.tipo, 'Informe o tipo de investimento.');
  const tipoValor = String(dados?.tipoValor || '').trim().toUpperCase();
  const responsavel = textoObrigatorio(
    dados?.responsavel,
    'Informe o responsável.'
  );
  const status = textoObrigatorio(dados?.status, 'Informe o status.');
  const valor = numeroPositivo(dados?.valor);

  if (!inicio || !fim) {
    return { error: 'Informe a data inicial e a data final.', status: 400 };
  }

  if (fim < inicio) {
    return {
      error: 'A data final não pode ser anterior à data inicial.',
      status: 400
    };
  }

  if (!['PREVISAO', 'REAL'].includes(tipoValor)) {
    return { error: 'Selecione o tipo do valor.', status: 400 };
  }

  if (!Number.isFinite(valor) || valor <= 0) {
    return { error: 'Informe um valor válido.', status: 400 };
  }

  const rede = await encontrarRedeCadastrada(env, dados?.rede);

  if (!rede) {
    return {
      error: 'Selecione uma rede cadastrada na rentabilidade.',
      status: 400
    };
  }

  const agora = new Date().toISOString();
  const id = crypto.randomUUID();
  const valorPrevisto = tipoValor === 'PREVISAO' ? valor : 0;
  const valorReal = tipoValor === 'REAL' ? valor : null;

  await env.DB.prepare(
    'INSERT INTO rentabilidade_investimentos (' +
      'id, data_inicio, data_fim, rede, tipo, tipo_valor, ' +
      'valor_previsto, valor_real, responsavel, status, created_by, created_at' +
    ') VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)'
  ).bind(
    id,
    inicio,
    fim,
    rede,
    tipo,
    tipoValor,
    valorPrevisto,
    valorReal,
    responsavel,
    status,
    String(username || ''),
    agora
  ).run();

  return {
    id,
    rede,
    inicio,
    fim,
    tipoValor,
    valorPrevisto,
    valorReal
  };
}

export async function listarInvestimentosDaMargemRede(env, inicio, fim) {
  validarPeriodo(inicio, fim);
  await garantirTabelaInvestimentosRentabilidade(env);

  const resultado = await env.DB.prepare(
    `SELECT
      rede,
      data_inicio,
      data_fim,
      valor_previsto,
      valor_real
    FROM rentabilidade_investimentos
    WHERE data_inicio >= ?
  AND data_inicio <= ?
      AND (
        valor_real IS NOT NULL
        OR valor_previsto > 0
      )`
  ).bind(inicio, fim).all();

  if (!Array.isArray(resultado.results)) {
    throw new Error('Não foi possível ler os investimentos do banco.');
  }

  const porRede = new Map();

  for (const registro of resultado.results) {
    const valor = calcularRateioInvestimento(
      registro,
      inicio,
      fim
    );

    porRede.set(
      registro.rede,
      (porRede.get(registro.rede) || 0) + valor
    );
  }

  return Array.from(
    porRede,
    function(item) {
      return {
        rede:item[0],
        valor_real:item[1]
      };
    }
  );
}

export function calcularRateioInvestimento(registro, inicio, fim) {
  validarPeriodo(inicio, fim);
  validarPeriodo(registro.data_inicio, registro.data_fim);

  var valorBase = registro.valor_real;

  if (
    valorBase === null ||
    valorBase === undefined ||
    valorBase === ''
  ) {
    valorBase = registro.valor_previsto;
  }

  if (!Number.isFinite(Number(valorBase))) {
    throw new Error('Investimento com valor inválido.');
  }

 return Number(valorBase);
}

function validarPeriodo(inicio, fim) {
  if (!dataIsoValida(inicio) || !dataIsoValida(fim) || inicio > fim) {
    throw new Error('Período inválido. Informe datas válidas em ordem crescente.');
  }
}

export async function redesRentabilidade(env) {
  const clientes = await carregarClientesRentabilidade(env);

  return Array.from(new Set(
    clientes
      .map((cliente) => String(cliente.rede || '').trim())
      .filter(Boolean)
  )).sort((a, b) => a.localeCompare(b, 'pt-BR'));
}

async function encontrarRedeCadastrada(env, valor) {
  const chave = normalizarRede(valor);

  if (!chave) return '';

  const redes = await redesRentabilidade(env);
  return redes.find((rede) => normalizarRede(rede) === chave) || '';
}

export async function excluirInvestimento(env, id) {
  await garantirTabelaInvestimentosRentabilidade(env);

  const investimentoId = String(id || '').trim();

  if (!investimentoId) {
    return { error: 'Investimento não informado.', status: 400 };
  }

  const investimento = await env.DB.prepare(
    `SELECT id, rede, tipo, tipo_valor, valor_previsto, valor_real
     FROM rentabilidade_investimentos
     WHERE id = ?`
  ).bind(investimentoId).first();

  if (!investimento) {
    return {
      error: 'Investimento não encontrado.',
      status: 404
    };
  }

  await env.DB.prepare(
    'DELETE FROM rentabilidade_investimentos WHERE id = ?'
  ).bind(investimentoId).run();

  return {
    id: investimento.id,
    rede: investimento.rede,
    tipo: investimento.tipo,
    tipoValor: investimento.tipo_valor,
    valorPrevisto: Number(investimento.valor_previsto || 0),
    valorReal: investimento.valor_real === null
      ? null
      : Number(investimento.valor_real)
  };
}

export async function atualizarInvestimentosEmLote(env, itens) {
  if (!Array.isArray(itens) || !itens.length) {
    return { error: 'Nenhum investimento informado.', status: 400 };
  }

  const existentes = new Map(
    (await listarTodosInvestimentos(env)).map(item => [String(item.id), item])
  );
  const redes = await redesRentabilidade(env);
  const redesPorNome = new Map(redes.map(rede => [normalizarRede(rede), rede]));
  const ids = new Set();
  const comandos = [];

  function lerValor(valor, vazio) {
    if (valor == null || String(valor).trim() === '') return vazio;
    if (!/^\d+(?:[.,]\d{1,2})?$/.test(String(valor).trim())) return NaN;
    const numero = Number(String(valor).trim().replace(',', '.'));
    return Number.isSafeInteger(Math.round(numero * 100)) ? numero : NaN;
  }

  for (const item of itens) {
    const id = String(item?.id ?? '');
    const anterior = existentes.get(id);

    if (!anterior || ids.has(id)) {
      return { error: 'A lista contém um investimento inexistente ou repetido.', status: 400 };
    }

    const inicio = dataIsoValida(item.data_inicio);
    const fim = dataIsoValida(item.data_fim);
    const redeInformada = String(item.rede ?? '').trim();
    const rede = redeInformada === anterior.rede
      ? anterior.rede
      : redesPorNome.get(normalizarRede(redeInformada));
    const tipo = String(item.tipo ?? '').trim();
    const tipoValor = String(item.tipo_valor ?? '').trim().toUpperCase();
    const previsto = lerValor(item.valor_previsto, 0);
    const real = lerValor(item.valor_real, null);
    const responsavel = String(item.responsavel ?? '').trim();
    const status = String(item.status ?? '').trim();
    const nome = anterior.rede + ' — ' + anterior.tipo;

    if (!inicio || !fim || fim < inicio || !rede || !tipo || !responsavel || !status) {
      return {
        error: nome + ': confira as datas, a rede cadastrada, o tipo, o responsável e o status.',
        status: 400
      };
    }

    if (
      !['PREVISAO', 'REAL'].includes(tipoValor) ||
      !Number.isFinite(previsto) ||
      (real !== null && !Number.isFinite(real)) ||
      (tipoValor === 'PREVISAO' && previsto <= 0) ||
      (tipoValor === 'REAL' && !(real > 0))
    ) {
      return {
        error: nome + ': informe um valor positivo para o tipo de valor escolhido.',
        status: 400
      };
    }

    ids.add(id);
    comandos.push(env.DB.prepare(
      `UPDATE rentabilidade_investimentos
       SET data_inicio = ?, data_fim = ?, rede = ?, tipo = ?, tipo_valor = ?,
           valor_previsto = ?, valor_real = ?, responsavel = ?, status = ?
       WHERE id = ?`
    ).bind(inicio, fim, rede, tipo, tipoValor, previsto, real, responsavel, status, id));
  }

  await env.DB.batch(comandos);
  return { totalAtualizado: comandos.length };
}

export async function listarTodosInvestimentos(env) {
  await garantirTabelaInvestimentosRentabilidade(env);

  const resultado = await env.DB.prepare(
    `SELECT
      id,
      data_inicio,
      data_fim,
      rede,
      tipo,
      tipo_valor,
      valor_previsto,
      valor_real,
      responsavel,
      status,
      created_at
    FROM rentabilidade_investimentos
    ORDER BY data_inicio DESC, created_at DESC`
  ).all();

  return Array.isArray(resultado.results)
    ? resultado.results
    : [];
}

export async function listarInvestimentosPendentes(env) {
  await garantirTabelaInvestimentosRentabilidade(env);

  const resultado = await env.DB.prepare(
    `SELECT
      id,
      data_inicio,
      data_fim,
      rede,
      tipo,
      valor_previsto,
      responsavel,
      status
    FROM rentabilidade_investimentos
    WHERE tipo_valor = 'PREVISAO'
      AND valor_real IS NULL
    ORDER BY data_inicio ASC, created_at DESC`
  ).all();

  return Array.isArray(resultado.results)
    ? resultado.results
    : [];
}

export async function informarValorRealInvestimento(env, id, valorInformado) {
  await garantirTabelaInvestimentosRentabilidade(env);

  const investimentoId = String(id || '').trim();
  const valorReal = numeroPositivo(valorInformado);

  if (!investimentoId) {
    return { error: 'Investimento não informado.', status: 400 };
  }

  if (!Number.isFinite(valorReal) || valorReal <= 0) {
    return { error: 'Informe um valor real válido.', status: 400 };
  }

  const pendente = await env.DB.prepare(
    `SELECT id, rede, valor_previsto
     FROM rentabilidade_investimentos
     WHERE id = ?
       AND tipo_valor = 'PREVISAO'
       AND valor_real IS NULL`
  ).bind(investimentoId).first();

  if (!pendente) {
    return {
      error: 'Investimento pendente não encontrado.',
      status: 404
    };
  }

  await env.DB.prepare(
    `UPDATE rentabilidade_investimentos
     SET valor_real = ?
     WHERE id = ?`
  ).bind(valorReal, investimentoId).run();

  return {
    id: investimentoId,
    rede: pendente.rede,
    valorPrevisto: Number(pendente.valor_previsto || 0),
    valorReal
  };
}

async function garantirTabelaInvestimentosRentabilidade(env) {
  await env.DB.batch([
    env.DB.prepare(
      'CREATE TABLE IF NOT EXISTS rentabilidade_investimentos (' +
        'id TEXT PRIMARY KEY, ' +
        'data_inicio TEXT NOT NULL, ' +
        'data_fim TEXT NOT NULL, ' +
        'rede TEXT NOT NULL, ' +
        'tipo TEXT NOT NULL, ' +
        'tipo_valor TEXT NOT NULL, ' +
        'valor_previsto REAL NOT NULL DEFAULT 0, ' +
        'valor_real REAL, ' +
        'responsavel TEXT NOT NULL, ' +
        'status TEXT NOT NULL, ' +
        'created_by TEXT NOT NULL, ' +
        'created_at TEXT NOT NULL' +
      ')'
    ),
    env.DB.prepare(
      'CREATE INDEX IF NOT EXISTS idx_rentabilidade_investimentos_fim_rede ' +
      'ON rentabilidade_investimentos (data_fim, rede)'
    )
  ]);
}

function dataIsoValida(valor) {
  const texto = String(valor || '').trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return '';
  const data = new Date(texto + 'T00:00:00Z');
  return Number.isFinite(data.getTime()) && data.toISOString().slice(0, 10) === texto
    ? texto : '';
}

function textoObrigatorio(valor, mensagem) {
  const texto = String(valor || '').trim();

  if (!texto) {
    throw new Error(mensagem);
  }

  return texto;
}

function numeroPositivo(valor) {
  if (typeof valor === 'number') return valor;

  let texto = String(valor || '').replace('R$', '').trim();

  if (texto.includes(',')) {
    texto = texto.replace(/\./g, '').replace(',', '.');
  }

  return Number(texto);
}

function normalizarRede(valor) {
  return String(valor || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim()
    .toUpperCase();
}
