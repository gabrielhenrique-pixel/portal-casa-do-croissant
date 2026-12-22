import { listarBscVolumeProduto } from './bsc-comercial-service.js';

const MINUTO = 60_000;
const DIA = 86_400_000;

function hojeEmSaoPaulo() {
  const partes = new Intl.DateTimeFormat('pt-BR', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());

  const ler = tipo => partes.find(parte => parte.type === tipo).value;
  return ler('year') + '-' + ler('month') + '-' + ler('day');
}

export async function atualizarResumoVendasBsc(env) {
  const hoje = hojeEmSaoPaulo();
  const agora = Date.now();
  const primeiroDia = hoje.slice(0, 7) + '-01';

  const alvo = await env.DB.prepare(`
    WITH RECURSIVE calendario(dia) AS (
      SELECT ?
      UNION ALL
      SELECT date(dia, '+1 day') FROM calendario WHERE dia < ?
    )
    SELECT c.dia
    FROM calendario c
    LEFT JOIN bsc_resumo_vendas_blocos s
      ON s.inicio = c.dia AND s.fim = c.dia
    LEFT JOIN bsc_resumo_vendas_tentativas t ON t.dia = c.dia
    WHERE COALESCE(t.tentar_depois, 0) <= ?
      AND (
        s.inicio IS NULL OR s.atualizado_em <= CASE
          WHEN c.dia = ? THEN ?
          WHEN c.dia >= date(?, '-2 days') THEN ?
          ELSE ?
        END
      )
    ORDER BY CASE
      WHEN c.dia = ? THEN 0
      WHEN substr(c.dia, 1, 7) IN (
        strftime('%Y-%m', date(?, 'start of month', '-1 month')),
        strftime('%Y-%m', date(?, 'start of month', '-13 months'))
      ) THEN 1
      WHEN c.dia >= date(?, 'start of month') THEN 2
      ELSE 3
    END, CASE WHEN s.inicio IS NULL THEN 0 ELSE 1 END, c.dia DESC
    LIMIT 1
  `).bind(
    primeiroDia, hoje, agora,
    hoje, new Date(agora - 15 * MINUTO).toISOString(),
    hoje, new Date(agora - 4 * 60 * MINUTO).toISOString(),
    new Date(agora - 30 * DIA).toISOString(),
    hoje, hoje, hoje, hoje
  ).first();

  if (!alvo) return;

  const dia = alvo.dia;

  const reserva = await env.DB.prepare(`
    INSERT INTO bsc_resumo_vendas_tentativas (dia, tentar_depois)
    VALUES (?, ?)
    ON CONFLICT(dia) DO UPDATE SET tentar_depois = excluded.tentar_depois
    WHERE bsc_resumo_vendas_tentativas.tentar_depois <= ?
  `).bind(dia, agora + 30 * MINUTO, agora).run();

  if (!reserva.meta.changes) return;

  try {
    const consulta = new Request(
      'https://portal.acasadocroissant.com.br/api/bsc/volume-produto' +
      '?modo=bloco&atualizar=1&inicio=' + dia + '&fim=' + dia
    );

    const resultado = await listarBscVolumeProduto(consulta, env);

    if (!resultado || resultado.error || !Array.isArray(resultado.produtos)) {
      console.warn('[BSC_RESUMO_VENDAS] Não salvou', dia,
        resultado?.error || 'resposta inválida');
      return;
    }

    const resumo = {
      total: resultado.totalAtual,
      produtos: resultado.produtos.map(p => ({
        codigo: p.codigoProduto,
        nome: p.produto,
        caixas: p.quantidadeAtual
      }))
    };

    await env.DB.prepare(`
      INSERT INTO bsc_resumo_vendas_blocos (inicio, fim, dados, atualizado_em)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(inicio, fim) DO UPDATE SET
        dados = excluded.dados,
        atualizado_em = excluded.atualizado_em
    `).bind(dia, dia, JSON.stringify(resumo), new Date().toISOString()).run();

    console.log('[BSC_RESUMO_VENDAS] SALVO', dia, resumo.produtos.length);
  } catch (erro) {
    console.error('[BSC_RESUMO_VENDAS] Falhou', dia, erro?.name || 'Erro');
  }
}

export async function atualizarResumoSemanalBsc(env) {
  const hoje = hojeEmSaoPaulo();
  const agora = Date.now();
  const mesCorrente = hoje.slice(0, 7) + '-01';
  const primeiroMes = (Number(hoje.slice(0, 4)) - 1) + '-01-01';

  const alvo = await env.DB.prepare(`
    WITH RECURSIVE meses(mes) AS (
      SELECT ?
      UNION ALL
      SELECT date(mes, '+1 month')
      FROM meses
      WHERE date(mes, '+1 month') < ?
    ),
    deslocamentos(d) AS (
      VALUES (0), (7), (14), (21), (28)
    ),
    blocos AS (
      SELECT
        m.mes,
        date(m.mes, '+' || x.d || ' days') AS inicio,
        MIN(
          date(m.mes, '+' || (x.d + 6) || ' days'),
          date(m.mes, '+1 month', '-1 day')
        ) AS fim
      FROM meses m CROSS JOIN deslocamentos x
      WHERE date(m.mes, '+' || x.d || ' days') < date(m.mes, '+1 month')
    )
    SELECT b.inicio, b.fim
    FROM blocos b
    LEFT JOIN bsc_resumo_vendas_blocos s
      ON s.inicio = b.inicio AND s.fim = b.fim
    LEFT JOIN bsc_resumo_vendas_tentativas t
      ON t.dia = 'semana:' || b.inicio || ':' || b.fim
    WHERE b.mes < ?
      AND COALESCE(t.tentar_depois, 0) <= ?
      AND (s.inicio IS NULL OR s.atualizado_em <= ?)
    ORDER BY
      CASE WHEN s.inicio IS NULL THEN 0 ELSE 1 END,
      CASE WHEN b.mes IN (date(?, '-1 month'), date(?, '-13 months'))
           THEN 0 ELSE 1 END,
      b.mes DESC,
      b.inicio
    LIMIT 1
  `).bind(
    primeiroMes, mesCorrente, mesCorrente, agora,
    new Date(agora - 30 * DIA).toISOString(),
    mesCorrente, mesCorrente
  ).first();

  if (!alvo) return;

  const { inicio, fim } = alvo;
  const chaveTentativa = 'semana:' + inicio + ':' + fim;

  const reserva = await env.DB.prepare(`
    INSERT INTO bsc_resumo_vendas_tentativas (dia, tentar_depois)
    VALUES (?, ?)
    ON CONFLICT(dia) DO UPDATE SET tentar_depois = excluded.tentar_depois
    WHERE bsc_resumo_vendas_tentativas.tentar_depois <= ?
  `).bind(chaveTentativa, agora + 30 * MINUTO, agora).run();

  if (!reserva.meta.changes) return;

  try {
    const consulta = new Request(
      'https://portal.acasadocroissant.com.br/api/bsc/volume-produto' +
      '?modo=bloco&atualizar=1&inicio=' + inicio + '&fim=' + fim
    );

    const resultado = await listarBscVolumeProduto(consulta, env);

    if (!resultado || resultado.error || !Array.isArray(resultado.produtos)) {
      console.warn('[BSC_RESUMO_SEMANAL] Não salvou', inicio, fim,
        resultado?.error || 'Resposta inválida');
      return;
    }

    const resumo = {
      total: resultado.totalAtual,
      produtos: resultado.produtos.map(p => ({
        codigo: p.codigoProduto,
        nome: p.produto,
        caixas: p.quantidadeAtual
      }))
    };

    await env.DB.prepare(`
      INSERT INTO bsc_resumo_vendas_blocos (inicio, fim, dados, atualizado_em)
      VALUES (?, ?, ?, ?)
      ON CONFLICT(inicio, fim) DO UPDATE SET
        dados = excluded.dados,
        atualizado_em = excluded.atualizado_em
    `).bind(inicio, fim, JSON.stringify(resumo), new Date().toISOString()).run();

    console.log('[BSC_RESUMO_SEMANAL] SALVO', inicio, fim);
  } catch (erro) {
    console.error('[BSC_RESUMO_SEMANAL] Falhou', inicio, fim,
      erro?.name || 'Erro');
  }
}

export async function lerResumoVendasBsc(request, env) {
  const url = new URL(request.url);
  const inicio = url.searchParams.get('inicio') || '';
  const fim = url.searchParams.get('fim') || '';

  const indisponivel = () => ({
    error: 'Resumo completo indisponível para este período.',
    status: 404
  });

  const partes = /^(\d{4})-(0[1-9]|1[0-2])-01$/.exec(inicio);
  if (!partes) return indisponivel();

  const ano = Number(partes[1]);
  const mes = Number(partes[2]);

  function dataIso(a, m, d) {
    return new Date(Date.UTC(a, m - 1, d)).toISOString().slice(0, 10);
  }

  function ultimoDia(a, m) {
    return new Date(Date.UTC(a, m, 0)).getUTCDate();
  }

  if (fim !== dataIso(ano, mes, ultimoDia(ano, mes)) ||
      fim >= hojeEmSaoPaulo()) {
    return indisponivel();
  }

  const inicioAnterior = dataIso(ano - 1, mes, 1);
  const fimAnterior = dataIso(ano - 1, mes, ultimoDia(ano - 1, mes));
  const inicioAcumuladoAnterior = dataIso(ano - 1, 1, 1);
  const inicioAcumuladoAtual = dataIso(ano, 1, 1);

  const { results } = await env.DB.prepare(`
    SELECT inicio, fim, dados, atualizado_em
    FROM bsc_resumo_vendas_blocos
    WHERE inicio BETWEEN ? AND ? OR inicio BETWEEN ? AND ?
  `).bind(
    inicioAcumuladoAnterior, fimAnterior,
    inicioAcumuladoAtual, fim
  ).all();

  const porBloco = new Map(results.map(r => [r.inicio + ':' + r.fim, r]));

  function somar(a, mesInicial) {
    const porProduto = new Map();
    let temVendas = false;
    let maisAntigo = null;

    for (let m = mesInicial; m <= mes; m++) {
      const ultimo = ultimoDia(a, m);

      for (let d = 1; d <= ultimo; d += 7) {
        const chave = dataIso(a, m, d) + ':' +
          dataIso(a, m, Math.min(d + 6, ultimo));
        const bloco = porBloco.get(chave);

        if (!bloco || !Number.isFinite(Date.parse(bloco.atualizado_em))) return null;

        maisAntigo = !maisAntigo || bloco.atualizado_em < maisAntigo
          ? bloco.atualizado_em : maisAntigo;

        const resumo = JSON.parse(bloco.dados);
        if (!Array.isArray(resumo?.produtos)) return null;

        if (resumo.total === null) {
          if (resumo.produtos.length) return null;
          continue;
        }

        if (!Number.isFinite(resumo.total)) return null;
        temVendas = true;

        for (const p of resumo.produtos) {
          if (!p.codigo || !Number.isFinite(p.caixas)) return null;

          const codigo = String(p.codigo);
          const saldo = porProduto.get(codigo) || { nome: '', caixas: 0 };
          saldo.caixas += p.caixas;
          if (p.nome) saldo.nome = p.nome;
          porProduto.set(codigo, saldo);
        }
      }
    }

    return { porProduto, temVendas, maisAntigo };
  }

  const anterior = somar(ano - 1, mes);
  const atual = somar(ano, mes);
  if (!anterior || !atual) return indisponivel();

  const acumAnterior = mes === 1 ? anterior : somar(ano - 1, 1);
  const acumAtual = mes === 1 ? atual : somar(ano, 1);
  const grupos = [anterior, atual, acumAnterior, acumAtual];

  const codigos = new Set(
    grupos.filter(Boolean).flatMap(g => [...g.porProduto.keys()])
  );

  const quantidade = (g, codigo) =>
    g?.temVendas ? (g.porProduto.get(codigo)?.caixas ?? 0) : null;

  const variacao = (a, b) => a > 0 && b !== null ? (b - a) / a : null;

  const produtos = [...codigos].map(codigo => {
    const a = quantidade(anterior, codigo);
    const b = quantidade(atual, codigo);
    const aa = quantidade(acumAnterior, codigo);
    const ab = quantidade(acumAtual, codigo);

    return {
      codigoProduto: codigo,
      produto: atual.porProduto.get(codigo)?.nome ||
        anterior.porProduto.get(codigo)?.nome ||
        acumAtual?.porProduto.get(codigo)?.nome ||
        acumAnterior?.porProduto.get(codigo)?.nome || codigo,
      quantidadeAnterior: a,
      quantidadeAtual: b,
      acumuladoAnterior: aa,
      acumuladoAtual: ab,
      variacao: variacao(a, b),
      variacaoAcumulado: variacao(aa, ab)
    };
  }).sort((a, b) => a.produto.localeCompare(b.produto, 'pt-BR'));

  const total = (g, campo) => g?.temVendas
    ? produtos.reduce((soma, p) => soma + (p[campo] ?? 0), 0)
    : null;

  const totalAnterior = total(anterior, 'quantidadeAnterior');
  const totalAtual = total(atual, 'quantidadeAtual');
  const totalAcumuladoAnterior = total(acumAnterior, 'acumuladoAnterior');
  const totalAcumuladoAtual = total(acumAtual, 'acumuladoAtual');

  return {
    inicio, fim, inicioAnterior, fimAnterior,
    inicioAcumuladoAnterior, inicioAcumuladoAtual,
    produtos, totalAnterior, totalAtual,
    totalAcumuladoAnterior, totalAcumuladoAtual,
    variacaoTotal: variacao(totalAnterior, totalAtual),
    variacaoTotalAcumulado: variacao(totalAcumuladoAnterior, totalAcumuladoAtual),
    resumoAtualizadoEm: [anterior.maisAntigo, atual.maisAntigo].sort()[0],
    acumuladoCompleto: Boolean(acumAnterior && acumAtual)
  };
}
