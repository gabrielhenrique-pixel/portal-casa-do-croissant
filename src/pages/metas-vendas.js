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

        .barra-metas[hidden],
    #listaMetas[hidden],
    #edicaoMetas[hidden] { display: none !important; }

    #edicaoMetas {
      margin-top: 18px;
      overflow: hidden;
      background: #fff;
      border: 1px solid #d5dfe8;
      border-radius: 12px;
    }

    .edicao-metas-cabecalho,
    .edicao-metas-rodape {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 16px 20px;
    }

    .edicao-metas-cabecalho {
      justify-content: space-between;
      border-bottom: 1px solid #d5dfe8;
    }

    .edicao-metas-cabecalho span {
      color: #647789;
      font-size: 12px;
    }

    .edicao-metas-guias {
      display: flex;
      padding: 12px 18px 0;
      border-bottom: 1px solid #d5dfe8;
      background: #fafbfc;
    }

    .edicao-metas-guias span {
      padding: 12px 20px;
      border: 1px solid #d5dfe8;
      border-bottom: 0;
      border-radius: 6px 6px 0 0;
      box-shadow: inset 0 3px #168447;
      background: #fff;
      font-size: 13px;
      font-weight: 700;
    }

    #camposEditarMetas {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
      padding: 24px 20px;
    }

    #camposEditarMetas label {
      display: grid;
      gap: 7px;
      font-size: 13px;
      font-weight: 400;
    }

    #camposEditarMetas input {
      width: 100%;
      min-width: 0;
      height: 40px;
    }

    .edicao-metas-rodape {
      border-top: 1px solid #d5dfe8;
      background: #fafbfc;
    }

    #salvarEdicaoMetas { background: #168447; color: #fff; }

    #cancelarEdicaoMetas {
      background: #fff;
      color: #102e49;
      border: 1px solid #c6d4e4;
    }

    @media (max-width: 900px) {
      #camposEditarMetas { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }

    @media (max-width: 560px) {
      #camposEditarMetas { grid-template-columns: 1fr; }
    }

        .edicao-metas-guias { gap: 4px; }

    .edicao-metas-guias button {
      padding: 12px 20px;
      border: 1px solid #d5dfe8;
      border-bottom: 0;
      border-radius: 6px 6px 0 0;
      background: #edf1f5;
      color: #435a70;
      font-size: 13px;
      font-weight: 400;
    }

    .edicao-metas-guias button[aria-pressed="true"] {
      background: #fff;
      color: #102e49;
      box-shadow: inset 0 3px #168447;
      font-weight: 700;
    }

    #abaMetaCaixas[hidden],
    #camposEditarMetas[hidden],
    #camposEditarCaixas[hidden] { display: none !important; }

    #camposEditarCaixas { padding: 20px; }
    #camposEditarCaixas section + section { margin-top: 20px; }
    #camposEditarCaixas h3 { margin: 0 0 10px; font-size: 14px; }
    #camposEditarCaixas table { min-width: 360px; }
    #camposEditarCaixas input { width: 110px; }
    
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

    <button id="editarMetas" class="acao-meta acao-meta-editar" type="button"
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

  <section id="edicaoMetas" hidden aria-labelledby="tituloEdicaoMetas">
    <header class="edicao-metas-cabecalho">
      <strong id="tituloEdicaoMetas">Editar metas financeiras</strong>
      <span>Editando cadastro</span>
    </header>

    <div class="edicao-metas-guias" aria-label="Seções da edição">
      <button id="abaMetaGeral" type="button" aria-pressed="true">Geral</button>
      <button id="abaMetaCaixas" type="button" aria-pressed="false" hidden>Caixas</button>
    </div>

    <form id="formEditarMetas" novalidate>
      <div id="camposEditarMetas"></div>
      <div id="camposEditarCaixas" hidden></div>

      <footer class="edicao-metas-rodape">
        <button id="salvarEdicaoMetas" type="submit">Salvar</button>
        <button id="cancelarEdicaoMetas" type="button">Cancelar</button>
      </footer>
    </form>
  </section>

  <section id="listaMetas" class="painel" style="margin-top:16px">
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

    const lapisMetas = document.getElementById('editarMetas');
  const painelEdicao = document.getElementById('edicaoMetas');
  const barraMetas = document.querySelector('.barra-metas');
  const listaMetas = document.getElementById('listaMetas');
  const camposEdicao = document.getElementById('camposEditarMetas');
  const painelCaixas = document.getElementById('camposEditarCaixas');
  const abaGeral = document.getElementById('abaMetaGeral');
  const abaCaixas = document.getElementById('abaMetaCaixas');
  const metasCaixasSalvas = new Map();
  let produtosParaMetas = [];
  let camposCaixasAbertos = [];

  function chaveMetaCaixas(vendedor, produto) {
    return vendedor + ':' + produto;
  }

  function abrirAbaMeta(mostrarCaixas) {
    camposEdicao.hidden = mostrarCaixas;
    painelCaixas.hidden = !mostrarCaixas;
    abaGeral.setAttribute('aria-pressed', String(!mostrarCaixas));
    abaCaixas.setAttribute('aria-pressed', String(mostrarCaixas));
  }

  abaGeral.addEventListener('click', () => abrirAbaMeta(false));
  abaCaixas.addEventListener('click', () => abrirAbaMeta(true));

  function montarCamposCaixas() {
    painelCaixas.replaceChildren();
    camposCaixasAbertos = [];

    const vendedores = camposAbertos.filter(campo => campo.codigo !== '—');
    abaCaixas.hidden = vendedores.length === 0;
    abrirAbaMeta(false);

    vendedores.forEach(function (vendedor) {
      const secao = document.createElement('section');
      const titulo = document.createElement('h3');
      titulo.textContent = vendedor.codigo + ' — ' + vendedor.nome;

      const area = document.createElement('div');
      area.className = 'tabela-area';
      const tabela = document.createElement('table');
      tabela.innerHTML =
        '<thead><tr><th>Código</th><th>Produto</th><th>Meta em caixas</th></tr></thead>';

      const corpo = tabela.createTBody();

      produtosParaMetas.forEach(function (produto) {
        const codigoProduto = String(produto.codigoProduto);
        const chave = chaveMetaCaixas(vendedor.codigo, codigoProduto);
        const original = metasCaixasSalvas.get(chave) ?? 0;
        const linha = corpo.insertRow();
        const input = document.createElement('input');

        linha.insertCell().textContent = codigoProduto;
        linha.insertCell().textContent = String(produto.produto || '')
          .replace(/&quot;/g, '"');
        linha.insertCell().appendChild(input);

        input.type = 'number';
        input.min = '0';
        input.max = '999999999.99';
        input.step = '0.01';
        input.required = true;
        input.value = String(original);
        input.setAttribute('aria-label', 'Meta em caixas de ' + produto.produto);

        camposCaixasAbertos.push({
          chave, codigoVendedor: vendedor.codigo, codigoProduto, original, input
        });
      });

      area.appendChild(tabela);
      secao.append(titulo, area);
      painelCaixas.appendChild(secao);
    });
  }
  const salvarEdicao = document.getElementById('salvarEdicaoMetas');
  const cancelarEdicao = document.getElementById('cancelarEdicaoMetas');
  let podeEditarMetas = false;
  let camposAbertos = [];
  let salvandoMetas = false;

  function selecionadas() {
    return Array.from(linhas.querySelectorAll('.selecao-meta input:checked'));
  }

  function fecharEdicaoMetas() {
    painelEdicao.hidden = true;
    barraMetas.hidden = false;
    listaMetas.hidden = false;
    camposEdicao.replaceChildren();
    camposAbertos = [];
    lapisMetas.focus();
  }

  lapisMetas.addEventListener('click', function () {
    if (!podeEditarMetas || !selecionadas().length) return;

    estado.hidden = true;
    camposEdicao.replaceChildren();

    camposAbertos = selecionadas().map(function (caixa) {
      const linha = caixa.closest('tr');
      const codigo = linha.cells[1].textContent;
      const nome = linha.cells[2].textContent;
      const rotulo = document.createElement('label');
      const input = document.createElement('input');

      input.type = 'number';
      input.min = '0';
      input.max = '999999999.99';
      input.step = '0.01';
      input.required = true;
      input.value = linha.dataset.meta;

      rotulo.append(nome + ' — Meta financeira (R$)', input);
      camposEdicao.appendChild(rotulo);

      return { linha, codigo, nome, input };
    });

    const primeiro = camposAbertos[0];
    document.getElementById('tituloEdicaoMetas').textContent =
      camposAbertos.length === 1
        ? (primeiro.codigo === '—' ? '' : primeiro.codigo + ' — ') + primeiro.nome
        : 'Editar metas selecionadas';

    montarCamposCaixas();
    barraMetas.hidden = true;
    listaMetas.hidden = true;
    painelEdicao.hidden = false;
    primeiro.input.focus();
  });

  cancelarEdicao.addEventListener('click', function () {
    if (salvandoMetas) return;
    estado.hidden = true;
    fecharEdicaoMetas();
  });

    document.getElementById('formEditarMetas').addEventListener('submit', async function (evento) {
    evento.preventDefault();
    if (salvandoMetas || !podeEditarMetas) return;

    for (const campos of [camposAbertos, camposCaixasAbertos]) {
      const invalido = campos.find(campo => !campo.input.checkValidity());
      if (invalido) {
        abrirAbaMeta(campos === camposCaixasAbertos);
        invalido.input.reportValidity();
        return;
      }
    }

    const alteradas = camposAbertos.filter(campo =>
      campo.input.valueAsNumber !== Number(campo.linha.dataset.meta)
    );
    const caixasAlteradas = camposCaixasAbertos.filter(campo =>
      campo.input.valueAsNumber !== campo.original
    );

    if (!alteradas.length && !caixasAlteradas.length) {
      fecharEdicaoMetas();
      return;
    }

    const financeiras = alteradas.map(campo => ({
      codigoVendedor: campo.codigo === '—' ? null : campo.codigo,
      meta: campo.input.valueAsNumber
    }));

    const caixas = caixasAlteradas.map(campo => ({
      codigoVendedor: campo.codigoVendedor,
      codigoProduto: campo.codigoProduto,
      metaCaixas: campo.input.valueAsNumber
    }));

    const camposEmEdicao = camposAbertos.concat(camposCaixasAbertos);
    salvandoMetas = true;
    salvarEdicao.disabled = true;
    cancelarEdicao.disabled = true;
    camposEmEdicao.forEach(campo => { campo.input.disabled = true; });
    estado.hidden = true;

    try {
      const resposta = await fetch('/api/vendas/metas-painel', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ edicaoMetas: { financeiras, caixas } })
      });

      const dados = await resposta.json();
      if (!resposta.ok) {
        throw new Error(dados.error || 'Não foi possível salvar as metas.');
      }

      alteradas.forEach(function (campo, indice) {
        const meta = financeiras[indice].meta;
        campo.linha.dataset.meta = String(meta);
        campo.linha.cells[3].textContent = moeda.format(meta);
      });

      caixasAlteradas.forEach(function (campo, indice) {
        metasCaixasSalvas.set(campo.chave, caixas[indice].metaCaixas);
      });

      fecharEdicaoMetas();
    } catch (erro) {
      estado.textContent = erro.message;
      estado.hidden = false;
    } finally {
      salvandoMetas = false;
      salvarEdicao.disabled = false;
      cancelarEdicao.disabled = false;
      camposEmEdicao.forEach(campo => { campo.input.disabled = false; });
    }
  });

  function atualizarSelecaoMetas() {
    const visiveis = caixasVisiveis();
    const marcadas = visiveis.filter(caixa => caixa.checked).length;

    selecionarTodas.disabled = visiveis.length === 0;
    selecionarTodas.checked = visiveis.length > 0 && marcadas === visiveis.length;
    selecionarTodas.indeterminate = marcadas > 0 && marcadas < visiveis.length;
    lapisMetas.disabled = !podeEditarMetas || selecionadas().length === 0;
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
    linha.dataset.meta = String(meta);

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

      produtosParaMetas = Array.isArray(dados.produtos) ? dados.produtos : [];
      metasCaixasSalvas.clear();

      (dados.metasCaixas || []).forEach(function (item) {
        metasCaixasSalvas.set(
          chaveMetaCaixas(item.codigoVendedor, item.codigoProduto),
          Number(item.metaCaixas)
        );
      });

      podeEditarMetas = dados.podeEditar === true;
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
