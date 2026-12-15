export function usuariosPage() {
  return new Response(`<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">

    <title>Usuários cadastrados | Casa do Croissant</title>

    <style>
  :root {
    --navy:#102e49;
    --blue:#1f4e78;
    --green:#168447;
    --bg:#f5f7f6;
    --ink:#142b3d;
    --border:#d5e0e8;
    --muted:#63716e;
    --error:#b8322a;
  }

  * { box-sizing:border-box; }

  body {
    margin:0;
    min-height:100vh;
    background:var(--bg);
    color:var(--ink);
    font-family:Arial,sans-serif;
  }

  main {
    max-width:1440px;
    margin:auto;
    padding:8px 8px 38px;
  }

  .topo {
    display:flex;
    align-items:center;
    gap:16px;
    padding:18px 34px;
    border-radius:18px;
    background:rgba(255,255,255,.92);
    box-shadow:0 8px 22px #1730521c;
  }

  .navegacao-topo {
    display:flex;
    flex-shrink:0;
    gap:8px;
  }

  .nav-icone {
    display:grid;
    width:48px;
    height:48px;
    place-items:center;
    border-radius:50%;
    background:#fff;
    color:var(--navy);
    font-size:25px;
    font-weight:700;
    text-decoration:none;
    box-shadow:0 5px 15px #1730521c;
    transition:transform .15s,background .15s;
  }

  .nav-icone:hover {
    background:#edf3f9;
    transform:translateY(-2px);
  }

  .marca h1 {
    margin:0;
    color:var(--navy);
    font-size:30px;
  }

  .subtitulo {
    margin:5px 0 0;
    color:var(--muted);
    font-size:16px;
  }

  .acoes {
    display:flex;
    align-items:center;
    gap:10px;
    margin-top:16px;
    padding:14px 22px;
    border-radius:15px;
    background:rgba(255,255,255,.84);
    box-shadow:0 6px 18px #17305214;
  }

  .novo {
    display:grid;
    width:42px;
    height:42px;
    place-items:center;
    flex:0 0 42px;
    border-radius:8px;
    background:var(--green);
    color:#fff;
    font-size:29px;
    font-weight:400;
    text-decoration:none;
  }

  .novo:hover { background:#0f6c38; }

  .busca {
    width:380px;
    max-width:calc(100vw - 130px);
    height:42px;
    padding:0 12px;
    border:1px solid #c6d4e4;
    border-radius:8px;
    outline:none;
    background:#fff;
    color:var(--ink);
    font:inherit;
  }

  .busca:focus {
    border-color:var(--blue);
    box-shadow:0 0 0 3px #1f4e7820;
  }

  .mensagem {
    display:none;
    margin:14px 0 0;
    padding:12px 14px;
    border-radius:8px;
    background:#edf8f1;
    color:#17643f;
    font-size:14px;
  }

  .mensagem.erro {
    background:#fde5e2;
    color:var(--error);
  }

  .mensagem.visivel { display:block; }

  .tabela-area {
    margin-top:14px;
    overflow-x:auto;
    border:1px solid var(--border);
    border-radius:16px;
    background:#fff;
    box-shadow:0 6px 18px #17305214;
  }

  table {
    width:100%;
    min-width:850px;
    border-collapse:collapse;
  }

  th,
  td {
    padding:13px 12px;
    border-bottom:1px solid #e2e9ee;
    text-align:left;
    font-size:13px;
  }

  th {
    background:var(--navy);
    color:#fff;
    font-size:11px;
    text-transform:uppercase;
  }

  tbody tr:hover { background:#f5f9fc; }

  tr:last-child td { border-bottom:0; }

  .vazio {
    padding:34px;
    color:var(--muted);
    text-align:center;
  }

  .oculto { display:none; }

  .acoes-linha {
    display:flex;
    gap:8px;
  }

  .botao {
    padding:8px 12px;
    border:0;
    border-radius:7px;
    color:#fff;
    font-size:13px;
    font-weight:700;
    cursor:pointer;
  }

  .editar { background:var(--blue); }
  .excluir { background:#c1362d; }

  .modal-fundo {
    position:fixed;
    inset:0;
    z-index:10;
    display:none;
    align-items:center;
    justify-content:center;
    padding:20px;
    background:rgba(16,46,73,.5);
  }

  .modal-fundo.visivel { display:flex; }

  .modal {
    width:min(100%,560px);
    padding:24px;
    border-radius:14px;
    background:#fff;
    box-shadow:0 12px 35px #102e4940;
  }

  .modal-cabecalho {
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:16px;
    margin-bottom:20px;
  }

  .modal h2 {
    margin:0;
    color:var(--navy);
    font-size:21px;
  }

  .fechar {
    border:0;
    background:transparent;
    color:var(--muted);
    font-size:27px;
    cursor:pointer;
  }

  label {
    display:block;
    margin:14px 0 7px;
    color:#17375f;
    font-size:12px;
    font-weight:700;
    text-transform:uppercase;
  }

  input,
  select {
    width:100%;
    height:42px;
    padding:0 12px;
    border:1px solid #c6d4e4;
    border-radius:8px;
    outline:none;
    background:#fff;
    color:var(--ink);
    font:inherit;
  }

  input:focus,
  select:focus {
    border-color:var(--blue);
    box-shadow:0 0 0 3px #1f4e7820;
  }

  .rodape-modal {
    display:flex;
    justify-content:flex-end;
    gap:10px;
    margin-top:22px;
  }

  .cancelar,
  .salvar {
    padding:10px 16px;
    border-radius:7px;
    font-weight:700;
    cursor:pointer;
  }

  .cancelar {
    border:1px solid #c6d4e4;
    background:#fff;
    color:#405149;
  }

  .salvar {
    border:0;
    background:var(--navy);
    color:#fff;
  }

  .salvar:hover { background:var(--blue); }

  @media (max-width:700px) {
    main { padding:4px 6px 28px; }

    .topo {
      gap:12px;
      padding:16px;
    }

    .nav-icone {
      width:42px;
      height:42px;
      font-size:22px;
    }

    .marca h1 { font-size:23px; }
    .subtitulo { font-size:14px; }

    .acoes { padding:12px; }

    .rodape-modal {
      flex-direction:column-reverse;
    }

    .rodape-modal button { width:100%; }
  }

  [hidden] { display:none !important; }

  .acoes { flex-wrap:wrap; }
  .busca { flex:1 1 270px; min-width:0; max-width:100%; }

  .acao-usuario {
    display:grid; place-items:center; flex:0 0 42px;
    width:42px; height:42px; padding:0; border:0;
    border-radius:7px; color:#fff; cursor:pointer;
  }
  .acao-editar { background:#1769aa; }
  .acao-excluir { background:#c0392b; }
  .acao-usuario:disabled { cursor:not-allowed; }

  @media (hover:hover) and (prefers-reduced-motion:no-preference) {
    .acao-usuario { transition:transform 150ms ease,box-shadow 150ms ease; }
    .acao-usuario:hover:not(:disabled) {
      transform:translateY(-2px); box-shadow:0 4px 8px #102e4933;
    }
    .acao-usuario:active:not(:disabled) { transform:scale(.95); }
  }

  input.selecao-usuario { width:13px; height:13px; margin:0; padding:0; }
  .tabela-area th:first-child,
  .tabela-area td:first-child { width:42px; text-align:center; }

  #modal {
    margin-top:18px; overflow:hidden; background:#fff;
    border:1px solid #d5dfe8; border-radius:12px;
  }
  #modal .edicao-resumo,
  #modal .edicao-rodape {
    display:flex; align-items:center; gap:12px; padding:16px 20px;
  }
  #modal .edicao-resumo {
    justify-content:space-between; border-bottom:1px solid #d5dfe8;
  }
  #modal .edicao-resumo span { color:#647789; font-size:12px; }
  #modal .edicao-guias {
    display:flex; padding:12px 18px 0;
    border-bottom:1px solid #d5dfe8; background:#fafbfc;
  }
  #modal .edicao-guias span {
    padding:12px 20px; border:1px solid #d5dfe8; border-bottom:0;
    border-radius:6px 6px 0 0; box-shadow:inset 0 3px #168447;
    background:#fff; font-size:13px; font-weight:700;
  }
  #modal .edicao-campos {
    display:grid; grid-template-columns:repeat(3,minmax(0,1fr));
    gap:20px; padding:24px 20px;
  }
  #modal .edicao-campos label {
    display:grid; gap:7px; margin:0; color:#435a70;
    font-size:13px; font-weight:400; text-transform:none;
  }
  #modal .edicao-campos input,
  #modal .edicao-campos select { min-width:0; height:40px; }
  #modal .edicao-rodape { border-top:1px solid #d5dfe8; background:#fafbfc; }
  #modal .salvar { background:#168447; }
  #modal .salvar:disabled { opacity:.55; cursor:not-allowed; }

  @media (max-width:900px) {
    #modal .edicao-campos { grid-template-columns:repeat(2,minmax(0,1fr)); }
  }
  @media (max-width:560px) {
    #modal .edicao-campos { grid-template-columns:1fr; }
  }
  
</style>
  </head>

  <body>
    <main>
      <header class="topo">
  <div class="navegacao-topo">
    <a
      class="nav-icone"
      href="/"
      onclick="if (window.history.length > 1) { window.history.back(); return false; }"
      aria-label="Voltar"
    >←</a>

    <a class="nav-icone" href="/" aria-label="Página inicial">⌂</a>
  </div>

  <div class="marca">
    <h1>Usuários cadastrados</h1>
    <p class="subtitulo">
      Edite perfil, nome de usuário ou e-mail. Senhas não são exibidas.
    </p>
  </div>
</header>

      <div class="acoes">
        <a
          class="novo"
          href="/registro-usuario"
          title="Cadastrar usuário"
          aria-label="Cadastrar usuário"
        >+</a>

        <button id="editarSelecionado" class="acao-usuario acao-editar" type="button"
                title="Editar usuário selecionado" aria-label="Editar usuário selecionado" disabled>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round"
               stroke-linejoin="round" aria-hidden="true">
            <path d="M12 20h9"></path>
            <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L9 17l-4 1 1-4Z"></path>
          </svg>
        </button>

        <button id="excluirSelecionado" class="acao-usuario acao-excluir" type="button"
                title="Excluir usuário selecionado" aria-label="Excluir usuário selecionado" disabled>
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2" stroke-linecap="round"
               stroke-linejoin="round" aria-hidden="true">
            <path d="M3 6h18M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
            <path d="M5 6l1 14a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1l1-14M10 10v7M14 10v7"></path>
          </svg>
        </button>

        <input
          id="busca"
          class="busca"
          type="search"
          placeholder="Pesquisar nome, usuário, e-mail ou perfil"
        >
      </div>

      <div
        id="mensagem"
        class="mensagem"
        role="status"
      ></div>

      <section class="tabela-area">
        <table>
          <thead>
            <tr>
              <th scope="col" aria-label="Selecionar usuário"></th>
              <th>Nome</th>
              <th>Usuário</th>
              <th>E-mail</th>
              <th>Perfil</th>
              <th>Criado em</th>
            </tr>
          </thead>

          <tbody id="linhas"></tbody>
        </table>

        <div
          id="vazio"
          class="vazio oculto"
        >Nenhum usuário cadastrado.</div>
      </section>
          <section id="modal" hidden aria-labelledby="tituloEdicaoUsuario">
        <header class="edicao-resumo">
          <strong id="tituloEdicaoUsuario">Editar usuário</strong>
          <span>Editando cadastro</span>
        </header>

        <div class="edicao-guias"><span>Geral</span></div>

        <form id="formEdicao">
          <input id="idUsuario" type="hidden">

          <div class="edicao-campos">
            <label>
              Nome
              <input id="nomeEdit" maxlength="120" autocomplete="name" required>
            </label>

            <label>
              Usuário
              <input id="usuarioEdit" minlength="3" required>
            </label>

            <label>
              E-mail
              <input id="emailEdit" type="email" required>
            </label>

            <label>
              Perfil de acesso
              <select id="perfilEdit">
                <option>Colaborador</option>
                <option>Vendedor</option>
                <option>Gestor</option>
                <option>Administrador</option>
              </select>
            </label>

            <label id="campoCodigoVendedor" hidden>
              Código do vendedor (Omie)
              <input id="codigoVendedorEdit" type="text" inputmode="numeric" pattern="[0-9]+">
            </label>
          </div>

          <footer class="edicao-rodape">
            <button id="salvar" class="salvar" type="submit">Salvar</button>
            <button id="cancelar" class="cancelar" type="button">Cancelar</button>
          </footer>
        </form>
      </section>
    </main>

    <script>
      const linhas = document.getElementById('linhas');
      const vazio = document.getElementById('vazio');
      const busca = document.getElementById('busca');
      const mensagem = document.getElementById('mensagem');
      const modal = document.getElementById('modal');
      const barraUsuarios = document.querySelector('.acoes');
      const tabelaUsuarios = document.querySelector('.tabela-area');
      const editarSelecionado = document.getElementById('editarSelecionado');
      const excluirSelecionado = document.getElementById('excluirSelecionado');
      let usuarioSelecionado = '';
      let excluindo = false;

      let usuarios = [];
            let podeEditarCodigoVendedor = false;
      const codigoEdit = document.getElementById('codigoVendedorEdit');

      function seguro(valor) {
        const item = document.createElement('span');

        item.textContent = valor || '';

        return item.innerHTML;
      }

      function mostrar(texto, erro) {
        mensagem.textContent = texto;

        mensagem.className = erro
          ? 'mensagem erro visivel'
          : 'mensagem visivel';
      }

      async function api(url, opcoes) {
        const resposta = await fetch(url, {
          credentials:'same-origin',

          headers: {
            'content-type':'application/json',
            ...((opcoes && opcoes.headers) || {})
          },

          ...(opcoes || {})
        });

        const dados = await resposta.json().catch(() => ({}));

        if (!resposta.ok) {
          throw new Error(
            dados.error || 'Não foi possível concluir esta ação.'
          );
        }

        return dados;
      }

      function data(valor) {
        return valor
          ? new Date(valor).toLocaleString('pt-BR')
          : '-';
      }

      function montarTabela() {
        const termo = busca.value.trim().toLocaleLowerCase('pt-BR');

        const filtrados = usuarios.filter((usuario) =>
          [
            usuario.nome,
            usuario.username,
            usuario.email,
            usuario.role
          ].some((valor) =>
            String(valor || '')
              .toLocaleLowerCase('pt-BR')
              .includes(termo)
          )
        );

        if (!filtrados.some((usuario) => String(usuario.id) === usuarioSelecionado)) {
          usuarioSelecionado = '';
        }

        linhas.replaceChildren();

        filtrados.forEach((usuario) => {
          const linha = linhas.insertRow();
          const caixa = document.createElement('input');
          caixa.type = 'checkbox';
          caixa.className = 'selecao-usuario';
          caixa.value = String(usuario.id);
          caixa.checked = caixa.value === usuarioSelecionado;
          caixa.disabled = excluindo;
          caixa.setAttribute('aria-label', 'Selecionar ' + usuario.username);
          linha.insertCell().appendChild(caixa);

          [
            usuario.nome || '—',
            usuario.username,
            usuario.email,
            usuario.role,
            data(usuario.created_at)
          ].forEach((valor) => {
            linha.insertCell().textContent = valor ?? '';
          });
        });

        atualizarAcoesUsuarios();
        vazio.classList.toggle(
          'oculto',
          filtrados.length !== 0
        );
      }

      async function carregar() {
        try {
          const dados = await api('/api/users');

          usuarios = dados.users || [];
                    podeEditarCodigoVendedor = dados.podeEditarCodigoVendedor === true;

          montarTabela();
        } catch (erro) {
          mostrar(erro.message, true);
        }
      }

      function abrirEdicao(id) {
        const usuario = usuarios.find((item) => String(item.id) === id);

        if (!usuario) {
          return;
        }

        document.getElementById('idUsuario').value = usuario.id;
        document.getElementById('nomeEdit').value = usuario.nome || '';
        document.getElementById('usuarioEdit').value = usuario.username;
        document.getElementById('emailEdit').value = usuario.email;
        document.getElementById('perfilEdit').value = usuario.role;
        document.getElementById('campoCodigoVendedor').hidden = !podeEditarCodigoVendedor;
        codigoEdit.value = usuario.codigoVendedor || '';
        codigoEdit.defaultValue = codigoEdit.value;

        mensagem.textContent = '';
        mensagem.className = 'mensagem';
        document.getElementById('tituloEdicaoUsuario').textContent =
          usuario.nome || usuario.username;

        barraUsuarios.hidden = true;
        tabelaUsuarios.hidden = true;
        modal.hidden = false;
        document.getElementById('nomeEdit').focus();
      }

      function fecharModal() {
        modal.hidden = true;
        barraUsuarios.hidden = false;
        tabelaUsuarios.hidden = false;
        editarSelecionado.focus();
      }

      function atualizarAcoesUsuarios() {
        editarSelecionado.disabled = excluindo || !usuarioSelecionado;
        excluirSelecionado.disabled = excluindo || !usuarioSelecionado;
      }

      busca.addEventListener('input', montarTabela);

      document.getElementById('cancelar').addEventListener('click', () => {
        if (document.getElementById('salvar').disabled) return;
        mensagem.textContent = '';
        mensagem.className = 'mensagem';
        fecharModal();
      });

      linhas.addEventListener('change', (evento) => {
        const caixa = evento.target;
        if (!caixa.matches('.selecao-usuario') || excluindo) return;

        usuarioSelecionado = caixa.checked ? caixa.value : '';

        linhas.querySelectorAll('.selecao-usuario').forEach((outra) => {
          if (outra !== caixa) outra.checked = false;
        });

        atualizarAcoesUsuarios();
      });

      editarSelecionado.addEventListener('click', () => {
        if (!editarSelecionado.disabled) abrirEdicao(usuarioSelecionado);
      });

      excluirSelecionado.addEventListener('click', async () => {
        if (excluirSelecionado.disabled) return;

        const usuario = usuarios.find((item) => String(item.id) === usuarioSelecionado);
        if (!usuario || !confirm(
          'Excluir o usuário "' + usuario.username + '"? Esta ação não poderá ser desfeita.'
        )) return;

        excluindo = true;
        montarTabela();

        try {
          await api('/api/users/' + encodeURIComponent(usuario.id), { method:'DELETE' });
          usuarios = usuarios.filter((item) => String(item.id) !== String(usuario.id));
          usuarioSelecionado = '';
          mostrar('Usuário excluído com sucesso.', false);
          await carregar();
        } catch (erro) {
          mostrar(erro.message, true);
        } finally {
          excluindo = false;
          montarTabela();
        }
      });

      document
        .getElementById('formEdicao')
        .addEventListener('submit', async(evento) => {
          evento.preventDefault();

          const botao = document.getElementById('salvar');

          botao.disabled = true;
          botao.textContent = 'Salvando...';

          try {
            await api(
              '/api/users/' +
              encodeURIComponent(
                document.getElementById('idUsuario').value
              ),
              {
                method:'PUT',

                body: JSON.stringify({
                  nome:document.getElementById('nomeEdit').value.trim(),
                  username:document.getElementById('usuarioEdit').value,
                  email:document.getElementById('emailEdit').value,
                   role:document.getElementById('perfilEdit').value,
                  ...(podeEditarCodigoVendedor && codigoEdit.value !== codigoEdit.defaultValue
                    ? { codigoVendedor: codigoEdit.value.trim() }
                    : {})
                })
              }
            );

            fecharModal();

            mostrar('Usuário alterado com sucesso.', false);

            await carregar();
          } catch (erro) {
            mostrar(erro.message, true);
          } finally {
            botao.disabled = false;
            botao.textContent = 'Salvar';
          }
        });

      carregar();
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

