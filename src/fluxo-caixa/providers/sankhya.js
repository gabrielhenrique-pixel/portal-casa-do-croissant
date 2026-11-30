import {
  obterTokenSankhya,
  executarConsultaSankhya
} from '../../dre-service.js';

export async function listarContasSankhya(env) {
  if (
    !env.SANKHYA_CLIENT_ID ||
    !env.SANKHYA_CLIENT_SECRET ||
    !env.SANKHYA_X_TOKEN
  ) {
    throw Object.assign(
      new Error('A integração com o Sankhya não está configurada.'),
      { status: 503 }
    );
  }

  const token = await obterTokenSankhya(env);

  const sql = [
    'SELECT',
    '  CTA.CODCTABCOINT,',
    '  CTA.DESCRICAO,',
    '  COUNT(*) OVER () AS TOTAL_REGISTROS',
    'FROM TSICTA CTA',
    'ORDER BY CTA.CODCTABCOINT'
  ].join(String.fromCharCode(10));

  const linhas = await executarConsultaSankhya(token, sql);

  if (!Array.isArray(linhas)) {
    throw new Error('Resposta inválida na consulta de contas.');
  }

  const total = linhas.length ? Number(linhas[0][2]) : 0;

  if (
    !Number.isSafeInteger(total) ||
    total !== linhas.length ||
    linhas.some(function(linha) {
      return Number(linha[2]) !== total;
    })
  ) {
    throw new Error('A consulta de contas retornou dados incompletos.');
  }

  const ids = new Set();

  return linhas.map(function(linha) {
    const id = String(linha[0] ?? '').trim();
    const descricao = String(linha[1] ?? '').trim();

    if (!/^\d+$/.test(id) || ids.has(id)) {
      throw new Error('Identificação de conta inválida ou duplicada.');
    }

    ids.add(id);

    return {
      id: id,
      descricao: descricao || 'Conta ' + id
    };
  });
}

export async function consultarSaldoInicialSankhya(env, filtros) {
  if (
    !filtros ||
    !/^\d{4}-\d{2}-\d{2}$/.test(filtros.inicio) ||
    !Array.isArray(filtros.contas) ||
    filtros.contas.length === 0 ||
    filtros.contas.some(function (id) {
      return (
        typeof id !== 'string' ||
        !/^[1-9]\d*$/.test(id) ||
        !Number.isSafeInteger(Number(id))
      );
    }) ||
    typeof filtros.apenasSaldoInicialConciliado !== 'boolean'
  ) {
    throw new Error('Filtros inválidos para consultar o saldo inicial.');
  }

  if (
    !env.SANKHYA_CLIENT_ID ||
    !env.SANKHYA_CLIENT_SECRET ||
    !env.SANKHYA_X_TOKEN
  ) {
    throw new Error('Integração com o Sankhya não configurada.');
  }

  const contas = Array.from(new Set(filtros.contas));
  const token = await obterTokenSankhya(env);

  const sql = [
    'SELECT',
    '  CTA.CODCTABCOINT,',
    '  CTA.DESCRICAO,',
    '  ROUND(',
    '    NVL(CTA.SALDOREAL, 0)',
    '    + NVL(SUM(MBC.VLRLANC * MBC.RECDESP), 0),',
    '    2',
    '  ) AS SALDO_INICIAL,',
    "  TO_CHAR(CTA.DTIMPLANT, 'YYYY-MM-DD') AS DATA_IMPLANTACAO",
    'FROM TSICTA CTA',
    'LEFT JOIN TGFMBC MBC',
    '  ON MBC.CODCTABCOINT = CTA.CODCTABCOINT',
    '  AND MBC.DTLANC >= CTA.DTIMPLANT',
    "  AND MBC.DTLANC < DATE '" + filtros.inicio + "'",
    filtros.apenasSaldoInicialConciliado
      ? "  AND MBC.CONCILIADO = 'S'"
      : '',
    'WHERE CTA.CODCTABCOINT IN (' + contas.join(',') + ')',
    'GROUP BY',
    '  CTA.CODCTABCOINT,',
    '  CTA.DESCRICAO,',
    '  CTA.SALDOREAL,',
    '  CTA.DTIMPLANT',
    'ORDER BY CTA.CODCTABCOINT'
  ].join(String.fromCharCode(10));

  const linhas = await executarConsultaSankhya(token, sql);

  if (!Array.isArray(linhas) || linhas.length !== contas.length) {
    throw new Error('A consulta de saldos retornou dados incompletos.');
  }

  const idsRecebidos = new Set();

  return linhas.map(function (linha) {
    const id = String(linha[0] ?? '').trim();
    const descricao = String(linha[1] ?? '').trim();
    const valor = linha[2];
    const dataImplantacao = String(linha[3] ?? '').trim();

    if (!contas.includes(id) || idsRecebidos.has(id)) {
      throw new Error('Conta inválida ou duplicada na consulta de saldos.');
    }

    idsRecebidos.add(id);

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(dataImplantacao) ||
      dataImplantacao > filtros.inicio
    ) {
      throw new Error(
        'A conta ' + id +
        ' não possui implantação válida para o início do período.'
      );
    }

    if (
      valor === null ||
      valor === undefined ||
      String(valor).trim() === '' ||
      !Number.isFinite(Number(valor))
    ) {
      throw new Error('Saldo inicial inválido para a conta ' + id + '.');
    }

    const saldoInicialCentavos = Math.round(Number(valor) * 100);

    if (!Number.isSafeInteger(saldoInicialCentavos)) {
      throw new Error('Saldo fora do limite permitido para a conta ' + id + '.');
    }

    return {
      id,
      descricao: descricao || 'Conta ' + id,
      dataImplantacao,
      saldoInicialCentavos
    };
  });
}

export async function consultarMovimentosDiariosSankhya(env, filtros, emAberto = false) {
  if (
    !filtros ||
    !/^\d{4}-\d{2}-\d{2}$/.test(filtros.inicio) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(filtros.fim) ||
    filtros.inicio > filtros.fim ||
    !Array.isArray(filtros.contas) ||
    filtros.contas.length === 0 ||
    filtros.contas.some(function (id) {
      return (
        typeof id !== 'string' ||
        !/^[1-9]\d*$/.test(id) ||
        !Number.isSafeInteger(Number(id))
      );
    })
  ) {
    throw new Error('Filtros inválidos para consultar movimentos.');
  }

  if (
    !env.SANKHYA_CLIENT_ID ||
    !env.SANKHYA_CLIENT_SECRET ||
    !env.SANKHYA_X_TOKEN
  ) {
    throw new Error('Integração com o Sankhya não configurada.');
  }

  const contas = Array.from(new Set(filtros.contas));
  const token = await obterTokenSankhya(env);

  const sql = [
    'SELECT',
    '  MBC.CODCTABCOINT,',
    "  TO_CHAR(TRUNC(MBC.DTLANC), 'YYYY-MM-DD') AS DATA,",
    '  COUNT(*) AS QUANTIDADE_MOVIMENTOS,',
    '  ROUND(SUM(',
    '    CASE WHEN MBC.RECDESP = 1',
    '      THEN NVL(MBC.VLRLANC, 0)',
    '      ELSE 0 END',
    '  ) * 100, 0) AS ENTRADAS_CENTAVOS,',
    '  ROUND(SUM(',
    '    CASE WHEN MBC.RECDESP = -1',
    '      THEN NVL(MBC.VLRLANC, 0)',
    '      ELSE 0 END',
    '  ) * 100, 0) AS SAIDAS_CENTAVOS,',
    '  COUNT(*) OVER () AS TOTAL_REGISTROS',
    'FROM TGFMBC MBC',
    'WHERE MBC.CODCTABCOINT IN (' + contas.join(',') + ')',
    "  AND MBC.DTLANC >= DATE '" + filtros.inicio + "'",
    "  AND MBC.DTLANC < DATE '" + filtros.fim + "' + 1",
    '  AND MBC.RECDESP IN (-1, 1)',
    'GROUP BY',
    '  MBC.CODCTABCOINT,',
    '  TRUNC(MBC.DTLANC)',
    'ORDER BY',
    '  TRUNC(MBC.DTLANC),',
    '  MBC.CODCTABCOINT'
  ].join(String.fromCharCode(10));

    const condicaoProvisao = filtros.incluirProvisoes === true
    ? "F.PROVISAO IN ('N', 'S')"
    : "F.PROVISAO = 'N'";

    function sqlDataPrevistaFluxo() {
    const base = 'TRUNC(F.DTVENC) + NVL(T.CARENCIA, 0)';
    const diaSemana = `((${base}) - TRUNC((${base}), 'IW'))`;

    return `
      CASE
        WHEN F.RECDESP = 1 THEN
          (${base}) + CASE ${diaSemana}
            WHEN 5 THEN 2
            WHEN 6 THEN 1
            ELSE 0
          END
        ELSE TRUNC(F.DTVENC)
      END
    `;
  }

    const sqlEmAberto = `
    SELECT
      X.CONTA,
      TO_CHAR(X.DIA, 'YYYY-MM-DD') AS DATA,
      COUNT(*) AS QUANTIDADE,
      ROUND(SUM(CASE WHEN X.TIPO = 1  THEN X.LIQUIDO ELSE 0 END) * 100)
        AS ENTRADAS_CENTAVOS,
      ROUND(SUM(CASE WHEN X.TIPO = -1 THEN X.LIQUIDO ELSE 0 END) * 100)
        AS SAIDAS_CENTAVOS,
      COUNT(*) OVER () AS TOTAL_REGISTROS
    FROM (
      SELECT
        F.CODCTABCOINT AS CONTA,
        TRUNC(F.DTVENC) AS DIA,
        F.RECDESP AS TIPO,
        NVL(F.VLRDESDOB, 0) - NVL(F.VLRDESC, 0)
          + CASE WHEN F.TIPJURO = '1' THEN NVL(F.VLRJURO, 0) ELSE 0 END
          + CASE WHEN F.TIPMULTA = '1' THEN NVL(F.VLRMULTA, 0) ELSE 0 END
          AS LIQUIDO
      FROM TGFFIN F
      WHERE F.CODEMP = 1
        AND F.CODCTABCOINT IN (${contas.join(',')})
        AND F.RECDESP IN (1, -1)
        AND ${condicaoProvisao}
        AND F.DHBAIXA IS NULL
        AND F.DTVENC >= DATE '${filtros.inicio}'
        AND F.DTVENC < DATE '${filtros.fim}' + 1
    ) X
    GROUP BY X.CONTA, X.DIA
    ORDER BY X.DIA, X.CONTA
  `;

  if (emAberto === 'previsao') {
    const sqlPrevisao = `
      SELECT
        X.CONTA,
        TO_CHAR(X.VENCIMENTO, 'YYYY-MM-DD') AS VENCIMENTO,
        TO_CHAR(X.PREVISAO, 'YYYY-MM-DD') AS PREVISAO,
        COUNT(*) AS TITULOS,
        ROUND(SUM(CASE WHEN X.TIPO = 1
                       THEN X.LIQUIDO ELSE 0 END) * 100) AS RECEBER,
        ROUND(SUM(CASE WHEN X.TIPO = -1
                       THEN X.LIQUIDO ELSE 0 END) * 100) AS PAGAR,
        COUNT(*) OVER () AS TOTAL_LINHAS
      FROM (
        SELECT
          F.CODCTABCOINT AS CONTA,
          TRUNC(F.DTVENC) AS VENCIMENTO,
          ${sqlDataPrevistaFluxo()} AS PREVISAO,
          F.RECDESP AS TIPO,
          NVL(F.VLRDESDOB, 0) - NVL(F.VLRDESC, 0)
            + CASE WHEN F.TIPJURO = '1'
                   THEN NVL(F.VLRJURO, 0) ELSE 0 END
            + CASE WHEN F.TIPMULTA = '1'
                   THEN NVL(F.VLRMULTA, 0) ELSE 0 END AS LIQUIDO
        FROM TGFFIN F
        LEFT JOIN TGFTIT T ON T.CODTIPTIT = F.CODTIPTIT
        WHERE F.CODEMP = 1
          AND F.CODCTABCOINT IN (${contas.join(',')})
          AND F.RECDESP IN (1, -1)
          AND ${condicaoProvisao}
          AND F.DHBAIXA IS NULL
          AND F.DTVENC >= DATE '${filtros.inicio}'
          AND F.DTVENC < DATE '${filtros.fim}' + 1
      ) X
      GROUP BY X.CONTA, X.VENCIMENTO, X.PREVISAO
      ORDER BY X.CONTA, X.VENCIMENTO, X.PREVISAO
    `;

    const registros = await executarConsultaSankhya(token, sqlPrevisao);

    if (!Array.isArray(registros)) {
      throw new Error('Resposta inválida na previsão de caixa.');
    }

    const chaves = new Set();

    return registros.map(function (r) {
      const contaId = String(r[0] ?? '').trim();
      const vencimento = String(r[1] ?? '').trim();
      const dataPrevista = String(r[2] ?? '').trim();
      const titulos = lerInteiro(r[3]);
      const receberCentavos = lerInteiro(r[4]);
      const pagarCentavos = lerInteiro(r[5]);
      const totalLinhas = lerInteiro(r[6]);
      const chave = [contaId, vencimento, dataPrevista].join(':');

      if (
        totalLinhas !== registros.length ||
        !contas.includes(contaId) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(vencimento) ||
        !/^\d{4}-\d{2}-\d{2}$/.test(dataPrevista) ||
        vencimento < filtros.inicio ||
        vencimento > filtros.fim ||
        titulos <= 0 ||
        chaves.has(chave)
      ) {
        throw new Error('Registro incompleto ou duplicado na previsão.');
      }

      chaves.add(chave);
      return { contaId, vencimento, dataPrevista, titulos,
               receberCentavos, pagarCentavos };
    });
  }

  const linhas = await executarConsultaSankhya(
    token,
    emAberto ? sqlEmAberto : sql
  );

  if (!Array.isArray(linhas)) {
    throw new Error('Resposta inválida na consulta de movimentos.');
  }

  const total = linhas.length ? Number(linhas[0][5]) : 0;

  if (
    !Number.isSafeInteger(total) ||
    total !== linhas.length ||
    linhas.some(function (linha) {
      return Number(linha[5]) !== total;
    })
  ) {
    throw new Error('A consulta de movimentos retornou dados incompletos.');
  }

  function lerInteiro(valor) {
    if (
      valor === null ||
      valor === undefined ||
      String(valor).trim() === '' ||
      !Number.isSafeInteger(Number(valor))
    ) {
      throw new Error('Valor inválido na consulta de movimentos.');
    }

    return Number(valor);
  }

  const chavesRecebidas = new Set();

  return linhas.map(function (linha) {
    const contaId = String(linha[0] ?? '').trim();
    const data = String(linha[1] ?? '').trim();
    const quantidadeMovimentos = lerInteiro(linha[2]);
    const entradasCentavos = lerInteiro(linha[3]);
    const saidasCentavos = lerInteiro(linha[4]);
    const diferencaCentavos = entradasCentavos - saidasCentavos;
    const chave = contaId + ':' + data;

    if (
      !contas.includes(contaId) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(data) ||
      data < filtros.inicio ||
      data > filtros.fim ||
      quantidadeMovimentos <= 0 ||
      !Number.isSafeInteger(diferencaCentavos) ||
      chavesRecebidas.has(chave)
    ) {
      throw new Error('Registro diário inválido ou duplicado.');
    }

    chavesRecebidas.add(chave);

    return {
      contaId,
      data,
      quantidadeMovimentos,
      entradasCentavos,
      saidasCentavos,
      diferencaCentavos
    };
  });
}

export async function consultarBaixadosDiariosSankhya(env, filtros) {
  if (
    !filtros ||
    !/^\d{4}-\d{2}-\d{2}$/.test(filtros.inicio) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(filtros.fim) ||
    filtros.inicio > filtros.fim ||
    !Array.isArray(filtros.contas) ||
    filtros.contas.length === 0 ||
    filtros.contas.some(id =>
      typeof id !== 'string' ||
      !/^[1-9]\d*$/.test(id) ||
      !Number.isSafeInteger(Number(id))
    )
  ) {
    throw new Error('Filtros inválidos para consultar títulos baixados.');
  }

  const contas = [...new Set(filtros.contas)];
  const token = await obterTokenSankhya(env);

  const sql = `
    SELECT
      M.CODCTABCOINT AS CONTA,
      TO_CHAR(TRUNC(F.DHBAIXA), 'YYYY-MM-DD') AS DATA_BAIXA,
      COUNT(*) AS TITULOS,
      ROUND(SUM(CASE WHEN F.RECDESP = 1
                     THEN NVL(F.VLRBAIXA, 0) ELSE 0 END) * 100) AS RECEBIDO,
      ROUND(SUM(CASE WHEN F.RECDESP = -1
                     THEN NVL(F.VLRBAIXA, 0) ELSE 0 END) * 100) AS PAGO,
      COUNT(*) OVER () AS TOTAL_GRUPOS
    FROM TGFFIN F
    INNER JOIN TGFMBC M ON M.NUBCO = F.NUBCO
    WHERE F.CODEMP = 1
      AND M.CODCTABCOINT IN (${contas.join(',')})
      AND F.PROVISAO = 'N'
      AND F.RECDESP IN (1, -1)
      AND F.DHBAIXA >= DATE '${filtros.inicio}'
      AND F.DHBAIXA < DATE '${filtros.fim}' + 1
    GROUP BY M.CODCTABCOINT, TRUNC(F.DHBAIXA)
    ORDER BY TRUNC(F.DHBAIXA), M.CODCTABCOINT
  `;

  const linhas = await executarConsultaSankhya(token, sql);

  if (!Array.isArray(linhas)) {
    throw new Error('Resposta inválida na consulta de títulos baixados.');
  }

  function inteiro(valor) {
    if (valor == null || String(valor).trim() === '') {
      throw new Error('Campo vazio na consulta de títulos baixados.');
    }
    const n = Number(valor);
    if (!Number.isSafeInteger(n)) {
      throw new Error('Valor inválido na consulta de títulos baixados.');
    }
    return n;
  }

  const chaves = new Set();

  return linhas.map(function (linha) {
    const contaId = String(linha[0] ?? '').trim();
    const data = String(linha[1] ?? '').trim();
    const titulos = inteiro(linha[2]);
    const recebidoCentavos = inteiro(linha[3]);
    const pagoCentavos = inteiro(linha[4]);
    const liquidoCentavos = recebidoCentavos - pagoCentavos;
    const chave = contaId + ':' + data;

    if (
      inteiro(linha[5]) !== linhas.length ||
      !contas.includes(contaId) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(data) ||
      data < filtros.inicio || data > filtros.fim ||
      titulos <= 0 ||
      !Number.isSafeInteger(liquidoCentavos) ||
      chaves.has(chave)
    ) {
      throw new Error('Resultado incompleto ou duplicado nas baixas.');
    }

    chaves.add(chave);
    return { contaId, data, titulos, recebidoCentavos, pagoCentavos, liquidoCentavos };
  });
}
