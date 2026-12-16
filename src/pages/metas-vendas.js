export function metasVendasPage({ podeEditar = false } = {}) {
  return new Response(String.raw`<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Metas de vendas | Casa do Croissant</title>

  <style>
    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      background: #eaf1f6;
      color: #163a5a;
      font-family: Arial, sans-serif;
    }

    main {
      max-width: 1500px;
      margin: auto;
      padding: 12px 16px 36px;
    }

    .cabecalho {
      display: flex;
      align-items: center;
      gap: 18px;
      padding: 20px 26px;
      background: #fff;
      border-radius: 20px;
      box-shadow: 0 8px 22px #17305212;
      margin-bottom: 16px;
    }

    .navegacao-topo {
      display: flex;
      gap: 8px;
    }

    .nav-icone {
      display: grid;
      place-items: center;
      width: 48px;
      height: 48px;
      border-radius: 50%;
      background: #fff;
      box-shadow: 0 5px 16px #17305216;
      color: #163a5a;
      text-decoration: none;
      font-size: 24px;
    }

    h1 {
      margin: 0;
      font-size: 28px;
    }

    .subtitulo {
      margin: 8px 0 0;
      color: #607a91;
      font-size: 13px;
    }

    .painel {
      margin-bottom: 18px;
      border-radius: 14px;
      background: #fff;
      overflow: hidden;
      box-shadow: 0 6px 18px #17305212;
    }

    h2 {
      margin: 0;
      padding: 15px 20px;
      background: #163a5a;
      color: #fff;
      font-size: 16px;
    }

    .faixa {
      display: flex;
      align-items: flex-end;
      gap: 20px;
      flex-wrap: wrap;
      padding: 20px;
    }

    label {
      display: grid;
      gap: 7px;
      font-size: 12px;
      font-weight: bold;
    }

    input,
    select {
      min-height: 40px;
      padding: 9px 11px;
      border: 1px solid #bdcfe0;
      border-radius: 7px;
      font: inherit;
      background: #fff;
      color: #163a5a;
    }

    input[type=number] {
      width: 190px;
      text-align: right;
    }

    select {
      width: 330px;
      max-width: 100%;
    }

    .ajuda {
      margin: 0;
      color: #607a91;
      font-size: 13px;
      line-height: 1.5;
      flex: 1;
      min-width: 230px;
    }

    button {
      padding: 11px 16px;
      border: 0;
      border-radius: 8px;
      font: inherit;
      font-size: 13px;
      font-weight: bold;
      background: #163a5a;
      color: #fff;
      cursor: pointer;
    }

    button:hover {
      filter: brightness(1.12);
    }

    button:disabled {
      opacity: .5;
      cursor: not-allowed;
    }

    input:disabled {
      background: #f3f6f9;
    }

    .verde {
      background: #168454;
    }

    .tabela-area {
      overflow: auto;
    }

    table {
      width: 100%;
      border-collapse: collapse;
    }

    th,
    td {
      padding: 10px 16px;
      border-bottom: 1px solid #e0eaf1;
      font-size: 13px;
      text-align: left;
    }

    th {
      background: #1f4e78;
      color: #fff;
      font-size: 12px;
      text-transform: uppercase;
    }

    tbody tr:nth-child(even) {
      background: #f8fbfd;
    }

    th:last-child,
    td:last-child {
      text-align: right;
    }

    td input[type=number] {
      width: 145px;
      min-height: 34px;
      padding: 6px 10px;
    }

    tfoot td {
      background: #163a5a;
      color: #fff;
      font-weight: bold;
    }

    .rodape {
      padding: 16px 20px;
      display: flex;
      align-items: center;
      gap: 16px;
      justify-content: space-between;
    }

    .rodape span {
      font-size: 13px;
      color: #607a91;
    }

    #estado {
      min-height: 20px;
      margin: 12px 4px;
      font-size: 13px;
    }

    #estado.erro {
      color: #b42318;
    }

    #estado.sucesso {
      color: #087f45;
    }

    .aviso {
      padding: 0 20px 16px;
      margin: 0;
      font-size: 12px;
      color: #607a91;
    }

    @media (max-width: 650px) {
      main {
        padding: 8px;
      }

      .cabecalho {
        padding: 16px;
        gap: 12px;
      }

      h1 {
        font-size: 20px;
      }

      .nav-icone {
        width: 38px;
        height: 38px;
      }

      .faixa {
        align-items: stretch;
        gap: 14px;
      }

      .faixa label,
      select {
        width: 100%;
      }

      th,
      td {
        padding: 9px;
      }

      td input[type=number] {
        width: 100px;
      }
    }

      .barra-metas {
      display: flex;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 12px;
      padding: 14px;
      border-radius: 14px;
      background: #fff;
      box-shadow: 0 3px 10px #1231;
    }

    .barra-metas .acao-meta {
      display: grid;
      place-items: center;
      flex: 0 0 42px;
      width: 42px;
      height: 42px;
      padding: 0;
      border: 0;
      border-radius: 7px;
      color: #fff;
      font: 700 26px/1 Arial, sans-serif;
      opacity: 1;
    }

    .barra-metas .acao-meta-nova { background: #168447; }
    .barra-metas .acao-meta-editar { background: #1769aa; }
    .barra-metas .acao-meta-excluir { background: #c0392b; }

    #buscaMetas {
      flex: 1 1 220px;
      min-width: 0;
      min-height: 38px;
      padding: 8px 11px;
      border: 1px solid #b9cce0;
      border-radius: 7px;
      font: inherit;
    }

    .selecao-meta { width: 42px; text-align: center; }
    .selecao-meta input {
      width: 13px;
      height: 13px;
      min-height: 0;
      padding: 0;
      margin: 0;
      vertical-align: middle;
    }

    table[aria-label="Metas financeiras"] {
      table-layout: fixed;
    }

    table[aria-label="Metas financeiras"] th,
    table[aria-label="Metas financeiras"] td {
      padding: 10px 9px;
      vertical-align: middle;
      border-bottom-color: #dce5ed;
    }

    table[aria-label="Metas financeiras"] thead tr { height: 42px; }
    table[aria-label="Metas financeiras"] tbody tr { height: 40px; }

    table[aria-label="Metas financeiras"] th:nth-child(2) { width: 100px; }
    table[aria-label="Metas financeiras"] th:last-child { width: 190px; }

    table[aria-label="Metas financeiras"] td {
      overflow-wrap: anywhere;
    }

    @media (max-width: 650px) {
      table[aria-label="Metas financeiras"] th:nth-child(2) { width: 65px; }
      table[aria-label="Metas financeiras"] th:last-child { width: 125px; }
    }
    
  </style>
</head>

<body data-pode-editar="${podeEditar ? 'true' : 'false'}">
<main>
  <header class="cabecalho">
    <nav class="navegacao-topo" aria-label="Navegação">
      <a
        id="voltar"
        class="nav-icone"
        href="/dashboard-vendas"
        aria-label="Voltar ao monitoramento"
      >←</a>

      <a
        class="nav-icone"
        href="/"
        aria-label="Página inicial"
      >⌂</a>
    </nav>

    <div>
      <h1>METAS DE VENDAS</h1>
    </div>
  </header>

   <p id="estado" class="erro" role="alert" hidden></p>

  <div class="barra-metas">
    <button class="acao-meta acao-meta-nova" type="button"
            title="Adicionar meta" aria-label="Adicionar meta" disabled>+</button>

    <button class="acao-meta acao-meta-editar" type="button"
            title="Editar metas selecionadas" aria-label="Editar metas selecionadas" disabled>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2" stroke-linecap="round"
           stroke-linejoin="round" aria-hidden="true">
        <path d="M12 20h9"></path>
        <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z"></path>
      </svg>
    </button>

    <button class="acao-meta acao-meta-excluir" type="button"
            title="Excluir metas selecionadas" aria-label="Excluir metas selecionadas" disabled>
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none"
           stroke="currentColor" stroke-width="2" stroke-linecap="round"
           stroke-linejoin="round" aria-hidden="true">
        <path d="M3 6h18M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
        <path d="M5 6l1 14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-14M10 10v7M14 10v7"></path>
      </svg>
    </button>

    <input id="buscaMetas" type="search"
           placeholder="Pesquisar código, empresa ou vendedor"
           aria-label="Pesquisar metas">
  </div>

  <section class="painel" style="margin-top:16px">
    <div class="tabela-area">
      <table aria-label="Metas financeiras">
        <thead>
          <tr>
            <th scope="col" class="selecao-meta">
              <input id="selecionarTodasMetas" type="checkbox"
                     aria-label="Selecionar todas as metas visíveis" disabled>
            </th>
            <th scope="col">Código</th>
            <th scope="col">Empresa / Vendedor</th>
            <th scope="col">Meta financeira (R$)</th>
          </tr>
        </thead>
        <tbody id="linhasMetas"></tbody>
      </table>
    </div>
  </section>
</main>

<script>
(function () {
  const origem = new URLSearchParams(location.search);
  const retorno = new URLSearchParams();

  ['inicio', 'fim', 'vendedor'].forEach(function (campo) {
    if (origem.has(campo)) retorno.set(campo, origem.get(campo));
  });

  document.getElementById('voltar').href =
    '/dashboard-vendas' + (retorno.size ? '?' + retorno.toString() : '');

  const linhas = document.getElementById('linhasMetas');
  const estado = document.getElementById('estado');
  const moeda = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });

  const buscaMetas = document.getElementById('buscaMetas');
  const selecionarTodas = document.getElementById('selecionarTodasMetas');

  function normalizarBusca(texto) {
    return String(texto).normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  }

  function caixasVisiveis() {
    return Array.from(linhas.querySelectorAll('tr:not([hidden]) input[type="checkbox"]'));
  }

  function atualizarSelecaoMetas() {
    const visiveis = caixasVisiveis();
    const marcadas = visiveis.filter(caixa => caixa.checked).length;

    selecionarTodas.disabled = visiveis.length === 0;
    selecionarTodas.checked = visiveis.length > 0 && marcadas === visiveis.length;
    selecionarTodas.indeterminate = marcadas > 0 && marcadas < visiveis.length;
  }

  function filtrarMetas() {
    const termo = normalizarBusca(buscaMetas.value);

    for (const linha of linhas.rows) {
      linha.hidden = !linha.dataset.busca.includes(termo);
    }

    atualizarSelecaoMetas();
  }

  buscaMetas.addEventListener('input', filtrarMetas);
  linhas.addEventListener('change', atualizarSelecaoMetas);

  selecionarTodas.addEventListener('change', function () {
    caixasVisiveis().forEach(caixa => { caixa.checked = selecionarTodas.checked; });
    atualizarSelecaoMetas();
  });

  function adicionarLinha(codigo, nome, meta) {
    const linha = linhas.insertRow();
    linha.dataset.busca = normalizarBusca(codigo + ' ' + nome);

    const celula = linha.insertCell();
    celula.className = 'selecao-meta';

    const caixa = document.createElement('input');
    caixa.type = 'checkbox';
    caixa.setAttribute('aria-label', 'Selecionar meta de ' + nome);
    celula.appendChild(caixa);

    linha.insertCell().textContent = codigo;
    linha.insertCell().textContent = nome;
    linha.insertCell().textContent = moeda.format(meta);
  }

  async function carregar() {
    try {
      const resposta = await fetch('/api/vendas/metas-painel', {
        cache: 'no-store'
      });
      const dados = await resposta.json();

      if (!resposta.ok) {
        throw new Error(dados.error || 'Não foi possível carregar as metas.');
      }

      adicionarLinha('—', 'Meta total da empresa', dados.metaEmpresa);

      dados.vendedores.forEach(function (vendedor) {
        adicionarLinha(vendedor.codigoVendedor, vendedor.vendedor, vendedor.meta);
      });

      filtrarMetas();
    } catch (erro) {
      estado.textContent = erro.message;
      estado.hidden = false;
    }
  }

  carregar();
})();
</script>
</body>
</html>`, {
    headers: {
      'content-type': 'text/html; charset=UTF-8',
      'x-content-type-options': 'nosniff',
      'cache-control': 'no-store'
    }
  });
}
