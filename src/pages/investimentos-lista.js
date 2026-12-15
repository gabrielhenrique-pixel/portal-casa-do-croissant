export function investimentosListaPage() {
  return new Response(String.raw`<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Investimentos | Casa do Croissant</title>

  <style>
   :root{
  --navy:#102e49;
  --blue:#1f4e78;
  --bg:#edf4fa;
  --text:#142b3d;
  --line:#cfdce8;
  --green:#0a6237;
  --red:#b42318;
}

*{box-sizing:border-box}

body{
  margin:0;
  min-height:100vh;
  font-family:Arial,sans-serif;
  color:var(--text);
  background:var(--bg);
}

main{
  max-width:1540px;
  margin:auto;
  padding:4px 0 18px;
}

.topo{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:18px;
  padding:18px 30px;
  border-radius:0 0 16px 16px;
  background:#fff;
  box-shadow:0 5px 18px #1231;
}

.titulo{
  display:flex;
  align-items:center;
  gap:10px;
}

.voltar,
.inicio{
  display:grid;
  place-items:center;
  width:48px;
  height:48px;
  border-radius:50%;
  background:#fff;
  color:var(--navy);
  box-shadow:0 4px 12px #1232;
  text-decoration:none;
  font-size:23px;
}

h1{
  margin:0 0 0 8px;
  font-size:29px;
  color:var(--navy);
  text-transform:uppercase;
}

.novo{
  display:inline-block;
  padding:12px 16px;
  border-radius:7px;
  background:var(--navy);
  color:#fff;
  font-size:14px;
  font-weight:700;
  text-decoration:none;
  white-space:nowrap;
}

.novo:hover{background:var(--blue)}

.excluir{
  padding:8px 11px;
  border:0;
  border-radius:6px;
  background:var(--red);
  color:#fff;
  cursor:pointer;
  font:inherit;
  font-size:12px;
  font-weight:700;
}

.excluir:hover{background:#8f1c13}
.excluir:disabled{opacity:.65;cursor:wait}

.mensagem{
  display:none;
  margin:12px 8px;
  padding:12px 14px;
  border-radius:7px;
  background:#fdecec;
  color:var(--red);
  font-size:14px;
}

.mensagem.visivel{display:block}

.tabela-area{
  margin:12px 8px;
  overflow-x:auto;
  border:1px solid var(--line);
  border-radius:12px;
  background:#fff;
  box-shadow:0 3px 11px #1231;
}

table{
  width:100%;
  min-width:1100px;
  border-collapse:collapse;
}

th,
td{
  padding:11px 10px;
  border-bottom:1px solid #dce5ed;
  text-align:left;
  font-size:13px;
}

th{
  background:var(--blue);
  color:#fff;
  font-size:12px;
  white-space:nowrap;
}

tbody tr:nth-child(even){background:#f8fbfe}
tbody tr:hover{background:#e8f3fb}

td.valor{
  color:var(--navy);
  font-weight:700;
  white-space:nowrap;
}

.tipo-previsto{color:#936c00;font-weight:700}
.tipo-real{color:var(--green);font-weight:700}

.vazio{
  display:none;
  padding:34px;
  color:#64748b;
  text-align:center;
}

.vazio.visivel{display:block}

th .cab{
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:5px;
}

.filtro{
  width:22px;
  height:22px;
  border:0;
  border-radius:4px;
  background:#ffffff22;
  color:#fff;
  cursor:pointer;
  font-weight:700;
}

.menu-filtro{
  position:fixed;
  z-index:20;
  width:292px;
  max-height:410px;
  padding:12px;
  border:1px solid #9eb3c7;
  border-radius:8px;
  background:#fff;
  color:var(--text);
  box-shadow:0 12px 26px #1235;
}

.menu-filtro input[type=search]{
  width:100%;
  margin:8px 0;
  padding:8px;
  border:1px solid #b9cce0;
  border-radius:5px;
}

.opcoes-filtro{
  max-height:235px;
  overflow:auto;
  border:1px solid #d6e1ea;
}

.opcoes-filtro label{
  display:flex;
  align-items:center;
  gap:7px;
  padding:6px 8px;
  font-size:12px;
}

.opcoes-filtro label[hidden]{
  display:none!important;
}

.opcoes-filtro label:hover{
  background:#edf5fc;
}

.acoes-filtro{
  display:flex;
  justify-content:flex-end;
  gap:7px;
  margin-top:10px;
}

.limpar-filtro,
.aplicar-filtro{
  min-height:32px;
  border-radius:5px;
  padding:6px 9px;
  font-weight:700;
  cursor:pointer;
}

.limpar-filtro{
  border:1px solid #aebfd0;
  background:#fff;
  color:var(--navy);
}

.aplicar-filtro{
  border:0;
  background:var(--navy);
  color:#fff;
}

@media(max-width:700px){
  main{padding-top:0}

  .topo{
    padding:14px;
    align-items:flex-start;
    flex-wrap:wrap;
  }

  h1{font-size:21px}

  .novo{
    width:100%;
    text-align:center;
  }

  .tabela-area,
  .mensagem{
    margin-left:6px;
    margin-right:6px;
  }
}

[hidden]{display:none!important}
.acoes-investimentos{
  display:flex;gap:10px;margin:12px 8px;padding:14px;
  border-radius:14px;background:#fff;box-shadow:0 3px 10px #1231
}
.acao-investimento{
  display:grid;place-items:center;width:42px;height:42px;padding:0;
  border:0;border-radius:7px;color:#fff;text-decoration:none;
  font:700 26px/1 Arial,sans-serif;cursor:pointer
}
.acao-investimento:disabled{cursor:not-allowed}
.acao-nova{background:#168447}
.acao-editar{background:#1769aa}
.acao-excluir{background:#c0392b}
@media(hover:hover) and (prefers-reduced-motion:no-preference){
  .acao-investimento{transition:transform 150ms ease,box-shadow 150ms ease}
  .acao-investimento:hover:not(:disabled){
    transform:translateY(-2px);box-shadow:0 4px 8px #102e4933
  }
  .acao-investimento:active:not(:disabled){transform:scale(.95)}
}
#edicaoInvestimentos{
  margin:18px 8px;overflow:hidden;border:1px solid #d5dfe8;
  border-radius:12px;background:#fff
}
.edicao-resumo,.edicao-rodape{
  display:flex;align-items:center;gap:12px;padding:16px 20px
}
.edicao-resumo{justify-content:space-between;border-bottom:1px solid #d5dfe8}
.edicao-resumo span{color:#647789;font-size:12px}
.edicao-guias{
  display:flex;padding:12px 18px 0;
  border-bottom:1px solid #d5dfe8;background:#fafbfc
}
.edicao-guias span{
  padding:12px 20px;border:1px solid #d5dfe8;border-bottom:0;
  border-radius:6px 6px 0 0;box-shadow:inset 0 3px #168447;
  background:#fff;font-size:13px;font-weight:700
}
.investimento-edicao{
  margin:0;padding:20px;border:0;border-bottom:1px solid #d5dfe8
}
.investimento-edicao h3{margin:0 0 14px;font-size:14px}
.investimento-campos{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}
.investimento-campos label{display:grid;gap:7px;color:#435a70;font-size:13px}
.investimento-campos input,.investimento-campos select{
  width:100%;min-width:0;height:40px;padding:8px 10px;border:1px solid #c6d4e4;
  border-radius:6px;background:#fff;color:var(--navy);font:inherit
}
.edicao-rodape{background:#fafbfc}
.edicao-rodape button{min-height:38px;padding:8px 16px;border-radius:7px;cursor:pointer}
.edicao-rodape button:disabled{opacity:.55;cursor:not-allowed}
#salvarInvestimentos{border:0;background:#168447;color:#fff;font-weight:700}
#cancelarInvestimentos{border:1px solid #c6d4e4;background:#fff;color:var(--navy)}
@media(max-width:900px){.investimento-campos{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:560px){.investimento-campos{grid-template-columns:1fr}}

    main { padding: 12px; }

    .topo {
      padding: 18px 22px;
      border-radius: 16px;
      align-items: center;
    }

    .titulo { gap: 12px; }
    .titulo h1 { margin: 0; font-size: 26px; }

    .titulo .voltar,
    .titulo .inicio {
      width: 45px;
      height: 45px;
      flex-shrink: 0;
      font-size: 22px;
    }

    .acoes-investimentos,
    .tabela-area,
    .mensagem { margin: 12px 0; }

    #edicaoInvestimentos { margin: 18px 0; }

    .acoes-investimentos {
      align-items: center;
      flex-wrap: wrap;
    }

    .acao-investimento { flex-shrink: 0; }

    #buscaInvestimentos {
      flex: 1 1 270px;
      min-width: 0;
      min-height: 38px;
      padding: 8px 11px;
      border: 1px solid #b9cce0;
      border-radius: 7px;
      font: inherit;
    }

    @media (max-width: 650px) {
      main { padding: 6px; }
      .topo { padding: 14px; }
      .titulo h1 { font-size: 20px; }
    }
  </style>
</head>

<body>
  <main>
   <div class="topo">
  <div class="titulo">
    <a
      class="voltar"
      href="/"
      onclick="if (window.history.length > 1) { window.history.back(); return false; }"
      aria-label="Voltar"
    >←</a>

    <a class="inicio" href="/" aria-label="Página inicial">⌂</a>

    <h1>Investimentos</h1>
  </div>

</div>

    <div id="mensagem" class="mensagem"></div>

    <div id="acoesInvestimentos" class="acoes-investimentos" role="group" aria-label="Ações de investimentos">
      <a id="novoInvestimento" href="/investimentos/novo"
         class="acao-investimento acao-nova" title="Novo investimento"
         aria-label="Novo investimento" hidden>+</a>

      <button id="editarInvestimentos" class="acao-investimento acao-editar"
              type="button" title="Editar selecionados"
              aria-label="Editar selecionados" disabled>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2" stroke-linecap="round"
             stroke-linejoin="round" aria-hidden="true">
          <path d="M12 20h9"></path>
          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z"></path>
        </svg>
      </button>

      <button id="excluirInvestimentos" class="acao-investimento acao-excluir"
              type="button" title="Excluir selecionados"
              aria-label="Excluir selecionados" disabled>
        <svg width="21" height="21" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2" stroke-linecap="round"
             stroke-linejoin="round" aria-hidden="true">
          <path d="M3 6h18M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
          <path d="M5 6l1 14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-14M10 10v7M14 10v7"></path>
        </svg>
      </button>

      <input id="buscaInvestimentos" type="search"
             placeholder="Pesquisar rede, tipo, responsável ou status"
             aria-label="Pesquisar investimentos">
    </div>

    <section id="edicaoInvestimentos" hidden aria-labelledby="tituloEdicaoInvestimentos">
      <header class="edicao-resumo">
        <strong id="tituloEdicaoInvestimentos">Editar investimentos</strong>
        <span>Editando cadastro</span>
      </header>
      <div class="edicao-guias"><span>Geral</span></div>
      <div id="camposInvestimentos"></div>
      <footer class="edicao-rodape">
        <button id="salvarInvestimentos" type="button">Salvar</button>
        <button id="cancelarInvestimentos" type="button">Cancelar</button>
      </footer>
    </section>

    <section id="listaInvestimentos" class="tabela-area">
      <table>
        <thead>
  <tr>
      <th>
      <input id="todosVisiveis" type="checkbox"
             aria-label="Selecionar todos os investimentos exibidos" disabled>
    </th>
    <th><span class="cab">Data inicial <button class="filtro" data-filtrar="data_inicio" type="button">▾</button></span></th>
    <th><span class="cab">Data final <button class="filtro" data-filtrar="data_fim" type="button">▾</button></span></th>
    <th><span class="cab">Rede <button class="filtro" data-filtrar="rede" type="button">▾</button></span></th>
    <th><span class="cab">Tipo <button class="filtro" data-filtrar="tipo" type="button">▾</button></span></th>
    <th><span class="cab">Tipo do valor <button class="filtro" data-filtrar="tipo_valor" type="button">▾</button></span></th>
    <th><span class="cab">Valor previsto <button class="filtro" data-filtrar="valor_previsto" type="button">▾</button></span></th>
    <th><span class="cab">Valor real <button class="filtro" data-filtrar="valor_real" type="button">▾</button></span></th>
    <th><span class="cab">Responsável <button class="filtro" data-filtrar="responsavel" type="button">▾</button></span></th>
    <th><span class="cab">Status <button class="filtro" data-filtrar="status" type="button">▾</button></span></th>
  </tr>
</thead>

        <tbody id="linhas"></tbody>
      </table>

      <div id="vazio" class="vazio">
        Nenhum investimento lançado.
      </div>
    </section>
  </main>

  <script>
    (function() {
      var moeda = new Intl.NumberFormat('pt-BR', {
        style:'currency',
        currency:'BRL'
      });

      var todosInvestimentos = [];
      var filtros = {};
      var filtroAberto = null;

      function esc(valor) {
        var area = document.createElement('div');
        area.textContent = String(valor || '');
        return area.innerHTML;
      }

      function dataBr(data) {
        var partes = String(data || '').split('-');

        if (partes.length !== 3) {
          return '—';
        }

        return partes[2] + '/' + partes[1] + '/' + partes[0];
      }

      function valorOuTraco(valor) {
        var numero = Number(valor);

        return Number.isFinite(numero) && numero > 0
          ? moeda.format(numero)
          : '—';
      }

      function mostrarErro(texto) {
        var mensagem = document.getElementById('mensagem');
        mensagem.textContent = texto;
        mensagem.classList.add('visivel');
      }

      function valorFiltro(item, campo) {
  if (campo === 'data_inicio') return dataBr(item.data_inicio);
  if (campo === 'data_fim') return dataBr(item.data_fim);
  if (campo === 'tipo_valor') {
    return String(item.tipo_valor || '').toUpperCase() === 'REAL'
      ? 'Real'
      : 'Previsão';
  }
  if (campo === 'valor_previsto') return valorOuTraco(item.valor_previsto);
  if (campo === 'valor_real') return valorOuTraco(item.valor_real);
  return String(item[campo] || '—');
}

function abrirFiltro(campo, botao) {
  if (filtroAberto) filtroAberto.remove();

  var valores = Array.from(new Set(
    todosInvestimentos.map(function(item) {
      return valorFiltro(item, campo);
    })
  )).sort();

  var atual = filtros[campo] || new Set(valores);
  var menu = document.createElement('section');

  menu.className = 'menu-filtro';
  menu.innerHTML =
    '<strong>Filtro: ' +esc(botao.parentElement.childNodes[0].textContent.trim()) +'</strong>' +
    '<input type="search" placeholder="Pesquisar">' +
  '<label><input class="marcar-todos" type="checkbox"> Selecionar tudo</label>' +
  '<div class="opcoes-filtro">' +
      valores.map(function(valor) {
        return '<label data-opcao><input type="checkbox" value="' +
          esc(encodeURIComponent(valor)) + '" ' +
          (atual.has(valor) ? 'checked' : '') + '> ' +
          esc(valor) + '</label>';
      }).join('') +
    '</div>' +
    '<div class="acoes-filtro">' +
      '<button class="limpar-filtro" type="button">Limpar</button>' +
      '<button class="aplicar-filtro" type="button">Aplicar</button>' +
    '</div>';

  document.body.appendChild(menu);

  var posicao = botao.getBoundingClientRect();
  menu.style.top = Math.min(posicao.bottom + 5, innerHeight - 420) + 'px';
  menu.style.left = Math.min(posicao.left, innerWidth - 305) + 'px';
  filtroAberto = menu;

  var busca = menu.querySelector('input[type=search]');

  busca.addEventListener('input', function() {
    var texto = busca.value.toLocaleLowerCase('pt-BR');

    menu.querySelectorAll('[data-opcao]').forEach(function(opcao) {
      opcao.hidden = !opcao.textContent
        .toLocaleLowerCase('pt-BR')
        .includes(texto);
    });
  });

  var marcarTodos = menu.querySelector('.marcar-todos');

marcarTodos.checked = valores.length > 0 &&
  valores.every(function(valor) {
    return atual.has(valor);
  });

marcarTodos.addEventListener('change', function(evento) {
  menu.querySelectorAll('[data-opcao]:not([hidden]) input')
    .forEach(function(input) {
      input.checked = evento.target.checked;
    });
});

  menu.querySelector('.limpar-filtro').onclick = function() {
    delete filtros[campo];
    menu.remove();
    filtroAberto = null;
    renderizar(todosInvestimentos);
  };

  menu.querySelector('.aplicar-filtro').onclick = function() {
    filtros[campo] = new Set(
      Array.from(menu.querySelectorAll('[data-opcao] input:checked'))
        .map(function(input) {
          return decodeURIComponent(input.value);
        })
    );

    menu.remove();
    filtroAberto = null;
    renderizar(todosInvestimentos);
  };
}

      var $ = function (id) { return document.getElementById(id); };
      var selecionados = new Set();
      var exibidos = [];
      var formularios = [];
      var permissoes = {};
      var editando = false;
      var ocupado = false;

      function limparErro() {
        $('mensagem').textContent = '';
        $('mensagem').classList.remove('visivel');
      }

      function controles() {
        var marcados = exibidos.filter(function (item) {
          return selecionados.has(String(item.id));
        }).length;

        $('novoInvestimento').hidden = !permissoes.criar;
        $('editarInvestimentos').disabled =
          ocupado || !permissoes.editar || !selecionados.size;
        $('excluirInvestimentos').disabled =
          ocupado || !permissoes.excluir || !selecionados.size;

        $('todosVisiveis').disabled =
          ocupado || !(permissoes.editar || permissoes.excluir) || !exibidos.length;
        $('todosVisiveis').checked = exibidos.length > 0 && marcados === exibidos.length;
        $('todosVisiveis').indeterminate = marcados > 0 && marcados < exibidos.length;

        $('linhas').querySelectorAll('input[type="checkbox"]').forEach(function (caixa) {
          caixa.disabled = ocupado || !(permissoes.editar || permissoes.excluir);
          caixa.checked = selecionados.has(caixa.value);
        });

        $('acoesInvestimentos').hidden = editando;
        $('listaInvestimentos').hidden = editando;
        $('edicaoInvestimentos').hidden = !editando;
        $('salvarInvestimentos').disabled = ocupado || !editando;
        $('cancelarInvestimentos').disabled = ocupado;

        formularios.forEach(function (registro) {
          registro.form.disabled = ocupado;
        });
      }

      function normalizarBuscaInvestimentos(valor) {
        return String(valor ?? '')
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLocaleLowerCase('pt-BR')
          .trim();
      }

      $('buscaInvestimentos').addEventListener('input', function () {
        renderizar(todosInvestimentos);
      });

      function renderizar(investimentos) {
        var busca = normalizarBuscaInvestimentos($('buscaInvestimentos').value);
        var colunasBusca = [
          'data_inicio', 'data_fim', 'rede', 'tipo', 'tipo_valor',
          'valor_previsto', 'valor_real', 'responsavel', 'status'
        ];

        exibidos = investimentos.filter(function (item) {
          var passaFiltros = Object.keys(filtros).every(function (campo) {
            return filtros[campo].has(valorFiltro(item, campo));
          });

          if (!passaFiltros || !busca) return passaFiltros;

          return colunasBusca.some(function (campo) {
            return normalizarBuscaInvestimentos(valorFiltro(item, campo)).includes(busca);
          });
        });

        var corpo = $('linhas');
        corpo.replaceChildren();
        $('vazio').classList.toggle('visivel', !exibidos.length);

        exibidos.forEach(function (item) {
          var linha = document.createElement('tr');
          var caixa = document.createElement('input');
          caixa.type = 'checkbox';
          caixa.value = String(item.id);
          caixa.setAttribute('aria-label', 'Selecionar ' + item.rede + ' — ' + item.tipo);
          linha.insertCell().appendChild(caixa);

          [
            'data_inicio', 'data_fim', 'rede', 'tipo', 'tipo_valor',
            'valor_previsto', 'valor_real', 'responsavel', 'status'
          ].forEach(function (campo) {
            var celula = linha.insertCell();
            celula.textContent = valorFiltro(item, campo);
            if (campo === 'valor_previsto' || campo === 'valor_real') celula.className = 'valor';
            if (campo === 'tipo_valor') {
              celula.className = celula.textContent === 'Real' ? 'tipo-real' : 'tipo-previsto';
            }
          });

          corpo.appendChild(linha);
        });

        controles();
      }

      async function requisicao(caminho, opcoes) {
        var resposta = await fetch(caminho, opcoes);
        var dados = await resposta.json().catch(function () { return {}; });

        if (!resposta.ok) {
          throw new Error(dados.error || 'Não foi possível concluir a operação.');
        }

        return dados;
      }

      async function carregar() {
        var dados = await requisicao('/api/investimentos', { cache: 'no-store' });
        todosInvestimentos = Array.isArray(dados.investimentos) ? dados.investimentos : [];
        permissoes = dados.permissoes || {};

        var idsAtuais = new Set(todosInvestimentos.map(function (item) { return String(item.id); }));
        selecionados.forEach(function (id) {
          if (!idsAtuais.has(id)) selecionados.delete(id);
        });

        renderizar(todosInvestimentos);
      }

      var campos = [
        ['data_inicio', 'Data inicial', 'date'],
        ['data_fim', 'Data final', 'date'],
        ['rede', 'Rede', 'text'],
        ['tipo', 'Tipo', ['BONIFICAÇÃO', 'DEGUSTAÇÃO', 'SELL OUT', 'ACORDO COMERCIAL', 'REBAIXA/ QUEBRA', 'ENDOMARKETING', 'OUTROS']],
        ['tipo_valor', 'Tipo do valor', [['PREVISAO', 'Previsão'], ['REAL', 'Real']]],
        ['valor_previsto', 'Valor previsto (R$)', 'number'],
        ['valor_real', 'Valor real (R$)', 'number'],
        ['responsavel', 'Responsável', 'text'],
        ['status', 'Status', ['OK', 'Parcial', 'PAGO', 'pendente', 'Em aberto']]
      ];

      function lerFormulario(registro) {
        var item = { id: registro.id };
        campos.forEach(function (campo) {
          item[campo[0]] = registro.form.querySelector('[name="' + campo[0] + '"]').value;
        });
        return item;
      }

      function fecharEdicao() {
        editando = false;
        formularios = [];
        $('camposInvestimentos').replaceChildren();
        controles();
      }

      $('linhas').addEventListener('change', function (evento) {
        var caixa = evento.target;
        if (!caixa.matches('input[type="checkbox"]') || caixa.disabled) return;
        if (caixa.checked) selecionados.add(caixa.value);
        else selecionados.delete(caixa.value);
        controles();
      });

      $('todosVisiveis').addEventListener('change', function () {
        if (this.disabled) return;
        var marcar = this.checked;
        exibidos.forEach(function (item) {
          var id = String(item.id);
          if (marcar) selecionados.add(id);
          else selecionados.delete(id);
        });
        controles();
      });

      $('editarInvestimentos').onclick = function () {
        if (this.disabled) return;
        limparErro();
        editando = true;

        formularios = todosInvestimentos.filter(function (item) {
          return selecionados.has(String(item.id));
        }).map(function (item) {
          var bloco = document.createElement('fieldset');
          bloco.className = 'investimento-edicao';

          var titulo = document.createElement('h3');
          titulo.textContent = item.rede + ' — ' + item.tipo + ' · ' + dataBr(item.data_inicio);
          bloco.appendChild(titulo);

          var grade = document.createElement('div');
          grade.className = 'investimento-campos';

          campos.forEach(function (campo) {
            var valor = String(item[campo[0]] ?? '');
            var rotulo = document.createElement('label');
            var entrada;

            if (Array.isArray(campo[2])) {
              entrada = document.createElement('select');
              campo[2].forEach(function (opcao) {
                var par = Array.isArray(opcao) ? opcao : [opcao, opcao];
                entrada.add(new Option(par[1], par[0]));
              });
              if (!Array.from(entrada.options).some(function (opcao) { return opcao.value === valor; })) {
                entrada.add(new Option(valor, valor));
              }
            } else {
              entrada = document.createElement('input');
              entrada.type = campo[2];
              if (entrada.type === 'number') {
                entrada.min = '0';
                entrada.step = '0.01';
              }
            }

            entrada.name = campo[0];
            entrada.value = valor;
            entrada.required = campo[2] !== 'number';
            rotulo.append(campo[1], entrada);
            grade.appendChild(rotulo);
          });

          bloco.appendChild(grade);
          $('camposInvestimentos').appendChild(bloco);

          var registro = { id: String(item.id), form: bloco };
          registro.original = JSON.stringify(lerFormulario(registro));
          return registro;
        });

        controles();
        $('camposInvestimentos').querySelector('input, select')?.focus();
      };

      $('cancelarInvestimentos').onclick = function () {
        if (ocupado) return;
        limparErro();
        fecharEdicao();
        $('editarInvestimentos').focus();
      };

      $('salvarInvestimentos').onclick = async function () {
        if (ocupado || !editando || !permissoes.editar) return;
        limparErro();

        for (var registro of formularios) {
          for (var entrada of registro.form.querySelectorAll('input, select')) {
            if (!entrada.reportValidity()) return;
          }
        }

        var itens = formularios.map(function (registro) {
          return { dados: lerFormulario(registro), original: registro.original };
        }).filter(function (registro) {
          return JSON.stringify(registro.dados) !== registro.original;
        }).map(function (registro) {
          return registro.dados;
        });

        if (!itens.length) {
          fecharEdicao();
          return;
        }

        ocupado = true;
        controles();

        try {
          await requisicao('/api/investimentos', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ itens: itens })
          });
          selecionados.clear();
          fecharEdicao();
          await carregar();
        } catch (erro) {
          mostrarErro(erro.message);
        } finally {
          ocupado = false;
          controles();
        }
      };

      $('excluirInvestimentos').onclick = async function () {
        if (this.disabled) return;
        var ids = Array.from(selecionados);

        if (!window.confirm('Excluir ' + ids.length + ' investimento(s) selecionado(s)? Esta ação não pode ser desfeita.')) return;

        limparErro();
        ocupado = true;
        controles();

        var excluidos = 0;
        try {
          for (var id of ids) {
            await requisicao('/api/investimentos/' + encodeURIComponent(id), { method: 'DELETE' });
            selecionados.delete(id);
            excluidos++;
          }
        } catch (erro) {
          mostrarErro(excluidos + ' de ' + ids.length + ' exclusões confirmadas. ' + erro.message);
        } finally {
          try {
            await carregar();
          } catch (erro) {
            mostrarErro('Não foi possível atualizar a lista: ' + erro.message);
          }
          ocupado = false;
          controles();
        }
      };

      document.addEventListener('click', function (evento) {
        var botaoFiltro = evento.target.closest('[data-filtrar]');

        if (botaoFiltro && !editando && !ocupado) {
          evento.stopPropagation();
          abrirFiltro(botaoFiltro.dataset.filtrar, botaoFiltro);
          return;
        }

        if (filtroAberto && !filtroAberto.contains(evento.target)) {
          filtroAberto.remove();
          filtroAberto = null;
        }
      });

      carregar().catch(function (erro) { mostrarErro(erro.message); });
    })();
  </script>
</body>
</html>`, {
    headers: {
      'content-type':'text/html; charset=UTF-8',
      'x-content-type-options':'nosniff',
      'referrer-policy':'same-origin'
    }
  });
}
