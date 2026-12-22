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
  const primeiroDia = (Number(hoje.slice(0, 4)) - 1) + '-01-01';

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

export async function testarSemanaResumoBsc(env) {
  const id = 'semana-2026-11-23';
  const inicio = '2026-11-23';
  const fim = '2026-11-29';

  const registro = await env.DB.prepare(`
    INSERT INTO bsc_resumo_vendas_piloto (id, estado, iniciado_em)
    VALUES (?, 'EM ANDAMENTO', ?)
    ON CONFLICT(id) DO NOTHING
  `).bind(id, new Date().toISOString()).run();

  if (!registro.meta.changes) return false;

  try {
    const consulta = new Request(
      'https://portal.acasadocroissant.com.br/api/bsc/volume-produto' +
      '?modo=bloco&atualizar=1&inicio=' + inicio + '&fim=' + fim
    );

    const resultado = await listarBscVolumeProduto(consulta, env);

    if (!resultado || resultado.error || !Array.isArray(resultado.produtos)) {
      throw new Error(resultado?.error || 'Resposta inválida ao consultar a semana.');
    }

    const resumo = {
      total: resultado.totalAtual,
      produtos: resultado.produtos.map(p => ({
        codigo: p.codigoProduto,
        nome: p.produto,
        caixas: p.quantidadeAtual
      }))
    };

    const concluidoEm = new Date().toISOString();

    await env.DB.batch([
      env.DB.prepare(`
        INSERT INTO bsc_resumo_vendas_blocos (inicio, fim, dados, atualizado_em)
        VALUES (?, ?, ?, ?)
        ON CONFLICT(inicio, fim) DO UPDATE SET
          dados = excluded.dados,
          atualizado_em = excluded.atualizado_em
      `).bind(inicio, fim, JSON.stringify(resumo), concluidoEm),

      env.DB.prepare(`
        UPDATE bsc_resumo_vendas_piloto
        SET estado = 'SALVO', finalizado_em = ?
        WHERE id = ?
      `).bind(concluidoEm, id)
    ]);

    console.log('[BSC_RESUMO_SEMANA] SALVO', inicio, fim);
  } catch (erro) {
    const mensagem = String(erro?.message || 'Falha na consulta semanal.');
    await env.DB.prepare(`
      UPDATE bsc_resumo_vendas_piloto
      SET estado = 'FALHOU', finalizado_em = ?, mensagem = ?
      WHERE id = ?
    `).bind(new Date().toISOString(), mensagem, id).run();

    console.warn('[BSC_RESUMO_SEMANA] FALHOU', mensagem);
  }

  return true;
}
