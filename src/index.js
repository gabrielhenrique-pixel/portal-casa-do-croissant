import { paginaInicialPage } from './pages/pagina-inicial.js'; 
import { MENU_MOBILE_SCRIPT } from './menu-mobile.js';
import { perfilPage } from './pages/perfil.js';
import { recuperarSenhaPage } from './pages/recuperar-senha.js';
import { investimentosPage } from './pages/investimentos.js';
import { investimentosListaPage } from './pages/investimentos-lista.js';
import { investimentosPendentesPage } from './pages/investimentos-pendentes.js';
import { usuariosPage } from './pages/usuarios.js';
import { registroUsuarioPage } from './pages/registro-usuario.js';
import { historicoAcoesPage } from './pages/historico-acoes.js';
import { devolucoesPage } from './pages/devolucoes.js';
import { acessosPage } from './pages/acessos.js';
import { rentabilidadeSkuPage } from './pages/rentabilidade-sku.js';
import { listarRentabilidadeSkuOmie } from './rentabilidade-sku-service.js';
import {
  interpretarMensagemValidade
} from './validades-mensagem.js';
import { validadesPage } from './pages/validades.js';
import {
  salvarMensagemValidade,
  listarValidades,
  baixarQuantidadeValidade,
  consultarHistoricoValidade
} from './validades-service.js';
import {
  receberValidadeIntegracao,
  consultarBaixasIntegracao,
  confirmarRecebimentoBaixaIntegracao
} from './validades-integracao.js';
import { cadastroComissoes } from './comissoes-cadastro.js';
import { comissoesVendedoresPage } from './pages/comissoes-vendedores.js';
import {conferirBaixasComissoes} from './comissoes-sankhya.js'; 
import {
  importarComissoes,
  importacaoComissoesPage
} from './comissoes-importacao.js';
import {
  conferirCalculoComissoes
} from './comissoes-calculo.js';
import {
  demonstrativoComissoes
} from './comissoes-demonstrativo.js';

import {
  comissoesDemonstrativoPage
} from './pages/comissoes-demonstrativo.js';
import {
  consultarFechamentos
} from './comissoes-fechamento.js';

import {
  comissoesFechamentoPage
} from './pages/comissoes-fechamento.js';
import {
  fecharComissao
} from './comissoes-fechar.js';
import {
  reabrirComissao
} from './comissoes-reabrir.js';
import { salvarClassificacaoCompetencia } from './dre-competencia-classificacao.js';
import {carregarClientesRentabilidade,
        atualizarPercentuaisClienteRentabilidade,
        atualizarClientesRentabilidadeEmLote,
        listarClientesElegiveisOmie,
        carregarCadastroClientesOmie,
        sincronizarCadastroClientesOmie,
        REDES_RENTABILIDADE,
        listarRedesRentabilidade,
        cadastrarRedeRentabilidade
       } from './clientes-rentabilidade.js';
import { margemRedePage } from './pages/margem-rede.js';
import {
  listarMargemRedeOmie,
  consultarFreteTotalOmie
} from './margem-rede-service.js';
import {
  consultarDashboardCache,
  lerEvolucaoSalva
} from './rentabilidade-cache.js';
import {
  redesRentabilidade,
  salvarInvestimentoRentabilidade,
  excluirInvestimento,
  listarTodosInvestimentos,
  listarInvestimentosPendentes,
  informarValorRealInvestimento,
  atualizarInvestimentosEmLote
} from './investimentos-rentabilidade.js';
import { dashboardRentabilidadePage } from './pages/dashboard-rentabilidade.js';
import { contratosRedePage } from './pages/contratos-rede.js';
import {
  carregarMetaFaturamento,
  salvarMetaFaturamento,
  comporRedesDashboard
} from './dashboard-rentabilidade-service.js';
import { dashboardVendasPage } from './pages/dashboard-vendas.js';
import { dashboardVendedoresPage } from './pages/dashboard-vendedores.js';
import { metasVendasPage } from './pages/metas-vendas.js';
import {
  listarDre,
  listarAuditoriaDre
} from './dre-service.js';
import { drePage } from './pages/dre.js';
import { dreInicioPage } from './pages/dre-inicio.js';
import { listarDreCaixa, listarAuditoriaDreCaixa } from './dre-caixa/service.js';
import {
  carregarCadastroMetasPainel,
  salvarMetasPainel
} from './vendas-metas-caixas-service.js';
import { bscComercialPage } from './pages/bsc-comercial.js';
import {listarBscVolumeProduto,
        listarBscDevolucoesVolume,
        listarBscFinanceiroProduto,
        listarBscDevolucoesFinanceiroProduto,
        listarBscFinanceiroCliente,
        listarBscDevolucoesFinanceiroCliente,
        listarBscFinanceiroPraca,
        listarBscDevolucoesFinanceiroPraca,
        listarBscFinanceiroVendedor,
        listarBscDevolucoesFinanceiroVendedor,
        listarBscVendedorPorProduto,
        listarBscPositivacaoProduto
       } from './bsc-comercial-service.js';
import { dashboardsPage } from './pages/dashboards.js';
import { fluxoCaixaPage } from './pages/fluxo-caixa.js';
import {
  listarContasSankhya,
  consultarSaldoInicialSankhya,
  consultarMovimentosDiariosSankhya
} from './fluxo-caixa/providers/sankhya.js';
import { consultarBaixadosDiariosSankhya } from './fluxo-caixa/providers/sankhya.js';
import {
  validarFiltrosFluxoCaixa
} from './fluxo-caixa/filtros.js';
import {
  listarMonitoramentoVendasSankhya,
  testarFaturamentoVendasOmie,
  listarNotasDevolucaoOmie,
  consultarCaixasDevolvidasPeloCadastro,
  salvarMetaVendedor,
  salvarMetaProduto,
  salvarMetaEmpresaVendas
} from './vendas-monitoramento-service.js';
import { clientesRentabilidadePage } from './pages/clientes-rentabilidade.js';
import { produtosPainelPage } from './pages/produtos-painel.js';
import {
  listarCadastroProdutos,
  salvarConfiguracaoProduto,
  salvarConfiguracoesProdutos,
  listarGruposProdutos,
} from './produtos-painel-service.js';

import {
  scriptInatividade,
  incluirControleInatividade
} from './sessao-inatividade.js';

const SESSION_SECONDS = 8 * 60 * 60;
const INATIVIDADE_MS = 10 * 60 * 1000;
const PASSWORD_ITERATIONS = 100000;
const LOGIN_MAX_FALHAS = 5;
const LOGIN_JANELA_SEGUNDOS = 15 * 60;

const MODULOS_ACESSO = [
  ['FLUXO_CAIXA', 'Fluxo de Caixa', 43],
  ['VALIDADES', 'Controle de validades', 42],
  ['COMISSOES_RELATORIO', 'Demonstrativo de comissões', 39],
  ['COMISSOES_VISAO_GESTOR', 'Comissões — Visão de gestores', 40],
  ['COMISSOES_FECHAMENTO', 'Comissões — Fechamento mensal', 41],
  ['COMISSOES_CADASTRO', 'Comissões — Cadastro de vendedores', 38],
  ['CLIENTES', 'Clientes', 20],
  ['PRODUTOS', 'Produtos', 21],
  ['INVESTIMENTOS', 'Investimentos', 25],
  ['DASHBOARDS', 'Dashboards', 30],
  ['DASHBOARD_RENTABILIDADE', 'Rentabilidade', 31],
  ['DASHBOARD_VENDAS', 'Monitoramento de vendas', 32],
  ['BSC_COMERCIAL', 'BSC Comercial', 36],
  ['DRE', 'DRE Financeira', 37],
  ['DEVOLUCOES', 'Painel de devoluções', 33],
  ['MARGEM_REDE', 'Margem por rede', 34],
  ['RENTABILIDADE_SKU', 'Rentabilidade SKU', 35],
  ['USUARIOS', 'Usuários cadastrados', 10],
  ['ACESSOS', 'Acessos', 11],
  ['HISTORICO', 'Histórico de ações', 12],
  ['INVESTIMENTOS_PENDENTES', 'Investimentos pendentes', 26]
];

async function garantirModulosAcesso(env) {
  await env.DB.batch(
    MODULOS_ACESSO.map(function(modulo) {
      return env.DB.prepare(
        'INSERT OR IGNORE INTO modules (id, name, sort_order) VALUES (?, ?, ?)'
      ).bind(modulo[0], modulo[1], modulo[2]);
    })
  );
}

async function garantirVinculosVendedores(env) {
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS usuarios_vendedores (
      user_id TEXT PRIMARY KEY,
      codigo_vendedor TEXT NOT NULL UNIQUE,
      criado_em TEXT NOT NULL
    )`
  ).run();
}

async function obterVendedorVinculado(env, userId) {
  await garantirVinculosVendedores(env);

  const vinculo = await env.DB.prepare(
  `SELECT codigo_vendedor
   FROM usuarios_vendedores
   WHERE user_id = ?`
).bind(userId).first();
  return vinculo?.codigo_vendedor
    ? String(vinculo.codigo_vendedor)
    : '';
}

async function comCacheExtratoFluxoOmie(
  env,
  chave,
  consultar,
  metodo = 'ListarExtrato'
) {
  const validadeMs = 75_000;
  const limiteReusoMs =
    metodo === 'ListarExtrato' || metodo === 'FreteRentabilidade'
      ? 15 * 60_000
      : 74_999;
  const chaveReserva = 'reserva:' + metodo;

  function responder(dados, status = 200) {
    return Response.json(dados, {
      status,
      headers: { 'Cache-Control': 'no-store' }
    });
  }

  await env.DB.prepare(`
    CREATE TABLE IF NOT EXISTS fluxo_extrato_omie_cache (
      chave TEXT PRIMARY KEY,
      resultado TEXT,
      consultado_em INTEGER NOT NULL DEFAULT 0,
      reserva TEXT,
      reservado_ate INTEGER NOT NULL DEFAULT 0
    )
  `).run();

  const ler = () => env.DB.prepare(`
    SELECT resultado, consultado_em
    FROM fluxo_extrato_omie_cache
    WHERE chave = ?
  `).bind(chave).first();

  function reutilizavel(registro) {
    return registro?.resultado &&
      Date.now() - registro.consultado_em <= limiteReusoMs;
  }

  function montar(registro) {
    return responder({
      ...JSON.parse(registro.resultado),
      consultadoEm: new Date(registro.consultado_em).toISOString(),
      extratoDesatualizado: Date.now() - registro.consultado_em >= validadeMs
    });
  }

  const salvo = await ler();

  if (salvo?.resultado && Date.now() - salvo.consultado_em < validadeMs) {
    return montar(salvo);
  }

  const agora = Date.now();
  const reserva = crypto.randomUUID();

  const reservado = await env.DB.prepare(`
    INSERT INTO fluxo_extrato_omie_cache (chave, reserva, reservado_ate)
    VALUES (?, ?, ?)
    ON CONFLICT(chave) DO UPDATE SET
      reserva = excluded.reserva,
      reservado_ate = excluded.reservado_ate
    WHERE fluxo_extrato_omie_cache.reservado_ate <= ?
  `).bind(chaveReserva, reserva, agora + 120_000, agora).run();

  if (reservado.meta.changes === 0) {
    if (reutilizavel(salvo)) return montar(salvo);

    for (let tentativa = 0; tentativa < 10; tentativa++) {
      await new Promise(resolve => setTimeout(resolve, 1000));
      const pronto = await ler();
      if (reutilizavel(pronto)) return montar(pronto);
    }

    return responder({
      sucesso: false,
      erro: metodo === 'ListarExtrato'
        ? 'O extrato do Omie está ocupado e ainda não há um resultado recente salvo para este período.'
        : 'O Omie está consultando os títulos e ainda não há um resultado recente salvo para este período.'
    }, 503);
  }

  try {
    const pronto = await ler();

    if (pronto?.resultado && Date.now() - pronto.consultado_em < validadeMs) {
      return montar(pronto);
    }

    const resposta = await consultar();

    if (!resposta.ok) {
      if (resposta.status >= 500 && reutilizavel(pronto)) return montar(pronto);
      return resposta;
    }

    const dados = await resposta.json();
    const consultadoEm = Date.now();

    if (dados.sucesso === true) {
      await env.DB.prepare(`
        INSERT INTO fluxo_extrato_omie_cache (chave, resultado, consultado_em)
        SELECT ?, ?, ?
        WHERE EXISTS (
          SELECT 1 FROM fluxo_extrato_omie_cache
          WHERE chave = ? AND reserva = ?
        )
        ON CONFLICT(chave) DO UPDATE SET
          resultado = excluded.resultado,
          consultado_em = excluded.consultado_em
      `).bind(chave, JSON.stringify(dados), consultadoEm, chaveReserva, reserva).run();
    }

    return responder({
      ...dados,
      consultadoEm: new Date(consultadoEm).toISOString(),
      extratoDesatualizado: false
    });
  } finally {
    await env.DB.prepare(`
      UPDATE fluxo_extrato_omie_cache
      SET reserva = NULL, reservado_ate = 0
      WHERE chave = ? AND reserva = ?
    `).bind(chaveReserva, reserva).run();
  }
}

export default {
  async fetch(request, env) {
    const resposta = await portal.fetch(request, env);
    return incluirControleInatividade(resposta);
  },

async scheduled(controller, env) {
  if (controller.cron === '*/5 * * * *') {
    const diaTeste = '2026-11-25';

    const jaSalvo = await env.DB.prepare(`
      SELECT 1 AS existe
      FROM bsc_resumo_vendas_blocos
      WHERE inicio = ? AND fim = ?
    `).bind(diaTeste, diaTeste).first();

    if (jaSalvo) return;

    const consulta = new Request(
      'https://portal.acasadocroissant.com.br/api/bsc/volume-produto' +
      '?modo=bloco&atualizar=1&inicio=' + diaTeste + '&fim=' + diaTeste
    );

    const resultado = await listarBscVolumeProduto(consulta, env);

    if (resultado.error || !Array.isArray(resultado.produtos)) {
      console.warn('[BSC_RESUMO_TESTE] Não salvou:', resultado.error || 'resposta inválida');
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
      ON CONFLICT(inicio, fim) DO NOTHING
    `).bind(
      diaTeste, diaTeste, JSON.stringify(resumo), new Date().toISOString()
    ).run();

    console.log('[BSC_RESUMO_TESTE] SALVO', diaTeste, resumo.produtos.length);
    return;
  }

  if (controller.cron !== '0 6 * * *') return;

    const tabela = await env.DB.prepare(`
      SELECT name
      FROM sqlite_schema
      WHERE type = 'table' AND name = 'fluxo_extrato_omie_cache'
    `).first();

    if (!tabela) return;

    const limite = Date.now() - 24 * 60 * 60 * 1000;

    const resultado = await env.DB.prepare(`
      DELETE FROM fluxo_extrato_omie_cache
      WHERE chave <> 'reserva:ListarExtrato'
        AND resultado IS NOT NULL
        AND consultado_em > 0
        AND consultado_em < ?
    `).bind(limite).run();

    console.log('Limpeza do cache de extrato: ' + resultado.meta.changes + ' cópias removidas.');
  }
};

const portal = {
  async fetch(request, env) {
    const url = new URL(request.url);

    try {

              if (url.pathname === '/api/comissoes/fechamentos/reabrir') {
          const acesso = await obterAcessoModulo(
            request,
            env,
            'COMISSOES_FECHAMENTO'
          );

          return await reabrirComissao(request, env, acesso);
        }

              if (url.pathname === '/api/comissoes/fechamentos/acao') {
          const acesso = await obterAcessoModulo(
            request,
            env,
            'COMISSOES_FECHAMENTO'
          );

          return await fecharComissao(request, env, acesso);
        }

              if (
          url.pathname === '/comissoes/fechamentos' ||
          url.pathname === '/api/comissoes/fechamentos'
        ) {
          const acesso = await obterAcessoModulo(
            request,
            env,
            'COMISSOES_FECHAMENTO'
          );

          if (!acesso?.session || !acesso?.permissions?.view) {
            return json({
              error: 'Você não tem acesso ao fechamento de comissões.'
            }, 403);
          }

          if (request.method !== 'GET') {
            return json({
              error: 'Método não permitido.'
            }, 405);
          }

          if (url.pathname === '/comissoes/fechamentos') {
            return comissoesFechamentoPage();
          }

          return await consultarFechamentos(
            request,
            env,
            acesso
          );
        }

            if (
        url.pathname === '/comissoes/demonstrativo' ||
        url.pathname === '/api/comissoes/demonstrativo'
      ) {
        const acesso = await obterAcessoModulo(
          request,
          env,
          'COMISSOES_RELATORIO'
        );

        if (!acesso?.session || !acesso?.permissions?.view) {
          return json({
            error: 'Você não tem acesso ao demonstrativo de comissões.'
          }, 403);
        }

        const acessoGestor = await obterAcessoModulo(
          request,
          env,
          'COMISSOES_VISAO_GESTOR'
        );

        const podeVerTodos = Boolean(
          acessoGestor?.permissions?.view
        );

        const codigoVinculado = podeVerTodos
          ? ''
          : await obterVendedorVinculado(
              env,
              acesso.session.user_id
            );

        if (!podeVerTodos && !codigoVinculado) {
          return json({
            error: 'Seu usuário não possui código de vendedor vinculado.'
          }, 403);
        }

        if (url.pathname === '/comissoes/demonstrativo') {
          if (request.method !== 'GET') {
            return json({
              error: 'Método não permitido.'
            }, 405);
          }

          return comissoesDemonstrativoPage();
        }

        return await demonstrativoComissoes(
          request,
          env,
          acesso,
          podeVerTodos,
          codigoVinculado
        );
      }

            if (url.pathname === '/api/comissoes/conferencia-calculo') {
        const acesso = await obterAcessoModulo(
          request,
          env,
          'COMISSOES_CADASTRO'
        );

        return await conferirCalculoComissoes(
          request,
          env,
          acesso
        );
      }

                  if (
        url.pathname === '/comissoes/importacao' ||
        url.pathname === '/api/comissoes/importacao'
      ) {
        const acesso = await obterAcessoModulo(
          request,
          env,
          'COMISSOES_CADASTRO'
        );

        if (
          !acesso?.session ||
          !acesso?.permissions?.view ||
          !acesso?.permissions?.update
        ) {
          return json({
            error: 'Sem permissão para sincronizar os dados de comissão.'
          }, 403);
        }

        if (url.pathname === '/comissoes/importacao') {
          if (request.method !== 'GET') {
            return json({
              error: 'Método não permitido.'
            }, 405);
          }

          return importacaoComissoesPage();
        }

        return await importarComissoes(
          request,
          env,
          acesso
        );
      }

                  if (url.pathname === '/api/comissoes/conferencia-baixas') {
        const acesso = await obterAcessoModulo(
          request,
          env,
          'COMISSOES_CADASTRO'
        );

        return await conferirBaixasComissoes(
          request,
          env,
          acesso
        );
      }

            if (
        url.pathname === '/comissoes/vendedores' ||
        url.pathname === '/api/comissoes/cadastro'
      ) {
        const acesso = await obterAcessoModulo(
          request,
          env,
          'COMISSOES_CADASTRO'
        );

        if (!acesso?.session || !acesso?.permissions?.view) {
          return json({
            error: 'Você não tem acesso ao cadastro de comissões.'
          }, 403);
        }

        if (url.pathname === '/comissoes/vendedores') {
          if (request.method !== 'GET') {
            return json({
              error: 'Método não permitido.'
            }, 405);
          }

          return comissoesVendedoresPage();
        }

        await garantirVinculosVendedores(env);

        return await cadastroComissoes(request, env, acesso);
      }

              if (url.pathname === '/validades') {
          const acesso = await obterAcessoModulo(
            request,
            env,
            'VALIDADES'
          );

          if (
            !acesso?.session ||
            !acesso?.permissions?.view ||
            !acesso?.permissions?.create
          ) {
            return json({
              error: 'Sem permissão para conferir mensagens de validade.'
            }, 403);
          }

          if (request.method !== 'GET') {
            return json({
              error: 'Método não permitido.'
            }, 405, {
              Allow: 'GET'
            });
          }

          return validadesPage();
        }

              if (url.pathname === '/api/validades/historico') {
          const acesso = await obterAcessoModulo(
            request,
            env,
            'VALIDADES'
          );

          if (!acesso?.session || !acesso?.permissions?.view) {
            return json({
              error: 'Sem permissão para consultar o histórico.'
            }, 403);
          }

          if (request.method !== 'GET') {
            return json({
              error: 'Método não permitido.'
            }, 405, {
              Allow: 'GET'
            });
          }

          try {
            return json(
              await consultarHistoricoValidade(env, acesso, url)
            );
          } catch (erro) {
            const status = Number.isInteger(erro.status)
              && erro.status >= 400
              && erro.status < 500
                ? erro.status
                : 500;

            return json({
              error: status === 500
                ? 'Não foi possível consultar o histórico.'
                : erro.message
            }, status);
          }
        }

              if (url.pathname === '/api/validades/listar') {
          const acesso = await obterAcessoModulo(
            request,
            env,
            'VALIDADES'
          );

          if (!acesso?.session || !acesso?.permissions?.view) {
            return json({
              error: 'Sem permissão para consultar validades.'
            }, 403);
          }

          if (request.method !== 'GET') {
            return json({
              error: 'Método não permitido.'
            }, 405, {
              Allow: 'GET'
            });
          }

          try {
            return json(
              await listarValidades(env, acesso, url)
            );
          } catch (erro) {
            const status = Number.isInteger(erro.status)
              && erro.status >= 400
              && erro.status < 500
                ? erro.status
                : 500;

            return json({
              error: status === 500
                ? 'Não foi possível consultar as validades.'
                : erro.message
            }, status);
          }
        }

              if (url.pathname === '/api/validades/baixar') {
          const acesso = await obterAcessoModulo(
            request,
            env,
            'VALIDADES'
          );

          if (
            !acesso?.session ||
            !acesso?.permissions?.view ||
            !acesso?.permissions?.update
          ) {
            return json({
              error: 'Sem permissão para baixar quantidades.'
            }, 403);
          }

          if (request.method !== 'POST') {
            return json({
              error: 'Método não permitido.'
            }, 405, {
              Allow: 'POST'
            });
          }

          if (request.headers.get('origin') !== url.origin) {
            return json({
              error: 'Origem da solicitação não autorizada.'
            }, 403);
          }

          const tipoConteudo = (
            request.headers.get('content-type') || ''
          ).split(';')[0].trim().toLowerCase();

          if (tipoConteudo !== 'application/json') {
            return json({
              error: 'Envie os dados no formato JSON.'
            }, 415);
          }

          if (!request.body) {
            return json({
              error: 'Informe os dados da baixa.'
            }, 400);
          }

          const leitor = request.body.getReader();
          const partes = [];
          let tamanho = 0;

          try {
            while (true) {
              const { done, value } = await leitor.read();

              if (done) break;

              tamanho += value.byteLength;

              if (tamanho > 16384) {
                await leitor.cancel();

                return json({
                  error: 'A solicitação excedeu o tamanho permitido.'
                }, 413);
              }

              partes.push(value);
            }
          } catch {
            return json({
              error: 'Não foi possível receber os dados da baixa.'
            }, 400);
          } finally {
            leitor.releaseLock();
          }

          const bytes = new Uint8Array(tamanho);
          let posicao = 0;

          for (const parte of partes) {
            bytes.set(parte, posicao);
            posicao += parte.byteLength;
          }

          let dados;

          try {
            dados = JSON.parse(
              new TextDecoder('utf-8', { fatal: true }).decode(bytes)
            );
          } catch {
            return json({
              error: 'JSON inválido.'
            }, 400);
          }

          try {
            return json(
              await baixarQuantidadeValidade(env, acesso, dados)
            );
          } catch (erro) {
            const status = Number.isInteger(erro.status)
              && erro.status >= 400
              && erro.status < 500
                ? erro.status
                : 500;

            return json({
              error: status === 500
                ? 'Não foi possível confirmar a baixa. Repita usando a mesma tentativa.'
                : erro.message
            }, status);
          }
        }

              if (url.pathname === '/api/validades/salvar') {
          const acesso = await obterAcessoModulo(
            request,
            env,
            'VALIDADES'
          );

          if (
            !acesso?.session ||
            !acesso?.permissions?.view ||
            !acesso?.permissions?.create
          ) {
            return json({
              error: 'Sem permissão para salvar validades.'
            }, 403);
          }

          if (request.method !== 'POST') {
            return json({
              error: 'Método não permitido.'
            }, 405, {
              Allow: 'POST'
            });
          }

          // Esta rota recebe salvamentos feitos pela tela do portal.
          if (request.headers.get('origin') !== url.origin) {
            return json({
              error: 'Origem da solicitação não autorizada.'
            }, 403);
          }

          const tipoConteudo = (
            request.headers.get('content-type') || ''
          ).split(';')[0].trim().toLowerCase();

          if (tipoConteudo !== 'application/json') {
            return json({
              error: 'Envie os dados no formato JSON.'
            }, 415);
          }

          // Limita o corpo antes de interpretar o JSON.
          if (!request.body) {
            return json({
              error: 'Informe a mensagem para salvar.'
            }, 400);
          }

          const leitor = request.body.getReader();
          const partes = [];
          let tamanho = 0;

          try {
            while (true) {
              const { done, value } = await leitor.read();

              if (done) break;

              tamanho += value.byteLength;

              if (tamanho > 131072) {
                await leitor.cancel();

                return json({
                  error: 'A solicitação excedeu o tamanho permitido.'
                }, 413);
              }

              partes.push(value);
            }
          } catch {
            return json({
              error: 'Não foi possível receber a mensagem. Tente novamente.'
            }, 400);
          } finally {
            leitor.releaseLock();
          }

          const bytes = new Uint8Array(tamanho);
          let posicao = 0;

          for (const parte of partes) {
            bytes.set(parte, posicao);
            posicao += parte.byteLength;
          }

          let dados;

          try {
            dados = JSON.parse(
              new TextDecoder('utf-8', { fatal: true }).decode(bytes)
            );
          } catch {
            return json({
              error: 'JSON inválido.'
            }, 400);
          }

          try {
            const resultado = await salvarMensagemValidade(
              env,
              acesso,
              dados
            );

            return json(
              resultado,
              resultado.jaExistia ? 200 : 201
            );
          } catch (erro) {
            const status = Number.isInteger(erro.status)
              && erro.status >= 400
              && erro.status < 500
                ? erro.status
                : 500;

            return json({
              error: status === 500
                ? 'Não foi possível confirmar o salvamento. Tente novamente usando a mesma tentativa.'
                : erro.message
            }, status);
          }
        }
 
              if (url.pathname === '/api/integracoes/validades') {
          return await receberValidadeIntegracao(request, env);
        }

              if (url.pathname === '/api/integracoes/validades/baixas') {
         return await consultarBaixasIntegracao(request, env);
        }

              if (
          url.pathname === '/api/integracoes/validades/baixas/confirmar'
        ) {
          return await confirmarRecebimentoBaixaIntegracao(
            request,
            env
          );
        }

              if (url.pathname === '/api/validades/interpretar') {
          const acesso = await obterAcessoModulo(
            request,
            env,
            'VALIDADES'
          );

          if (
            !acesso?.session ||
            !acesso?.permissions?.view ||
            !acesso?.permissions?.create
          ) {
            return json({
              error: 'Sem permissão para interpretar mensagens de validade.'
            }, 403);
          }

          if (request.method !== 'POST') {
            return json({
              error: 'Método não permitido.'
            }, 405, {
              Allow: 'POST'
            });
          }

          const tipoConteudo =
            request.headers.get('content-type') || '';

          if (
            tipoConteudo.split(';')[0].trim().toLowerCase()
            !== 'application/json'
          ) {
            return json({
              error: 'Envie os dados no formato JSON.'
            }, 415);
          }

          let dados;

          try {
            dados = await request.json();
          } catch {
            return json({
              error: 'JSON inválido.'
            }, 400);
          }

          if (
            !dados ||
            typeof dados.mensagem !== 'string' ||
            !dados.mensagem.trim()
          ) {
            return json({
              error: 'Informe a mensagem que deseja conferir.'
            }, 400);
          }

          if (dados.mensagem.length > 10000) {
            return json({
              error: 'A mensagem deve ter no máximo 10.000 caracteres.'
            }, 413);
          }

          return json(
            interpretarMensagemValidade(dados.mensagem)
          );
        }
            
      if (url.pathname === '/health') {
        return json({ status: 'ok' });
      }

      if (url.pathname === '/api/status' && request.method === 'GET') {
        const row = await env.DB.prepare('SELECT COUNT(*) AS total FROM users').first();
        return json({ hasUsers: Number(row?.total || 0) > 0 });
      }

      if (
  url.pathname === '/api/password-reset/request' &&
  request.method === 'POST'
) {
  return solicitarRecuperacaoSenha(request, env);
}

if (
  url.pathname === '/api/password-reset/confirm' &&
  request.method === 'POST'
) {
  return confirmarRecuperacaoSenha(request, env);
}

if (
  url.pathname === '/recuperar-senha' &&
  request.method === 'GET'
) {
  return recuperarSenhaPage();
}

      if (url.pathname === '/api/bootstrap' && request.method === 'POST') {
        return bootstrap(request, env);
      }

      if (url.pathname === '/api/login' && request.method === 'POST') {
        return login(request, env);
      }

      if (
  url.pathname === '/sessao-inatividade.js' &&
  request.method === 'GET'
) {
  return scriptInatividade();
}

if (
  url.pathname === '/api/session/activity' &&
  ['GET', 'POST'].includes(request.method)
) {
  if (
    request.method === 'POST' &&
    request.headers.get('origin') !== url.origin
  ) {
    return json({ error: 'Origem não autorizada.' }, 403);
  }

  const session = await getSession(request, env);

  if (!session) {
    return json(
      { error: 'Sessão encerrada. Entre novamente.' },
      401,
      { 'set-cookie': expiredSessionCookie() }
    );
  }

  if (request.method === 'POST') {
    const agora = Date.now();

    // Não permite reativar uma sessão que expirou durante a requisição.
    const resultado = await env.DB.prepare(
      `UPDATE sessions
       SET last_activity = MAX(last_activity, ?)
       WHERE id = ?
         AND last_activity > ?
         AND expires_at > ?`
    ).bind(
      agora,
      session.id,
      agora - INATIVIDADE_MS,
      new Date(agora).toISOString()
    ).run();

    if (!Number(resultado.meta?.changes || 0)) {
      return json(
        { error: 'Sessão encerrada. Entre novamente.' },
        401,
        { 'set-cookie': expiredSessionCookie() }
      );
    }
  }

  return json({ ok: true });
}

if (url.pathname === '/api/logout' && request.method === 'POST') {
        return logout(request, env);
      }

      if (url.pathname === '/api/me' && request.method === 'GET') {
        return currentUser(request, env);
      }

      if (url.pathname === '/api/profile' && request.method === 'GET') {
  return carregarPerfil(request, env);
}

if (
  url.pathname === '/api/profile/avatar' &&
  request.method === 'PUT'
) {
  return salvarAvatarPerfil(request, env);
}

if (
  url.pathname === '/api/profile/password' &&
  request.method === 'PUT'
) {
  return alterarSenhaDoPerfil(request, env);
}

      if (url.pathname === '/perfil' && request.method === 'GET') {
  const session = await getSession(request, env);

  if (!session) {
    return redirectToPortal();
  }

  return perfilPage();
}

      if (url.pathname === '/investimentos' && request.method === 'GET') {
  const acesso = await obterAcessoModulo(
    request,
    env,
    'INVESTIMENTOS'
  );

  if (!acesso?.permissions.view) {
    return redirectToPortal();
  }

  return investimentosListaPage();
}

                  if (url.pathname === '/investimentos/novo' && request.method === 'GET') {
        const session = await getSession(request, env);

        if (!session) {
          return redirectToPortal();
        }

        const modules = await getModulesForUser(env, session);
        const investimentos = modules.find(
          (module) => module.id === 'INVESTIMENTOS'
        );

        if (!investimentos?.permissions.create) {
          return redirectToPortal();
        }

        const redes = await redesRentabilidade(env);
        return investimentosPage(session.username, redes);
      }

      if (url.pathname === '/investimentos-pendentes' && request.method === 'GET') {
        const session = await getSession(request, env);

        if (!session) {
          return redirectToPortal();
        }

        const modules = await getModulesForUser(env, session);
        const pendentes = modules.find(
          (module) => module.id === 'INVESTIMENTOS_PENDENTES'
        );

        if (!pendentes?.permissions.view) {
          return redirectToPortal();
        }

        return investimentosPendentesPage();
      }

            if (url.pathname === '/usuarios' && request.method === 'GET') {
        const session = await getSession(request, env);

        const permitido = await podeConsultarModulo(
  request,
  env,
  'USUARIOS'
);

if (!permitido) {
  return redirectToPortal();
}

        return usuariosPage();
      }

      if (url.pathname === '/registro-usuario' && request.method === 'GET') {
        const session = await getSession(request, env);

        const acesso = await obterAcessoModulo(
  request,
  env,
  'USUARIOS'
);

if (!acesso?.permissions.create) {
  return redirectToPortal();
}

        return registroUsuarioPage();
      }


      if (url.pathname === '/api/users' && request.method === 'GET') {
        return listUsers(request, env);
      }

      if (url.pathname === '/api/users' && request.method === 'POST') {
        return createUser(request, env);
      }

            const userMatch = url.pathname.match(/^\/api\/users\/([^/]+)$/);

      if (userMatch && request.method === 'PUT') {
        return updateUser(request, env, userMatch[1]);
      }

      if (userMatch && request.method === 'DELETE') {
        return deleteUser(request, env, userMatch[1]);
      }


      const permissionMatch = url.pathname.match(/^\/api\/users\/([^/]+)\/permissions$/);
      if (permissionMatch && request.method === 'GET') {
        return userPermissions(request, env, permissionMatch[1]);
      }

      if (permissionMatch && request.method === 'PUT') {
        return saveUserPermissions(request, env, permissionMatch[1]);
      }

      if (url.pathname === '/acessos' && request.method === 'GET') {
  const session = await getSession(request, env);

  const permitido = await podeConsultarModulo(
  request,
  env,
  'ACESSOS'
);

if (!permitido) {
  return redirectToPortal();
}

  return acessosPage();
}

if (url.pathname === '/api/accesses' && request.method === 'GET') {
  return carregarAcessos(request, env);
}

if (url.pathname === '/api/accesses' && request.method === 'PUT') {
  return salvarAcessos(request, env);
}

if (url.pathname === '/api/accesses' && request.method === 'DELETE') {
  return removerAcessosDosUsuarios(request, env);
}

const acessoUsuarioMatch = url.pathname.match(/^\/api\/accesses\/([^/]+)$/);

if (acessoUsuarioMatch && request.method === 'DELETE') {
  return removerAcessosDoUsuario(request, env, acessoUsuarioMatch[1]);
}

      if (url.pathname === '/historico-acoes' && request.method === 'GET') {
  const session = await getSession(request, env);

  const permitido = await podeConsultarModulo(
  request,
  env,
  'HISTORICO'
);

if (!permitido) {
  return redirectToPortal();
}

  return historicoAcoesPage();
}

if (url.pathname === '/api/audit-log' && request.method === 'GET') {
  return listAuditLog(request, env);
}

      if (url.pathname === '/devolucoes' && request.method === 'GET') {
  const session = await podeConsultarDevolucoes(request, env);

  if (!session) {
    return new Response(null, {
      status: 302,
      headers: { location: '/' }
    });
  }

  return devolucoesPage();
}

if (url.pathname === '/api/devolucoes' && request.method === 'GET') {
  const session = await podeConsultarDevolucoes(request, env);

  if (!session) {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  if (!['Administrador', 'Gestor'].includes(session.role)) {
    return json({
      error: 'As devoluções do Omie ainda não estão vinculadas à sua carteira de vendas.'
    }, 403);
  }

  const inicio = url.searchParams.get('inicio') || '';
  const fim = url.searchParams.get('fim') || '';
  const formato = /^\d{4}-\d{2}-\d{2}$/;

  if (!formato.test(inicio) || !formato.test(fim) || inicio > fim) {
    return json({ error: 'Informe um período válido.' }, 400);
  }

  if (url.searchParams.get('vendedor')) {
    return json({
      error: 'O filtro por vendedor ainda não está disponível para devoluções do Omie.'
    }, 400);
  }

    const parte = url.searchParams.get('parte');

  async function carregarFaturamentoImpacto() {
    try {
      const vendas = await testarFaturamentoVendasOmie(request, env, '', false);

      return !vendas.error && Number.isFinite(vendas.totalFaturamento)
        ? vendas.totalFaturamento
        : null;
    } catch (erro) {
      console.error('Falha ao carregar faturamento do gráfico de devoluções:', erro);
      return null;
    }
  }

  if (parte === 'impacto') {
    const faturamento = await carregarFaturamentoImpacto();

    if (faturamento === null) {
      return json({ error: 'Faturamento indisponível para este período.' }, 502);
    }

    const resposta = json({ faturamento });
    resposta.headers.set('Cache-Control', 'no-store');
    return resposta;
  }

  if (parte === 'caixas') {
    const resultado = await consultarCaixasDevolvidasPeloCadastro(env, inicio, fim, true);

    const resposta = resultado.error
      ? json({ error: resultado.error }, resultado.status || 502)
      : json(resultado);

    resposta.headers.set('Cache-Control', 'no-store');
    return resposta;
  }

  const consulta = await listarNotasDevolucaoOmie(env, inicio, fim);

  if (consulta.error) {
    return json({ error: consulta.error }, consulta.status || 502);
  }

  const items = [];

  for (const nota of consulta.notas) {
    const itensValidos = nota.itens.length > 0 && nota.itens.every(
      item => Number.isFinite(item.quantidade) &&
        Number.isSafeInteger(item.valorCentavos)
    );

    const totalItens = nota.itens.reduce(
      (soma, item) => soma + (item.valorCentavos ?? 0),
      0
    );

    if (!itensValidos || totalItens !== nota.valorCentavos) {
      return json({
        error: 'Os itens não fecham com o total da devolução ' +
          (nota.numeroNota || nota.id) + '.'
      }, 502);
    }

    for (const item of nota.itens) {
      items.push({
        data: nota.dataEmissao.split('/').reverse().join('-'),
        numeroNota: nota.id,
        chaveItemCaixas: nota.id + ':' + item.idItem,
        usarCaixasCadastro: true,
        codigoParceiro: nota.codigoParceiro,
        parceiro: nota.parceiro || 'Parceiro não identificado',
        rede: 'REDE NÃO VINCULADA',
        produto: item.produto || item.codigoProduto || 'Produto não identificado',
        quantidade: item.quantidade,
        valorUnitario: item.quantidade
          ? item.valorCentavos / 100 / item.quantidade
          : 0,
        valorTotal: item.valorCentavos / 100,
        unidadeItem: item.unidade,
        unidadeBase: item.unidade
      });
    }
  }

  const faturamento = parte === 'resumo'
    ? null
    : await carregarFaturamentoImpacto();


  const resposta = json({
    origem: 'omie',
    items,
    vendedores: [],
    vendedorSelecionado: '',
    podeVerTodos: true,
    podeVerImpacto: faturamento > 0,
    faturamento
  });

  resposta.headers.set('Cache-Control', 'no-store');
  return resposta;
}
      if (url.pathname === '/api/rentabilidade/vendas' && request.method === 'GET') {
  return listarVendasRentabilidadeSankhya(request, env);
}

if (
  url.pathname === '/api/fluxo-caixa/movimentos-diarios' ||
  url.pathname === '/api/fluxo-caixa/em-aberto' ||
  url.pathname === '/api/fluxo-caixa/baixados'
) {
  const headers = {
    'Cache-Control': 'no-store'
  };

  const permitido = await podeConsultarModulo(
    request,
    env,
    'FLUXO_CAIXA'
  );

  const podeVerDashboards = permitido
    ? await podeConsultarModulo(request, env, 'DASHBOARDS')
    : false;

  if (!permitido || !podeVerDashboards) {
    return json({
      error: 'Sem permissão para consultar o fluxo de caixa.'
    }, 403, headers);
  }

  if (request.method !== 'GET') {
    return json({
      error: 'Método não permitido.'
    }, 405, {
      ...headers,
      Allow: 'GET'
    });
  }

  let filtros;

  try {
    filtros = validarFiltrosFluxoCaixa(url.searchParams);
  } catch (erro) {
    return json({
      error: erro.status === 400
        ? erro.message
        : 'Não foi possível validar os filtros.'
    }, erro.status === 400 ? 400 : 500, headers);
  }

  try {
    const contasDisponiveis = await listarContasSankhya(env);

    const idsDisponiveis = new Set(
      contasDisponiveis.map(function (conta) {
        return conta.id;
      })
    );

    if (filtros.contas.some(function (id) {
      return !idsDisponiveis.has(id);
    })) {
      return json({
        error: 'Uma das contas selecionadas não existe na lista atual.'
      }, 400, headers);
    }

        if (url.pathname === '/api/fluxo-caixa/baixados') {
      const baixados = await consultarBaixadosDiariosSankhya(env, filtros);

      return json({
        sucesso: true,
        origem: 'sankhya',
        inicio: filtros.inicio,
        fim: filtros.fim,
        unidadeValores: 'centavos',
        baixados
      }, 200, headers);
    }

    const emAberto = url.pathname === '/api/fluxo-caixa/em-aberto';
    const usarFloat = emAberto && url.searchParams.get('carencia') === '1';

    const movimentos = await consultarMovimentosDiariosSankhya(
      env,
      filtros,
      usarFloat ? 'previsao' : emAberto
    );

    if (usarFloat) {
      return json({
        sucesso: true,
        origem: 'sankhya',
        inicio: filtros.inicio,
        fim: filtros.fim,
        considerarCarencia: true,
        unidadeValores: 'centavos',
        previsoes: movimentos
      }, 200, headers);
    }

    if (emAberto) {
      return json({
        sucesso: true,
        origem: 'sankhya',
        inicio: filtros.inicio,
        fim: filtros.fim,
        unidadeValores: 'centavos',
        previstos: movimentos.map(function (item) {
          return {
            contaId: item.contaId,
            data: item.data,
            titulos: item.quantidadeMovimentos,
            receberCentavos: item.entradasCentavos,
            pagarCentavos: item.saidasCentavos
          };
        })
      }, 200, headers);
    }

    const totaisPorConta = new Map();

    contasDisponiveis.forEach(function (conta) {
      if (!filtros.contas.includes(conta.id)) return;

      totaisPorConta.set(conta.id, {
        contaId: conta.id,
        descricao: conta.descricao,
        diasComMovimento: 0,
        quantidadeMovimentos: 0,
        entradasCentavos: 0,
        saidasCentavos: 0,
        diferencaCentavos: 0
      });
    });

    function somarInteiros(a, b) {
      const resultado = a + b;

      if (!Number.isSafeInteger(resultado)) {
        throw new Error('Total fora do limite permitido.');
      }

      return resultado;
    }

    movimentos.forEach(function (movimento) {
      const total = totaisPorConta.get(movimento.contaId);

      if (!total) {
        throw new Error('Conta inesperada na consulta.');
      }

      total.diasComMovimento += 1;

      total.quantidadeMovimentos = somarInteiros(
        total.quantidadeMovimentos,
        movimento.quantidadeMovimentos
      );

      total.entradasCentavos = somarInteiros(
        total.entradasCentavos,
        movimento.entradasCentavos
      );

      total.saidasCentavos = somarInteiros(
        total.saidasCentavos,
        movimento.saidasCentavos
      );

      total.diferencaCentavos = somarInteiros(
        total.entradasCentavos,
        -total.saidasCentavos
      );
    });

    return json({
      sucesso: true,
      origem: 'sankhya',
      inicio: filtros.inicio,
      fim: filtros.fim,
      unidadeValores: 'centavos',
      totaisPorConta: Array.from(totaisPorConta.values()),
      movimentos,
      aviso: 'Movimentação bancária por conta, incluindo transferências e movimentos conciliados e não conciliados. Esta consulta de conferência não aplica as opções de provisões, títulos baixados, carência ou conciliação do saldo inicial.'
    }, 200, headers);
  } catch {
    return json({
      error: 'Não foi possível consultar os movimentos bancários. Tente novamente.'
    }, 502, headers);
  }
}

      if (url.pathname === '/api/fluxo-caixa/saldo-inicial') {
  const headers = {
    'Cache-Control': 'no-store'
  };

  const permitido = await podeConsultarModulo(
    request,
    env,
    'FLUXO_CAIXA'
  );

  const podeVerDashboards = permitido
    ? await podeConsultarModulo(request, env, 'DASHBOARDS')
    : false;

  if (!permitido || !podeVerDashboards) {
    return json({
      error: 'Sem permissão para consultar o fluxo de caixa.'
    }, 403, headers);
  }

  if (request.method !== 'GET') {
    return json({
      error: 'Método não permitido.'
    }, 405, {
      ...headers,
      Allow: 'GET'
    });
  }

  let filtros;

  try {
    filtros = validarFiltrosFluxoCaixa(url.searchParams);
  } catch (erro) {
    return json({
      error: erro.status === 400
        ? erro.message
        : 'Não foi possível validar os filtros.'
    }, erro.status === 400 ? 400 : 500, headers);
  }

  try {
    const contasDisponiveis = await listarContasSankhya(env);

    const idsDisponiveis = new Set(
      contasDisponiveis.map(function (conta) {
        return conta.id;
      })
    );

    const possuiContaInvalida = filtros.contas.some(
      function (id) {
        return !idsDisponiveis.has(id);
      }
    );

    if (possuiContaInvalida) {
      return json({
        error: 'Uma das contas selecionadas não existe na lista atual.'
      }, 400, headers);
    }

    const contas = await consultarSaldoInicialSankhya(
      env,
      filtros
    );

    return json({
      sucesso: true,
      origem: 'sankhya',
      inicio: filtros.inicio,
      apenasSaldoInicialConciliado:
        filtros.apenasSaldoInicialConciliado,
      unidadeValores: 'centavos',
      contas,
      aviso: 'Saldo inicial registrado no sistema, antes dos movimentos da data inicial. Saldos de cartões não representam automaticamente dinheiro disponível.'
    }, 200, headers);
  } catch {
    return json({
      error: 'Não foi possível consultar os saldos iniciais. Verifique o período e a implantação das contas selecionadas ou tente novamente.'
    }, 502, headers);
  }
}

      if (url.pathname === '/api/fluxo-caixa/validar') {
  const headers = {
    'Cache-Control': 'no-store'
  };

  const permitido = await podeConsultarModulo(
    request,
    env,
    'FLUXO_CAIXA'
  );

  const podeVerDashboards = permitido
    ? await podeConsultarModulo(request, env, 'DASHBOARDS')
    : false;

  if (!permitido || !podeVerDashboards) {
    return json({
      error: 'Sem permissão para consultar o fluxo de caixa.'
    }, 403, headers);
  }

  if (request.method !== 'GET') {
    return json({
      error: 'Método não permitido.'
    }, 405, {
      ...headers,
      Allow: 'GET'
    });
  }

  let filtros;

  try {
    filtros = validarFiltrosFluxoCaixa(url.searchParams);
  } catch (erro) {
    return json({
      error: erro.status === 400
        ? erro.message
        : 'Não foi possível validar os filtros.'
    }, erro.status === 400 ? 400 : 500, headers);
  }

  let contasDisponiveis;

  try {
    contasDisponiveis = await listarContasSankhya(env);
  } catch {
    return json({
      error: 'Não foi possível conferir as contas no Sankhya. Tente novamente.'
    }, 502, headers);
  }

  const idsDisponiveis = new Set(
    contasDisponiveis.map(function (conta) {
      return conta.id;
    })
  );

  const possuiContaInvalida = filtros.contas.some(
    function (id) {
      return !idsDisponiveis.has(id);
    }
  );

  if (possuiContaInvalida) {
    return json({
      error: 'Uma das contas selecionadas não existe na lista atual. Atualize a lista e tente novamente.'
    }, 400, headers);
  }

  return json({
    sucesso: true,
    origem: 'sankhya',
    filtros,
    contas: contasDisponiveis.filter(function (conta) {
      return filtros.contas.includes(conta.id);
    }),
    aviso: 'Filtros validados. Nenhum saldo foi calculado.'
  }, 200, headers);
}

if (
  url.pathname === '/api/fluxo-caixa/contas' ||
  url.pathname === '/api/fluxo-caixa/omie/contas' ||
  url.pathname === '/api/fluxo-caixa/omie/saldo-inicial' ||
  url.pathname === '/api/fluxo-caixa/omie/em-aberto' ||
  url.pathname === '/api/fluxo-caixa/omie/baixados'
) {
  const cabecalhos = {
    'Cache-Control': 'no-store'
  };

  const permitido = await podeConsultarModulo(
    request,
    env,
    'FLUXO_CAIXA'
  );

  const podeVerDashboards = permitido
    ? await podeConsultarModulo(request, env, 'DASHBOARDS')
    : false;

  if (!permitido || !podeVerDashboards) {
    return json(
      { error: 'Sem permissão para consultar o Fluxo de Caixa.' },
      403,
      cabecalhos
    );
  }

  if (request.method !== 'GET') {
    return json(
      { error: 'Método não permitido.' },
      405,
      { ...cabecalhos, Allow: 'GET' }
    );
  }

        

  try {

    if (url.pathname === '/api/fluxo-caixa/omie/baixados') {
  const responder = (dados, status = 200) =>
    Response.json(dados, {
      status,
      headers: { 'Cache-Control': 'no-store' }
    });

  const conta = url.searchParams.get('conta') || '';
  const inicio = url.searchParams.get('inicio') || '';
  const fim = url.searchParams.get('fim') ?? inicio;

  function dataValida(texto) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(texto)) return false;
    const data = new Date(texto + 'T00:00:00Z');
    return !Number.isNaN(data.getTime()) &&
      data.toISOString().slice(0, 10) === texto;
  }

  if (conta !== '2893936489') {
    return responder({ erro: 'Selecione a conta Itaú do fluxo.' }, 400);
  }

  if (!dataValida(inicio) || !dataValida(fim) || fim < inicio) {
    return responder({ erro: 'Período de baixa inválido.' }, 400);
  }

  const chaveBaixados = JSON.stringify(['baixados-v1', conta, inicio, fim]);

  return comCacheExtratoFluxoOmie(env, chaveBaixados, async () => {

  const br = data => data.split('-').reverse().join('/');
  const vistos = new Set();
  const dias = new Map();
  let recebidoCentavos = 0;
  let pagoCentavos = 0;
  let totalEsperado = null;
  let paginasEsperadas = null;

  try {
    for (let pagina = 1; ; pagina++) {
      const resposta = await fetch(
        'https://app.omie.com.br/api/v1/financas/mf/',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            call: 'ListarMovimentos',
            app_key: env.OMIE_APP_KEY,
            app_secret: env.OMIE_APP_SECRET,
            param: [{
              nPagina: pagina,
              nRegPorPagina: 50,
              cTpLancamento: 'BX',
              nCodCC: Number(conta),
              dDtPagtoDe: br(inicio),
              dDtPagtoAte: br(fim)
            }]
          })
        }
      );

      const dados = await resposta.json().catch(() => null);

      if (!resposta.ok || dados?.faultcode || !Array.isArray(dados?.movimentos)) {
        const codigo = String(dados?.faultcode || 'sem código')
          .replace(/[^a-zA-Z0-9_.: -]/g, '').slice(0, 80);

        throw new Error(
          'Omie: falha na página ' + pagina +
          ' das baixas. HTTP ' + resposta.status + ', código ' + codigo + '.'
        );
      }

      if (
        pagina === 1 &&
        dados.nTotRegistros === 0 &&
        dados.movimentos.length === 0
      ) {
        break;
      }

      if (pagina === 1) {
        totalEsperado = dados.nTotRegistros;
        paginasEsperadas = dados.nTotPaginas;
      }

      if (
        !Number.isSafeInteger(totalEsperado) || totalEsperado < 1 ||
        !Number.isSafeInteger(paginasEsperadas) || paginasEsperadas < 1 ||
        dados.nTotRegistros !== totalEsperado ||
        dados.nTotPaginas !== paginasEsperadas ||
        dados.nPagina !== pagina ||
        dados.movimentos.length === 0
      ) {
        throw new Error('A lista de baixas mudou ou veio incompleta.');
      }

      for (const mov of dados.movimentos) {
        const d = mov?.detalhes;
        const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(d?.dDtPagamento || '');
        const dia = partes ? partes[3] + '-' + partes[2] + '-' + partes[1] : '';
      const baixaSemMovimento =
        (
          (
            d?.cNatureza === 'P' &&
            d.cGrupo === 'CONTA_CORRENTE_PAG' &&
            d.cStatus === 'PAGO'
          ) ||
          (
            d?.cNatureza === 'R' &&
            d.cGrupo === 'CONTA_CORRENTE_REC' &&
            d.cStatus === 'RECEBIDO'
          )
        ) &&
        d.nValorMovCC == null &&
        (d.nCodMovCC == null || d.nCodMovCC === 0) &&
        mov?.resumo?.nValPago === 0;

      const problemasBaixa = [];

      if (!d) {
        problemasBaixa.push('detalhes ausentes');
      } else {
        if (String(d.nCodCC) !== conta) {
          problemasBaixa.push('conta diferente da solicitada ou ausente');
        }

        if (!dataValida(dia)) {
          problemasBaixa.push('data de pagamento inválida ou ausente');
        } else if (dia < inicio || dia > fim) {
          problemasBaixa.push('data de pagamento fora do período');
        }

        if (!['R', 'P'].includes(d.cNatureza)) {
          const natureza = /^[A-Z]{1,8}$/.test(d.cNatureza || '')
            ? d.cNatureza
            : 'ausente ou inválida';
          problemasBaixa.push('natureza inesperada (' + natureza + ')');
        }

        if (!d.nCodBaixa) {
          problemasBaixa.push('código da baixa ausente');
        }

        if (!baixaSemMovimento && !Number.isFinite(d.nValorMovCC)) {
        const tipoValor = d.nValorMovCC === undefined
          ? 'ausente'
          : d.nValorMovCC === null
            ? 'nulo'
            : typeof d.nValorMovCC;

        problemasBaixa.push(
          'valor do movimento: ' + tipoValor +
          '; vínculo bancário: ' + (d.nCodMovCC ? 'sim' : 'não') +
          '; registro ' + (dados.movimentos.indexOf(mov) + 1) + ' da página'
        );
        } else if (d.nValorMovCC < 0) {
          problemasBaixa.push('valor do movimento negativo');
        }
      }

      if (problemasBaixa.length > 0) {
        throw new Error(
          'Baixa na página ' + pagina + ': ' + problemasBaixa.join('; ') + '.'
        );
      }

        const chave = d.cNatureza + ':' + d.nCodBaixa;
        if (vistos.has(chave)) {
          throw new Error('O Omie repetiu uma baixa. O total não foi calculado.');
        }
        vistos.add(chave);

        if (!dias.has(dia)) {
          dias.set(dia, {
            data: dia,
            quantidadeBaixas: 0,
            recebidoCentavos: 0,
            pagoCentavos: 0
          });
        }

        const linha = dias.get(dia);
        const valor = baixaSemMovimento
          ? 0
          : Math.round(d.nValorMovCC * 100);
          linha.quantidadeBaixas++;

        if (d.cNatureza === 'R') {
          linha.recebidoCentavos += valor;
          recebidoCentavos += valor;
        } else {
          linha.pagoCentavos += valor;
          pagoCentavos += valor;
        }
      }

      if (pagina === paginasEsperadas) {
        if (vistos.size !== totalEsperado) {
          throw new Error('A quantidade de baixas não confere com o total do Omie.');
        }
        break;
      }
    }

    return responder({
      sucesso: true,
      origem: 'omie',
      conta,
      inicio,
      fim,
      quantidadeBaixas: vistos.size,
      recebidoCentavos,
      pagoCentavos,
      liquidoCentavos: recebidoCentavos - pagoCentavos,
      porData: Array.from(dias.values()).sort((a, b) =>
        a.data.localeCompare(b.data)
      )
    });
  } catch (erro) {
    return responder({
      sucesso: false,
      erro: erro.message || 'Não foi possível consultar as baixas.'
    }, 502);
  }
  }, 'ListarMovimentos');
}
    
    if (url.pathname === '/api/fluxo-caixa/omie/em-aberto') {
  const responder = (dados, status = 200) =>
    Response.json(dados, {
      status,
      headers: { 'Cache-Control': 'no-store' }
    });

  const conta = url.searchParams.get('conta') || '';
  const inicio = url.searchParams.get('inicio') || '';
  const data = new Date(inicio + 'T00:00:00Z');

  if (conta !== '2893936489') {
    return responder({ erro: 'Selecione a conta Itaú do fluxo.' }, 400);
  }

  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(inicio) ||
    Number.isNaN(data.getTime()) ||
    data.toISOString().slice(0, 10) !== inicio
  ) {
    return responder({ erro: 'Data de previsão inválida.' }, 400);
  }

  const fim = url.searchParams.get('fim') ?? inicio;
  const dataFinal = new Date(fim + 'T00:00:00Z');

  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(fim) ||
    Number.isNaN(dataFinal.getTime()) ||
    dataFinal.toISOString().slice(0, 10) !== fim ||
    fim < inicio
  ) {
    return responder({ erro: 'Período de previsão inválido.' }, 400);
  }

  const inicioOmie = inicio.split('-').reverse().join('/');
  const fimOmie = fim.split('-').reverse().join('/');
  const porData = new Map();
  const incluirProvisoes = url.searchParams.get('provisoes') === '1';
  const receberPorVencimento = url.searchParams.get('carencia') === '0';

  async function consultarAbertosOmie(tipoLancamento, porVencimento = false) {
    const chave = JSON.stringify([
      'abertos-v1', conta, inicio, fim, tipoLancamento, porVencimento
    ]);

    const respostaCache = await comCacheExtratoFluxoOmie(env, chave, async () => {
      const filtroData = porVencimento
        ? { dDtVencDe: inicioOmie, dDtVencAte: fimOmie }
        : { dDtPrevDe: inicioOmie, dDtPrevAte: fimOmie };
      const natureza = tipoLancamento === 'CP' ? 'P' : 'R';
      const vistos = new Set();
      const titulos = [];
      let totalEsperado;
      let paginasEsperadas;

      for (let pagina = 1; ; pagina++) {
        const resposta = await fetch('https://app.omie.com.br/api/v1/financas/mf/', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            call: 'ListarMovimentos',
            app_key: env.OMIE_APP_KEY,
            app_secret: env.OMIE_APP_SECRET,
            param: [{
              nPagina: pagina,
              nRegPorPagina: 50,
              cTpLancamento: tipoLancamento,
              nCodCC: Number(conta),
              ...filtroData
            }]
          })
        });

        const dados = await resposta.json().catch(() => null);

        if (!resposta.ok || dados?.faultcode || !Array.isArray(dados?.movimentos)) {
          const codigo = String(dados?.faultcode || 'sem código')
            .replace(/[^a-zA-Z0-9_.: -]/g, '')
            .slice(0, 80);

          throw new Error(
            'Consulta de títulos ao Omie: HTTP ' + resposta.status +
            ', código ' + codigo + '.'
          );
        }

        if (pagina === 1 && dados.nTotRegistros === 0 && !dados.movimentos.length) {
          break;
        }

        if (pagina === 1) {
          totalEsperado = dados.nTotRegistros;
          paginasEsperadas = dados.nTotPaginas;
        }

        if (
          dados.nPagina !== pagina ||
          !Number.isSafeInteger(totalEsperado) || totalEsperado < 1 ||
          !Number.isSafeInteger(paginasEsperadas) || paginasEsperadas < pagina ||
          dados.nTotRegistros !== totalEsperado ||
          dados.nTotPaginas !== paginasEsperadas ||
          !dados.movimentos.length
        ) {
          throw new Error('O Omie retornou uma lista de títulos incompleta.');
        }

        for (const mov of dados.movimentos) {
          const d = mov?.detalhes;
          const r = mov?.resumo;
          const dataTitulo = porVencimento ? d?.dDtVenc : d?.dDtPrevisao;
          const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(dataTitulo || '');
          const dia = partes ? partes[3] + '-' + partes[2] + '-' + partes[1] : '';

          if (
            !d || String(d.nCodCC) !== conta ||
            !dia || dia < inicio || dia > fim ||
            d.cNatureza !== natureza || !d.nCodTitulo
          ) {
            throw new Error('Um título não corresponde aos filtros da consulta.');
          }

          const id = String(d.nCodTitulo);
          if (vistos.has(id)) {
            throw new Error('O Omie repetiu um título. O total não foi calculado.');
          }
          vistos.add(id);

          if (d.cStatus === 'CANCELADO' || r?.cLiquidado === 'S') continue;

          if (r?.cLiquidado !== 'N' || !Number.isFinite(r.nValAberto) || r.nValAberto < 0) {
            throw new Error('Um título veio sem saldo em aberto válido.');
          }

          const centavos = Math.round(r.nValAberto * 100);
          if (centavos > 0) {
            titulos.push([dia, centavos, d.cTipo === 'PROV']);
          }
        }

        if (pagina === paginasEsperadas) {
          if (vistos.size !== totalEsperado) {
            throw new Error('A quantidade de títulos mudou durante a consulta.');
          }
          break;
        }
      }

      return responder({ sucesso: true, titulos });
    }, 'ListarMovimentos');

    const dadosCache = await respostaCache.json();

    if (!respostaCache.ok || dadosCache.sucesso !== true) {
      throw new Error(dadosCache.erro || 'Não foi possível consultar os títulos.');
    }

    const grupo = { total: 0, quantidade: 0 };
    const ehPagamento = tipoLancamento === 'CP';

    for (const [dia, centavos, provisao] of dadosCache.titulos) {
      if (provisao && !incluirProvisoes) continue;

      grupo.total += centavos;
      grupo.quantidade++;

      if (!porData.has(dia)) {
        porData.set(dia, {
          data: dia,
          receberCentavos: 0,
          pagarCentavos: 0,
          titulosReceber: 0,
          titulosPagar: 0
        });
      }

      const linha = porData.get(dia);
      if (ehPagamento) {
        linha.pagarCentavos += centavos;
        linha.titulosPagar++;
      } else {
        linha.receberCentavos += centavos;
        linha.titulosReceber++;
      }
    }

    return grupo;
  }

  try {
       const receber = await consultarAbertosOmie('CR', receberPorVencimento);
    const pagar = await consultarAbertosOmie('CP');

    return responder({
      sucesso: true,
      origem: 'omie',
      conta,
      inicio,
      fim,
      porData: Array.from(porData.values()).sort((a, b) =>
        a.data.localeCompare(b.data)
      ),
      receberCentavos: receber.total,
      pagarCentavos: pagar.total,
      titulosReceber: receber.quantidade,
      titulosPagar: pagar.quantidade
    });
  } catch (erro) {
    return responder({
      sucesso: false,
      erro: erro.message || 'Falha ao consultar os títulos em aberto.'
    }, 502);
  }
}
    if (url.pathname === '/api/fluxo-caixa/omie/saldo-inicial') {
  const responder = (dados, status = 200) =>
    Response.json(dados, {
      status,
      headers: { 'Cache-Control': 'no-store' }
    });

  const conta = url.searchParams.get('conta') || '';
  const inicio = url.searchParams.get('inicio') || '';

  if (conta !== '2893936489') {
    return responder({ erro: 'Selecione a conta Itaú do fluxo.' }, 400);
  }

  const data = new Date(inicio + 'T00:00:00Z');
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(inicio) ||
    Number.isNaN(data.getTime()) ||
    data.toISOString().slice(0, 10) !== inicio
  ) {
    return responder({ erro: 'Data inicial inválida.' }, 400);
  }

  const baseConciliada = url.searchParams.get('baseConciliada') === '1';
  const comRealizado = url.searchParams.get('realizado') === '1';

  const chaveExtrato = JSON.stringify([
    'extrato-v1',
    conta,
    inicio,
    baseConciliada ? 'conciliado' : comRealizado ? 'realizado' : 'saldo',
    !baseConciliada && comRealizado ? (url.searchParams.get('fim') ?? inicio) : inicio
  ]);

  return comCacheExtratoFluxoOmie(env, chaveExtrato, async () => {
    if (baseConciliada) {
    const diaAnterior = new Date(data.getTime());
    diaAnterior.setUTCDate(diaAnterior.getUTCDate() - 1);

    const dataBase = diaAnterior.toISOString().slice(0, 10);
    const dataBaseOmie = dataBase.split('-').reverse().join('/');

    try {
      const resposta = await fetch(
        'https://app.omie.com.br/api/v1/financas/extrato/',
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            call: 'ListarExtrato',
            app_key: env.OMIE_APP_KEY,
            app_secret: env.OMIE_APP_SECRET,
            param: [{
              nCodCC: Number(conta),
              dPeriodoInicial: dataBaseOmie,
              dPeriodoFinal: dataBaseOmie,
              cExibirApenasSaldo: 'S'
            }]
          })
        }
      );

      const dados = await resposta.json();

      if (
        !resposta.ok ||
        String(dados?.nCodCC) !== conta ||
        dados.dPeriodoInicial !== dataBaseOmie ||
        dados.dPeriodoFinal !== dataBaseOmie ||
        !Number.isFinite(dados.nSaldoConciliado)
      ) {
        return responder({
          sucesso: false,
          erro: 'O Omie não confirmou o saldo conciliado do dia anterior.'
        }, 502);
      }

      return responder({
        sucesso: true,
        origem: 'omie',
        conta,
        inicio,
        dataBase,
        unidadeValores: 'centavos',
        saldoInicialConciliadoCentavos: Math.round(dados.nSaldoConciliado * 100)
      });
    } catch {
      return responder({
        sucesso: false,
        erro: 'Não foi possível consultar o saldo conciliado no Omie.'
      }, 502);
    }
  }

  const dataOmie = inicio.split('-').reverse().join('/');

        const incluirRealizado = url.searchParams.get('realizado') === '1';
  const fimExtrato = incluirRealizado
    ? (url.searchParams.get('fim') ?? inicio)
    : inicio;
  const dataFimExtrato = new Date(fimExtrato + 'T00:00:00Z');

  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(fimExtrato) ||
    Number.isNaN(dataFimExtrato.getTime()) ||
    dataFimExtrato.toISOString().slice(0, 10) !== fimExtrato ||
    fimExtrato < inicio
  ) {
    return responder({ erro: 'Período do extrato inválido.' }, 400);
  }

  const fimExtratoOmie = fimExtrato.split('-').reverse().join('/');

  try {
    const resposta = await fetch(
      'https://app.omie.com.br/api/v1/financas/extrato/',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          call: 'ListarExtrato',
          app_key: env.OMIE_APP_KEY,
          app_secret: env.OMIE_APP_SECRET,
          param: [{
            nCodCC: Number(conta),
            dPeriodoInicial: dataOmie,
            dPeriodoFinal: fimExtratoOmie,
            cExibirApenasSaldo: incluirRealizado ? 'N' : 'S'
          }]
        })
      }
    );

    const dados = await resposta.json();

    if (
      !resposta.ok ||
      String(dados?.nCodCC) !== conta ||
      !Number.isFinite(dados?.nSaldoAnterior)
    ) {
      return responder({
        sucesso: false,
        erro: 'O Omie não confirmou o saldo anterior desta conta.',
        statusOmie: resposta.status,
        codigoOmie: dados?.faultcode ?? null
      }, 502);
    }
    if (incluirRealizado) {
      if (
        dados.dPeriodoInicial !== dataOmie ||
        dados.dPeriodoFinal !== fimExtratoOmie ||
        !Array.isArray(dados.listaMovimentos)
      ) {
        return responder({
          erro: 'O Omie não confirmou os movimentos do período solicitado.'
        }, 502);
      }

      const saldoInicialCentavos = Math.round(dados.nSaldoAnterior * 100);
      const dias = new Map();
      let saldoAnterior = saldoInicialCentavos;
      let entradasCentavos = 0;
      let saidasCentavos = 0;
      let quantidadeMovimentos = 0;
      let ultimaData = '';
      let saldoPrevistoFinalCentavos = null;

      for (const [indice, mov] of dados.listaMovimentos.entries()) {

        if (
          indice === 0 &&
          mov?.cDesCliente === 'SALDO ANTERIOR' &&
          mov.nValorDocumento === 0 &&
          Number.isFinite(mov.nSaldo) &&
          Math.round(mov.nSaldo * 100) === saldoInicialCentavos
        ) {
          continue;
        }

        const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(
          mov?.dDataLancamento || ''
        );
        const dia = partes ? partes[3] + '-' + partes[2] + '-' + partes[1] : '';

        if (
          !dia || dia < inicio || dia > fimExtrato || dia < ultimaData ||
          !Number.isFinite(mov.nSaldo) ||
          !Number.isFinite(mov.nValorDocumento)
        ) {
          return responder({
            erro: 'O extrato contém uma linha inválida ou fora de ordem.'
          }, 502);
        }

        if (!dias.has(dia)) {
          dias.set(dia, {
            data: dia,
            entradasCentavos: 0,
            saidasCentavos: 0,
            quantidadeMovimentos: 0,
            saldoRealizadoCentavos: saldoAnterior,
            saldoPrevistoCentavos: null
          });
        }

        const linha = dias.get(dia);
        const saldoLinha = Math.round(mov.nSaldo * 100);
        const variacao = saldoLinha - saldoAnterior;
        const valorDocumento = Math.round(mov.nValorDocumento * 100);

        if (variacao !== 0) {
          if (variacao !== valorDocumento) {
            return responder({
              erro: 'A variação do saldo não confere com o movimento de ' +
                mov.dDataLancamento + '.'
            }, 502);
          }

          if (variacao > 0) {
            linha.entradasCentavos += variacao;
            entradasCentavos += variacao;
          } else {
            linha.saidasCentavos -= variacao;
            saidasCentavos -= variacao;
          }

          linha.quantidadeMovimentos++;
          quantidadeMovimentos++;
        }

        linha.saldoRealizadoCentavos = saldoLinha;
        linha.saldoPrevistoCentavos = Number.isFinite(mov.nSaldoPrev)
          ? Math.round(mov.nSaldoPrev * 100)
          : null;

        saldoAnterior = saldoLinha;
        saldoPrevistoFinalCentavos = linha.saldoPrevistoCentavos;
        ultimaData = dia;
      }

      return responder({
        sucesso: true,
        origem: 'omie',
        conta,
        inicio,
        fim: fimExtrato,
        saldoInicialCentavos,
        entradasCentavos,
        saidasCentavos,
        diferencaCentavos: entradasCentavos - saidasCentavos,
        saldoFinalCentavos: saldoAnterior,
        saldoPrevistoFinalCentavos,
        quantidadeMovimentos,
        porData: Array.from(dias.values())
      });
    }

    return responder({
      sucesso: true,
      origem: 'omie',
      conta,
      inicio,
      saldoInicialCentavos: Math.round(dados.nSaldoAnterior * 100)
    });
  } catch {
    return responder({
      sucesso: false,
      erro: 'Não foi possível ler o extrato do Omie.'
    }, 502);
  }
  });
}
    if (url.pathname === '/api/fluxo-caixa/omie/contas') {
  const responder = (dados, status = 200) =>
    Response.json(dados, {
      status,
      headers: { 'Cache-Control': 'no-store' }
    });

  if (!env.OMIE_APP_KEY || !env.OMIE_APP_SECRET) {
    return responder({
      sucesso: false,
      erro: 'O portal não encontrou as credenciais do Omie neste ambiente.'
    }, 503);
  }

  try {
    const resposta = await fetch(
      'https://app.omie.com.br/api/v1/geral/contacorrente/',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          call: 'ListarContasCorrentes',
          app_key: env.OMIE_APP_KEY,
          app_secret: env.OMIE_APP_SECRET,
          param: [{ pagina: 1, registros_por_pagina: 100 }]
        })
      }
    );

    const dados = await resposta.json();

    if (!resposta.ok || !Array.isArray(dados?.ListarContasCorrentes)) {
      return responder({
        sucesso: false,
        erro: 'O Omie não retornou a lista de contas.',
        statusOmie: resposta.status,
        codigoOmie: dados?.faultcode ?? null
      }, 502);
    }

    return responder({
      sucesso: true,
      origem: 'omie',
      pagina: 1,
      totalPaginas: dados.total_de_paginas,
      contas: dados.ListarContasCorrentes.map(conta => ({
        id: String(conta.nCodCC),
        descricao: conta.descricao,
        banco: conta.codigo_banco,
        ativa: conta.inativo !== 'S',
        exibirNoFluxo: conta.nao_fluxo !== 'S'
      }))
    });
  } catch {
    return responder({
      sucesso: false,
      erro: 'Não foi possível ler a resposta do Omie.'
    }, 502);
  }
}
    const contas = await listarContasSankhya(env);

    return json(
      {
        origem: 'sankhya',
        contas: contas
      },
      200,
      cabecalhos
    );
  } catch (erro) {
    const status = erro.status === 503 ? 503 : 502;

    return json(
      {
        error: status === 503
          ? 'A integração com o Sankhya não está configurada.'
          : 'Não foi possível carregar a lista completa de contas.'
      },
      status,
      cabecalhos
    );
  }
}

      if (url.pathname === '/fluxo-caixa') {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'FLUXO_CAIXA'
  );

  const podeVerDashboards = permitido
    ? await podeConsultarModulo(request, env, 'DASHBOARDS')
    : false;

  if (!permitido || !podeVerDashboards) {
    return redirectToPortal();
  }

  if (request.method !== 'GET') {
    return json(
      { error: 'Método não permitido.' },
      405,
      { Allow: 'GET' }
    );
  }

  return fluxoCaixaPage();
}
      
 if (url.pathname === '/dashboards' && request.method === 'GET') {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return redirectToPortal();
  }

      const [
      podeVerRentabilidade,
      podeVerVendas,
      podeVerDevolucoes,
      podeVerBsc,
      podeVerFluxoCaixa
    ] = await Promise.all([
      podeConsultarModulo(
        request,
        env,
        'DASHBOARD_RENTABILIDADE'
      ),
      podeConsultarModulo(
        request,
        env,
        'DASHBOARD_VENDAS'
      ),
      podeConsultarModulo(
        request,
        env,
        'DEVOLUCOES'
      ),
      podeConsultarModulo(
        request,
        env,
        'BSC_COMERCIAL'
      ),
      podeConsultarModulo(
        request,
        env,
        'FLUXO_CAIXA'
      )
    ]);

    return dashboardsPage({
      podeVerRentabilidade,
      podeVerVendas,
      podeVerDevolucoes,
      podeVerBsc,
      podeVerFluxoCaixa
    });
}

 if (
  url.pathname === '/contratos-rede' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARD_RENTABILIDADE'
  );

  if (!permitido) {
    return redirectToPortal();
  }

  return contratosRedePage();
}

if (url.pathname === '/dashboard-rentabilidade' && request.method === 'GET') {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARD_RENTABILIDADE'
  );

  if (!permitido) {
    return redirectToPortal();
  }

  return dashboardRentabilidadePage();
}

      if (
  ['/dre', '/dre/competencia', '/dre/caixa'].includes(url.pathname) &&
  request.method === 'GET'
) {
  const acesso = await obterAcessoModulo(
    request,
    env,
    'DRE'
  );

  if (!acesso?.permissions.view) {
    return redirectToPortal();
  }

  if (url.pathname === '/dre') return dreInicioPage();
  return drePage({
  regime: url.pathname === '/dre/caixa' ? 'caixa' : 'competencia',
  podeAlterar: acesso.permissions?.update === true || Number(acesso.permissions?.update) === 1
});
}

if (
  url.pathname === '/dashboard-vendas/metas' &&
  request.method === 'GET'
) {
  const acesso = await obterAcessoModulo(
    request,
    env,
    'DASHBOARD_VENDAS'
  );

  if (!acesso?.permissions.view) {
    return redirectToPortal();
  }

  const vendedorVinculado = await obterVendedorVinculado(
  env,
  acesso.session.user_id
);

if (vendedorVinculado) {
  return redirectToPortal();
}

  return metasVendasPage({
    podeEditar: !!acesso.permissions.update
  });
}

      if (url.pathname === '/api/dre/competencia/classificacao') {
  if (request.method !== 'POST') {
    return json({ error: 'Método não permitido.' }, 405, { Allow: 'POST' });
  }

  const acesso = await obterAcessoModulo(request, env, 'DRE');

  const podeAlterar = Number(acesso?.permissions?.update) === 1;

  if (!acesso?.session || Number(acesso.permissions?.view) !== 1 || !podeAlterar) {
    return json({ error: 'Sem permissão para alterar categorias da DRE.' }, 403);
  }

  if (request.headers.get('origin') !== url.origin) {
    return json({ error: 'Origem da solicitação não autorizada.' }, 403);
  }

  const tipo = (request.headers.get('content-type') || '')
    .split(';')[0].trim().toLowerCase();

  if (tipo !== 'application/json') {
    return json({ error: 'Envie os dados no formato JSON.' }, 415);
  }

  let dados;
  try {
    dados = await request.json();
  } catch {
    return json({ error: 'JSON inválido.' }, 400);
  }

  try {
    const resultado = await salvarClassificacaoCompetencia(
      env, acesso, dados
    );

    if (resultado.error) {
      return json({ error: resultado.error }, resultado.status);
    }

    return json(resultado);
  } catch {
    return json({ error: 'Não foi possível salvar a classificação.' }, 500);
  }
}

      if (
  url.pathname === '/api/dre' &&
  request.method === 'GET'
) {
        
  const acesso = await obterAcessoModulo(
    request,
    env,
    'DRE'
  );

  if (!acesso?.permissions.view) {
    return json({
      error: 'Acesso não autorizado.'
    }, 403);
  }

  try {
    const resultado = await listarDre(
      request,
      env
    );

    if (resultado.error) {
      return json(
        { error: resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    console.error(
      'Erro ao carregar a DRE:',
      error
    );

    return json({
      error: error.message ||
        'Não foi possível carregar a DRE.'
    }, 502);
  }
}

if (
  ['/api/dre/caixa', '/api/dre/caixa/auditoria'].includes(url.pathname) &&
  request.method === 'GET'
) {
  const acesso = await obterAcessoModulo(request, env, 'DRE');
  if (!acesso?.permissions.view) return json({ error: 'Acesso não autorizado.' }, 403);
  try {
    const consultar = url.pathname.endsWith('/auditoria') ? listarAuditoriaDreCaixa : listarDreCaixa;
    return json(await consultar(request, env));
  } catch (error) {
    console.error('Erro ao consultar DRE Caixa:', error);
    return json({ error: error.message || 'Não foi possível consultar o DRE Caixa.' }, error.status || 502);
  }
}

if (
  url.pathname === '/api/dre/auditoria' &&
  request.method === 'GET'
) {
  const acesso = await obterAcessoModulo(
    request,
    env,
    'DRE'
  );

  if (!acesso?.permissions.view) {
    return json({
      error: 'Acesso não autorizado.'
    }, 403);
  }

  try {
    const resultado = await listarAuditoriaDre(
      request,
      env
    );

    if (resultado.error) {
      return json(
        { error: resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    console.error(
      'Erro ao carregar a auditoria da DRE:',
      error
    );

    return json({
      error: error.message ||
        'Não foi possível carregar os lançamentos.'
    }, 502);
  }
}

if (url.pathname === '/api/vendas/metas-painel') {
  const acesso = await obterAcessoModulo(
    request,
    env,
    'DASHBOARD_VENDAS'
  );

  if (!acesso?.permissions.view) {
    return json({
      error: 'Acesso não autorizado.'
    }, 403);
  }

  const vendedorVinculado = await obterVendedorVinculado(
  env,
  acesso.session.user_id
);

if (vendedorVinculado) {
  return json({
    error: 'Vendedores não podem consultar ou alterar metas.'
  }, 403);
}

  if (
    request.method === 'PUT' &&
    !acesso.permissions.update
  ) {
    return json({
      error: 'É necessário o acesso Alterar em Monitoramento de vendas.'
    }, 403);
  }

  try {
    if (request.method === 'GET') {
      const cadastro = await carregarCadastroMetasPainel(env);

      return json({
        ...cadastro,
        podeEditar: !!acesso.permissions.update
      });
    }

    if (request.method === 'PUT') {
      const dados = await bodyAsJson(request);

      const resultado = await salvarMetasPainel(
        env,
        dados,
        acesso.session.username
      );

      return json(
        resultado,
        resultado.status || 200
      );
    }

    return json({
      error: 'Método não permitido.'
    }, 405);

  } catch (erro) {
    return json({
      error: erro.message || 'Não foi possível processar as metas.'
    }, 500);
  }
}

      if (
  url.pathname === '/dashboard-vendas/vendedores' &&
  request.method === 'GET'
) {
  const acesso = await obterAcessoModulo(
    request,
    env,
    'DASHBOARD_VENDAS'
  );

  if (!acesso?.permissions?.view) {
    return new Response('Acesso não autorizado.', { status: 403 });
  }

  return dashboardVendedoresPage();
}

if (url.pathname === '/dashboard-vendas' && request.method === 'GET') {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARD_VENDAS'
  );

  if (!permitido) {
    return redirectToPortal();
  }

  return dashboardVendasPage();
}

            if (
  url.pathname === '/dashboard-bsc' ||
  url.pathname.startsWith('/api/bsc/')
) {
  const podeAcessarBsc = await podeConsultarModulo(
    request,
    env,
    'BSC_COMERCIAL'
  );

  if (!podeAcessarBsc) {
    if (url.pathname.startsWith('/api/bsc/')) {
      return json({
        error: 'Você não possui permissão para consultar a BSC Comercial.'
      }, 403);
    }

    return redirectToPortal();
  }
}

if (url.pathname === '/dashboard-bsc' && request.method === 'GET') {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return redirectToPortal();
  }

  return bscComercialPage();
}

if (
  url.pathname === '/api/bsc/volume-produto' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return json({ error:'Acesso não autorizado.' }, 403);
  }

  try {
    const resultado = await listarBscVolumeProduto(request, env);

    if (resultado.error) {
      return json(
        { error:resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    console.error('Falha no BSC - volume por produto:', error);

    return json({
      error:error.message || 'Não foi possível consultar o BSC.'
    }, 502);
  }
}

      if (
  url.pathname === '/api/bsc/devolucoes-volume' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return json({ error:'Acesso não autorizado.' }, 403);
  }

  try {
    const resultado = await listarBscDevolucoesVolume(request, env);

    if (resultado.error) {
      return json(
        { error:resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    console.error('Falha no BSC - devoluções por produto:', error);

    return json({
      error:error.message || 'Não foi possível consultar as devoluções.'
    }, 502);
  }
}

      if (
  url.pathname === '/api/bsc/financeiro-produto' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return json({ error:'Acesso não autorizado.' }, 403);
  }

  try {
    const resultado = await listarBscFinanceiroProduto(request, env);

    if (resultado.error) {
      return json(
        { error:resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    return json({
      error:error.message ||
        'Não foi possível consultar o financeiro por produto.'
    }, 502);
  }
}

if (
  url.pathname === '/api/bsc/devolucoes-financeiro-produto' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return json({ error:'Acesso não autorizado.' }, 403);
  }

  try {
    const resultado = await listarBscDevolucoesFinanceiroProduto(
      request,
      env
    );

    if (resultado.error) {
      return json(
        { error:resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    return json({
      error:error.message ||
        'Não foi possível consultar as devoluções financeiras.'
    }, 502);
  }
}

      if (
  url.pathname === '/api/bsc/financeiro-cliente' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return json({ error:'Acesso não autorizado.' }, 403);
  }

  try {
    const resultado = await listarBscFinanceiroCliente(request, env);

    if (resultado.error) {
      return json(
        { error:resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    return json({
      error:error.message ||
        'Não foi possível consultar o financeiro por cliente.'
    }, 502);
  }
}

if (
  url.pathname === '/api/bsc/devolucoes-financeiro-cliente' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return json({ error:'Acesso não autorizado.' }, 403);
  }

  try {
    const resultado =
      await listarBscDevolucoesFinanceiroCliente(request, env);

    if (resultado.error) {
      return json(
        { error:resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    return json({
      error:error.message ||
        'Não foi possível consultar as devoluções por cliente.'
    }, 502);
  }
}

            if (
  url.pathname === '/api/bsc/financeiro-praca' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return json({ error:'Acesso não autorizado.' }, 403);
  }

  try {
    const resultado = await listarBscFinanceiroPraca(request, env);

    if (resultado.error) {
      return json(
        { error:resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    return json({
      error:error.message ||
        'Não foi possível consultar o financeiro por praça.'
    }, 502);
  }
}

if (
  url.pathname === '/api/bsc/devolucoes-financeiro-praca' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return json({ error:'Acesso não autorizado.' }, 403);
  }

  try {
    const resultado =
      await listarBscDevolucoesFinanceiroPraca(request, env);

    if (resultado.error) {
      return json(
        { error:resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    return json({
      error:error.message ||
        'Não foi possível consultar as devoluções por praça.'
    }, 502);
  }
}

            if (
  url.pathname === '/api/bsc/financeiro-vendedor' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return json({ error:'Acesso não autorizado.' }, 403);
  }

  try {
    const resultado = await listarBscFinanceiroVendedor(
      request,
      env
    );

    if (resultado.error) {
      return json(
        { error:resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    return json({
      error:error.message ||
        'Não foi possível consultar o financeiro por vendedor.'
    }, 502);
  }
}

if (
  url.pathname === '/api/bsc/devolucoes-financeiro-vendedor' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return json({ error:'Acesso não autorizado.' }, 403);
  }

  try {
    const resultado =
      await listarBscDevolucoesFinanceiroVendedor(
        request,
        env
      );

    if (resultado.error) {
      return json(
        { error:resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    return json({
      error:error.message ||
        'Não foi possível consultar as devoluções por vendedor.'
    }, 502);
  }
}

     if (
  url.pathname === '/api/bsc/positivacao-produto' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return json({ error:'Acesso não autorizado.' }, 403);
  }

  try {
    const resultado = await listarBscPositivacaoProduto(
      request,
      env
    );

    if (resultado.error) {
      return json(
        { error:resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    return json({
      error:error.message ||
        'Não foi possível consultar a positivação por produto.'
    }, 502);
  }
}
            
            if (
  url.pathname === '/api/bsc/vendedor-produto' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARDS'
  );

  if (!permitido) {
    return json({ error:'Acesso não autorizado.' }, 403);
  }

  try {
    const resultado = await listarBscVendedorPorProduto(
      request,
      env
    );

    if (resultado.error) {
      return json(
        { error:resultado.error },
        resultado.status || 400
      );
    }

    return json(resultado);
  } catch (error) {
    return json({
      error:error.message ||
        'Não foi possível consultar o vendedor por produto.'
    }, 502);
  }
}
      
if (
  url.pathname === '/api/vendas/monitoramento' &&
  request.method === 'GET'
) {
  const acesso = await obterAcessoModulo(
  request,
  env,
  'DASHBOARD_VENDAS'
);

if (!acesso?.permissions.view) {
  return json({ error: 'Acesso não autorizado.' }, 403);
}

  try {
  const podeVerTodosValores = [
  'Administrador',
  'Gestor'
].includes(acesso.session.role);

const vendedorVinculado = podeVerTodosValores
  ? ''
  : await obterVendedorVinculado(
      env,
      acesso.session.user_id
    );

if (!podeVerTodosValores && !vendedorVinculado) {
  return json({
    error: 'Seu usuário não possui um vendedor vinculado.'
  }, 403);
}

      if (url.searchParams.get('origem') === 'omie') {
    const teste = await testarFaturamentoVendasOmie(
      request,
      env,
      vendedorVinculado
    );

    if (teste.error) {
      return json({ error: teste.error }, teste.status || 400);
    }

    return json(teste);
  }

  const resultado = await listarMonitoramentoVendasSankhya(
    request,
    env,
    vendedorVinculado
  );

  if (resultado.error) {
    return json(
      { error: resultado.error },
      resultado.status || 400
    );
  }

  return json({
    ...resultado,
    podeEditarMetas:
      !!acesso.permissions.update && !vendedorVinculado, 
    vendedorBloqueado: Boolean(vendedorVinculado)
  });
  } catch (error) {
    console.error('Falha no monitoramento de vendas:', error);

    return json({
      error:
        error.message ||
        'Não foi possível consultar as vendas no Sankhya.'
    }, 502);
  }
}

if (
  url.pathname === '/api/vendas/metas' &&
  request.method === 'PUT'
) {
  const session = await getSession(request, env);

  if (!session || session.role !== 'Administrador') {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  const resultado = await salvarMetaVendedor(
    env,
    await bodyAsJson(request)
  );

  if (resultado.error) {
    return json(
      { error: resultado.error },
      resultado.status || 400
    );
  }

  await writeAudit(
    env,
    session.username,
    'META_VENDEDOR_ATUALIZADA',
    'Vendedor: ' +
      resultado.vendedor +
      ' | Meta: R$ ' +
      resultado.meta
  );

  return json({
    meta: resultado
  });
}

if (
  url.pathname === '/api/vendas/meta-empresa' &&
  request.method === 'PUT'
) {
  const session = await getSession(request, env);

  if (!session || session.role !== 'Administrador') {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  const dados = await bodyAsJson(request);

  const resultado = await salvarMetaEmpresaVendas(
    env,
    dados.meta
  );

  if (resultado.error) {
    return json(
      { error: resultado.error },
      resultado.status || 400
    );
  }

  await writeAudit(
    env,
    session.username,
    'META_EMPRESA_VENDAS_ATUALIZADA',
    'Meta total: R$ ' + resultado.meta
  );

  return json(resultado);
}

if (
  url.pathname === '/api/vendas/metas-produtos' &&
  request.method === 'PUT'
) {
  const session = await getSession(request, env);

  if (!session || session.role !== 'Administrador') {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  const resultado = await salvarMetaProduto(
    env,
    await bodyAsJson(request)
  );

  if (resultado.error) {
    return json(
      { error: resultado.error },
      resultado.status || 400
    );
  }

  await writeAudit(
    env,
    session.username,
    'META_PRODUTO_ATUALIZADA',
    'Produto: ' +
      resultado.produto +
      ' | Meta: R$ ' +
      resultado.meta
  );

  return json({
    meta: resultado
  });
}

if (url.pathname === '/rentabilidade-sku' && request.method === 'GET') {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'RENTABILIDADE_SKU'
  );

  if (!permitido) {
    return redirectToPortal();
  }

  return rentabilidadeSkuPage();
}

if (
  url.pathname === '/api/rentabilidade/meta-faturamento' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARD_RENTABILIDADE'
  );

  if (!permitido) {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  return json({
    metaFaturamento: await carregarMetaFaturamento(env)
  });
}
if (
  url.pathname === '/api/rentabilidade/meta-faturamento' &&
  request.method === 'PUT'
) {
  const session = await getSession(request, env);

  if (!session || session.role !== 'Administrador') {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  const dados = await bodyAsJson(request);

  const resultado = await salvarMetaFaturamento(
    env,
    dados.metaFaturamento
  );

  if (resultado.error) {
    return json(
      { error: resultado.error },
      resultado.status || 400
    );
  }

  await writeAudit(
    env,
    session.username,
    'META_FATURAMENTO_ATUALIZADA',
    'Nova meta: R$ ' + resultado.metaFaturamento
  );

  return json({
    metaFaturamento: resultado.metaFaturamento
  });
}     

if (url.pathname === '/api/rentabilidade/sku' && request.method === 'GET') {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'RENTABILIDADE_SKU'
  );

  if (!permitido) {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  const session = await getSession(request, env);

  return listarRentabilidadeSkuOmie(request, env, session);
}

      if (url.pathname === '/margem-rede' && request.method === 'GET') {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'MARGEM_REDE'
  );

  if (!permitido) {
    return redirectToPortal();
  }

  return margemRedePage();
}

      
if (
  url.pathname === '/api/rentabilidade/evolucao-salva' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARD_RENTABILIDADE'
  );

  if (!permitido) {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  return lerEvolucaoSalva(env);
}

if (
  url.pathname === '/api/rentabilidade/dashboard' &&
  request.method === 'GET'
) {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'DASHBOARD_RENTABILIDADE'
  );

  if (!permitido) {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  const session = await getSession(request, env);

  if (!session) {
    return json({ error: 'Sessão não encontrada.' }, 401);
  }

    if (url.searchParams.get('parte') === 'frete') {
    const inicio = url.searchParams.get('inicio') || '';
    const fim = url.searchParams.get('fim') || '';

    const dataValida = valor => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(valor)) return false;
      const data = new Date(valor + 'T00:00:00Z');
      return Number.isFinite(data.getTime()) &&
        data.toISOString().slice(0, 10) === valor;
    };

    if (!dataValida(inicio) || !dataValida(fim) || inicio > fim) {
      return json({ erro: 'Informe um período válido para o frete.' }, 400);
    }

    return comCacheExtratoFluxoOmie(
      env,
      JSON.stringify(['frete-rentabilidade-v2-pagos', inicio, fim]),
      async () => {
        try {
          const freteTotal = await consultarFreteTotalOmie(env, inicio, fim);
          return json({ sucesso: true, freteTotal });
        } catch (erro) {
          console.error('Falha no Frete Total:', erro.message);
          return json({ sucesso: false, erro: 'Frete Total indisponível.' }, 502);
        }
      },
      'FreteRentabilidade'
    );
  }

  return consultarDashboardCache(
    request,
    env,
    () => listarMargemRedeOmie(
      request,
      env,
      session,
      comporRedesDashboard
    )
  );
}


if (
  url.pathname === '/api/rentabilidade/margem-rede' &&
  request.method === 'GET'
) {
  const podeVerDashboard = await podeConsultarModulo(
    request,
    env,
    'DASHBOARD_RENTABILIDADE'
  );

  const podeVerMargemRede = await podeConsultarModulo(
    request,
    env,
    'MARGEM_REDE'
  );

  if (!podeVerDashboard && !podeVerMargemRede) {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  const session = await getSession(request, env);

  return listarMargemRedeOmie(request, env, session);
}

      if (url.pathname === '/api/investimentos' && request.method === 'GET') {
  const acesso = await obterAcessoModulo(
  request,
  env,
  'INVESTIMENTOS'
);

if (!acesso?.permissions.view) {
  return json({ error: 'Acesso não autorizado.' }, 403);
}

  try {
    const investimentos = await listarTodosInvestimentos(env);

    return json({
      investimentos,
      permissoes: {
        criar: !!acesso.permissions.create,
        editar: !!acesso.permissions.update,
        excluir: !!acesso.permissions.delete
      }
    });
  } catch (error) {
    return json(
      {
        error: error.message ||
          'Não foi possível carregar os investimentos.'
      },
      500
    );
  }
}

      if (url.pathname === '/api/investimentos' && request.method === 'PUT') {
  const acesso = await obterAcessoModulo(request, env, 'INVESTIMENTOS');

  if (!acesso?.permissions.view || !acesso.permissions.update) {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  try {
    const dados = await bodyAsJson(request);
    const resultado = await atualizarInvestimentosEmLote(env, dados?.itens);

    if (resultado.error) {
      return json({ error: resultado.error }, resultado.status);
    }

    await writeAudit(
      env,
      acesso.session.username,
      'INVESTIMENTO_EDITADO',
      'Quantidade: ' + resultado.totalAtualizado +
      ' | IDs: ' + dados.itens.map(item => item.id).join(', ')
    );

    return json({ ok: true, totalAtualizado: resultado.totalAtualizado });
  } catch (erro) {
    return json({ error: erro.message || 'Não foi possível salvar os investimentos.' }, 500);
  }
}

      const investimentoMatch = url.pathname.match(
  /^\/api\/investimentos\/([^/]+)$/
);

if (investimentoMatch && request.method === 'DELETE') {
  const acesso = await obterAcessoModulo(
  request,
  env,
  'INVESTIMENTOS'
);

if (!acesso?.permissions.delete) {
  return json({ error: 'Acesso não autorizado.' }, 403);
}

const session = acesso.session;

  const resultado = await excluirInvestimento(
    env,
    investimentoMatch[1]
  );

  if (resultado.error) {
    return json(
      { error: resultado.error },
      resultado.status || 400
    );
  }

  await writeAudit(
    env,
    session.username,
    'INVESTIMENTO_EXCLUIDO',
    'Rede: ' + resultado.rede +
      ' | Tipo: ' + resultado.tipo +
      ' | Previsto: R$ ' + resultado.valorPrevisto +
      ' | Real: R$ ' + (resultado.valorReal || 0)
  );

  return json({ ok: true });
}

if (url.pathname === '/api/investimentos' && request.method === 'POST') {
  const session = await getSession(request, env);

  if (!session) {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  const modules = await getModulesForUser(env, session);
  const investimentos = modules.find(
    (module) => module.id === 'INVESTIMENTOS'
  );

  if (!investimentos?.permissions.create) {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  try {
    const dados = await bodyAsJson(request);
    const resultado = await salvarInvestimentoRentabilidade(
      env,
      dados,
      session.username
    );

    if (resultado.error) {
      return json({ error: resultado.error }, resultado.status || 400);
    }

    await writeAudit(
      env,
      session.username,
      'INVESTIMENTO_CRIADO',
      'Rede: ' + resultado.rede +
        ' | Período: ' + resultado.inicio + ' até ' + resultado.fim +
        ' | Tipo do valor: ' + resultado.tipoValor
    );

    return json({
      ok: true,
      mensagem: 'Investimento registrado com sucesso.'
    }, 201);
  } catch (error) {
    return json({
      error: error.message || 'Não foi possível salvar o investimento.'
    }, 400);
  }
}

      if (
  url.pathname === '/api/investimentos/pendentes' &&
  request.method === 'GET'
) {
        
  await requireModulePermission(
  request,
  env,
  'INVESTIMENTOS_PENDENTES',
  'view'
);

  try {
    const investimentos = await listarInvestimentosPendentes(env);

    return json({ investimentos });
  } catch (error) {
    return json(
      {
        error: error.message ||
          'Não foi possível consultar os investimentos pendentes.'
      },
      500
    );
  }
}

const investimentoPendenteMatch = url.pathname.match(
  /^\/api\/investimentos\/([^/]+)\/valor-real$/
);

if (investimentoPendenteMatch && request.method === 'PUT') {
  const session = await getSession(request, env);

  if (!session || session.role !== 'Administrador') {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  const dados = await bodyAsJson(request);

  const resultado = await informarValorRealInvestimento(
    env,
    investimentoPendenteMatch[1],
    dados.valorReal
  );

  if (resultado.error) {
    return json(
      { error: resultado.error },
      resultado.status || 400
    );
  }

  await writeAudit(
    env,
    session.username,
    'VALOR_REAL_INVESTIMENTO_INFORMADO',
    'Rede: ' + resultado.rede +
      ' | Previsto: R$ ' + resultado.valorPrevisto +
      ' | Real: R$ ' + resultado.valorReal
  );

  return json({
    investimento: resultado
  });
}

      if (
  url.pathname === '/api/rentabilidade/redes' &&
  request.method === 'POST'
) {
  const administrador = await requireAdministrator(request, env);
  const dados = await bodyAsJson(request);

  const resultado = await cadastrarRedeRentabilidade(
    env,
    dados?.nome,
    administrador.username
  );

  if (resultado.error) {
    return json({ error: resultado.error }, resultado.status);
  }

  await writeAudit(
    env,
    administrador.username,
    'RENTABILIDADE_REDE_CADASTRADA',
    'Rede cadastrada: ' + resultado.rede
  );

  return json({
    rede: resultado.rede,
    redes: await listarRedesRentabilidade(env)
  }, 201);
}

if (url.pathname === '/api/rentabilidade/clientes' && request.method === 'GET') {
  const acesso = await obterAcessoModulo(
    request,
    env,
    'CLIENTES'
  );

  if (!acesso?.permissions.view) {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  try {
    const clientes = await carregarClientesRentabilidade(env);

        if (url.searchParams.get('conferirOmie') === '1') {
      if (!acesso.permissions.update) {
        return json({ error: 'Acesso não autorizado.' }, 403);
      }

      const clientesOmie = await listarClientesElegiveisOmie(env);
      const porCodigoAntigo = new Map(
        clientes.map(item => [String(item.codigoParceiro).trim(), item])
      );
      const ocorrencias = new Map();

      for (const item of clientesOmie) {
        const codigo = item.codigoIntegracao;
        if (codigo) ocorrencias.set(codigo, (ocorrencias.get(codigo) || 0) + 1);
      }

      const normalizarNome = nome => String(nome ?? '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();

      const resumo = {
        elegiveis: clientesOmie.length,
        codigoEncontradoNoPortal: 0,
        nomesDiferentesNoMesmoCodigo: 0,
        semCodigoIntegracao: 0,
        codigoNaoEncontrado: 0,
        cadastrosComCodigoDuplicado: 0
      };

      for (const item of clientesOmie) {
        const codigo = item.codigoIntegracao;

        if (!codigo) {
          resumo.semCodigoIntegracao++;
        } else if (ocorrencias.get(codigo) > 1) {
          resumo.cadastrosComCodigoDuplicado++;
        } else if (!porCodigoAntigo.has(codigo)) {
          resumo.codigoNaoEncontrado++;
        } else {
          resumo.codigoEncontradoNoPortal++;

          if (normalizarNome(item.cliente) !==
              normalizarNome(porCodigoAntigo.get(codigo).cliente)) {
            resumo.nomesDiferentesNoMesmoCodigo++;
          }
        }
      }

      const resposta = json(resumo);
      resposta.headers.set('Cache-Control', 'no-store');
      return resposta;
    }

    const cadastroOmie = await carregarCadastroClientesOmie(env, clientes);

    const resposta = json({
      origem: 'omie',
      total: cadastroOmie.clientes.length,
      clientes: cadastroOmie.clientes,
      semConfiguracao: cadastroOmie.semConfiguracao,
      sincronizadoEm: cadastroOmie.sincronizadoEm,
      redes: await listarRedesRentabilidade(env),
      canCadastrarRede: acesso.session.role === 'Administrador',
      canEdit: acesso.session.role === 'Administrador',
      canSync: Boolean(acesso.permissions.update)
    });

    resposta.headers.set('Cache-Control', 'no-store');
    return resposta;
    
  } catch (error) {
    console.error('Erro ao carregar clientes:', error);

    return json({
      error: error.message || 'Não foi possível carregar os clientes.'
    }, 500);
  }
}

if (
  url.pathname === '/produtos' &&
  request.method === 'GET'
) {
  const acesso = await obterAcessoModulo(
    request,
    env,
    'PRODUTOS'
  );

  if (!acesso?.permissions?.view) {
    return redirectToPortal();
  }

  return produtosPainelPage({
    podeEditar: !!acesso.permissions.update
  });
}

      if (url.pathname === '/api/grupos-produtos') {
  const acesso = await obterAcessoModulo(
    request,
    env,
    'PRODUTOS'
  );

  if (!acesso?.permissions?.view) {
    return json({
      error: 'Acesso não autorizado.'
    }, 403);
  }

  if (request.method === 'GET') {
    try {
      const grupos = await listarGruposProdutos(env);

      return json({
        grupos,
        podeEditar: !!acesso.permissions.update
      });
    } catch (erro) {
      return json({
        error:
          erro.message ||
          'Não foi possível carregar os grupos de produtos.'
      }, 500);
    }
  }

  if (request.method !== 'POST') {
    return json({
      error: 'Método não permitido.'
    }, 405);
  }

  if (!acesso.permissions.update) {
    return json({
      error:
        'É necessário o acesso Alterar em Produtos.'
    }, 403);
  }

  let dados;

  try {
    dados = await request.json();
  } catch (_) {
    return json({
      error: 'Dados do grupo inválidos.'
    }, 400);
  }

  try {
    const resultado = await criarGrupoProduto(
      env,
      dados.nome,
      acesso.session.username
    );

    return json(
      resultado,
      resultado.status || 201
    );
  } catch (erro) {
    return json({
      error:
        erro.message ||
        'Não foi possível criar o grupo de produto.'
    }, 500);
  }
}

if (url.pathname === '/api/produtos-painel') {
  const acesso = await obterAcessoModulo(
    request,
    env,
    'PRODUTOS'
  );

  if (!acesso?.permissions?.view) {
    return json({
      error: 'Acesso não autorizado.'
    }, 403);
  }

  if (
    request.method !== 'GET' &&
    request.method !== 'PUT'
  ) {
    return json({
      error: 'Método não permitido.'
    }, 405);
  }

  if (
    request.method === 'PUT' &&
    !acesso.permissions.update
  ) {
    return json({
      error: 'É necessário o acesso Alterar em Produtos.'
    }, 403);
  }

  try {
    if (request.method === 'GET') {
      const cadastro = await listarCadastroProdutos(env);

      return json({
        ...cadastro,
        podeEditar: !!acesso.permissions.update
      });
    }

    let dados;

    try {
      dados = await request.json();
    } catch (_) {
      return json({
        error: 'Dados do produto inválidos.'
      }, 400);
    }

          const resultado = Array.isArray(dados.configuracoes)
        ? await salvarConfiguracoesProdutos(
            env,
            dados.configuracoes,
            acesso.session.username
          )
        : await salvarConfiguracaoProduto(
            env,
            dados,
            acesso.session.username
          );

    return json(
      resultado,
      resultado.status || 200
    );

  } catch (erro) {
    console.error('Falha no cadastro de produtos:', erro);

    return json({
      error: erro.message ||
        'Não foi possível processar os produtos.'
    }, 500);
  }
}

if (url.pathname === '/rentabilidade/clientes' && request.method === 'GET') {
  const permitido = await podeConsultarModulo(
    request,
    env,
    'CLIENTES'
  );

  if (!permitido) {
    return new Response('Acesso não autorizado.', { status: 403 });
  }

  return clientesRentabilidadePage();
}

if (
  url.pathname === '/api/rentabilidade/clientes/sincronizar' &&
  request.method === 'POST'
) {
  const usuario = await requireModulePermission(
    request,
    env,
    'CLIENTES',
    'update'
  );

   try {
    const resultado = await sincronizarCadastroClientesOmie(env);

    await writeAudit(
      env,
      usuario.username,
      'RENTABILIDADE_CLIENTES_SINCRONIZADOS_OMIE',
      resultado.totalSincronizado + ' clientes elegíveis sincronizados pelo Omie.'
    );

    return json(resultado);
  } catch (error) {
    console.error('Erro ao sincronizar clientes do Omie:', error);
    return json({
      error: error.message || 'Não foi possível sincronizar os clientes do Omie.'
    }, 502);
  }
}

if (
  url.pathname === '/api/rentabilidade/clientes/lote' &&
  request.method === 'PUT'
) {
  const administrador = await requireAdministrator(request, env);
  const dados = await bodyAsJson(request);

  const resultado = await atualizarClientesRentabilidadeEmLote(
    env,
    dados.codigoParceiros,
    dados.campos,
    administrador.username
  );

  if (resultado.error) {
    return json({ error: resultado.error }, resultado.status || 400);
  }

  await writeAudit(
    env,
    administrador.username,
    'RENTABILIDADE_CLIENTES_EDITADOS_EM_LOTE',
    resultado.totalAtualizado + ' clientes atualizados em lote.'
  );

  return json(resultado);
}

const clienteRentabilidadeMatch =
  url.pathname.match(/^\/api\/rentabilidade\/clientes\/([^/]+)\/percentuais$/);

if (clienteRentabilidadeMatch && request.method === 'PUT') {
  const administrador = await requireAdministrator(request, env);
  const dados = await bodyAsJson(request);
  const resultado = await atualizarPercentuaisClienteRentabilidade(
    env,
    clienteRentabilidadeMatch[1],
    dados,
    administrador.username
  );

  if (resultado.error) {
    return json({ error: resultado.error }, resultado.status);
  }

  await writeAudit(
    env,
    administrador.username,
    'RENTABILIDADE_CLIENTE_PERCENTUAIS_ATUALIZADOS',
    'Percentuais atualizados para ' +
      resultado.cliente.cliente +
      ' (parceiro ' +
      resultado.cliente.codigoParceiro +
      ').'
  );

  return json({ cliente: resultado.cliente });
}

      return new Response(APP_HTML, {
        headers: {
          'content-type': 'text/html; charset=UTF-8',
          'x-content-type-options': 'nosniff',
          'referrer-policy': 'same-origin'
        }
      });
    } catch (error) {
      if (error instanceof Response) return error;
      console.error(error);
      return json({ error: 'Não foi possível concluir esta ação.' }, 500);
    }
  }
};

async function garantirTabelaRecuperacaoSenha(env) {
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS password_reset_tokens (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      token_hash TEXT NOT NULL UNIQUE,
      expires_at TEXT NOT NULL,
      used_at TEXT,
      created_at TEXT NOT NULL
    )`
  ).run();

  await env.DB.prepare(
    `CREATE INDEX IF NOT EXISTS idx_password_reset_tokens_user
     ON password_reset_tokens (user_id, created_at)`
  ).run();
}

async function enviarEmailRecuperacaoSenha(env, email, link) {
  if (!env.RESEND_API_KEY) {
    throw new Error('RESEND_API_KEY não configurada.');
  }

  const resposta = await fetch(
    'https://api.resend.com/emails',
    {
      method: 'POST',
      headers: {
        authorization: 'Bearer ' + env.RESEND_API_KEY,
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        from:
          'Portal Casa do Croissant ' +
          '<nao-responda@portal.acasadocroissant.com.br>',
        to: [email],
        subject: 'Recuperação de senha do Portal Casa do Croissant',
        html:
          '<!doctype html>' +
          '<html lang="pt-BR">' +
          '<body style="font-family:Arial,sans-serif;color:#123d2d">' +
          '<h2>Recuperação de senha</h2>' +
          '<p>Recebemos uma solicitação para criar uma nova senha.</p>' +
          '<p>Este link expira em 30 minutos e só pode ser usado uma vez.</p>' +
          '<p><a href="' + link + '"' +
          ' style="display:inline-block;padding:12px 18px;' +
          'background:#1b744d;color:#fff;border-radius:7px;' +
          'text-decoration:none;font-weight:bold">' +
          'Criar nova senha</a></p>' +
          '<p>Se você não solicitou a troca, ignore este e-mail.</p>' +
          '</body></html>',
        text:
          'Recuperação de senha do Portal Casa do Croissant.\n\n' +
          'Use este link em até 30 minutos:\n' +
          link +
          '\n\nSe você não solicitou a troca, ignore este e-mail.'
      })
    }
  );

  if (!resposta.ok) {
    throw new Error(
      'Resend recusou o envio: ' +
      await resposta.text()
    );
  }
}

async function solicitarRecuperacaoSenha(request, env) {
  const dados = await bodyAsJson(request);
  const email = normalizeEmail(dados.email);

  const respostaPadrao = {
    ok: true,
    message:
      'Se o e-mail estiver cadastrado, o link de recuperação foi enviado.'
  };

  if (!email || email.length > 254) {
    return json(respostaPadrao);
  }

  await garantirTabelaRecuperacaoSenha(env);

  const usuario = await env.DB.prepare(
    `SELECT id, username, email
     FROM users
     WHERE email = ? COLLATE NOCASE`
  ).bind(email).first();

  if (!usuario) {
    return json(respostaPadrao);
  }

  const agora = new Date();
  const umMinutoAtras = new Date(
    agora.getTime() - 60 * 1000
  ).toISOString();

  const ultimaSolicitacao = await env.DB.prepare(
    `SELECT id
     FROM password_reset_tokens
     WHERE user_id = ?
       AND created_at > ?
     ORDER BY created_at DESC
     LIMIT 1`
  ).bind(
    usuario.id,
    umMinutoAtras
  ).first();

  if (ultimaSolicitacao) {
    return json(respostaPadrao);
  }

  const token = randomToken(32);
  const tokenHash = await sha256(token);
  const tokenId = crypto.randomUUID();
  const criadoEm = agora.toISOString();
  const expiraEm = new Date(
    agora.getTime() + 30 * 60 * 1000
  ).toISOString();

  await env.DB.prepare(
    `INSERT INTO password_reset_tokens (
      id,
      user_id,
      token_hash,
      expires_at,
      used_at,
      created_at
    ) VALUES (?, ?, ?, ?, NULL, ?)`
  ).bind(
    tokenId,
    usuario.id,
    tokenHash,
    expiraEm,
    criadoEm
  ).run();

  const link =
    'https://portal.acasadocroissant.com.br/' +
    'recuperar-senha?token=' +
    encodeURIComponent(token);

  try {
    await enviarEmailRecuperacaoSenha(
      env,
      usuario.email,
      link
    );

    await env.DB.prepare(
      `UPDATE password_reset_tokens
       SET used_at = ?
       WHERE user_id = ?
         AND id != ?
         AND used_at IS NULL`
    ).bind(
      criadoEm,
      usuario.id,
      tokenId
    ).run();

    await writeAudit(
      env,
      usuario.username,
      'RECUPERACAO_SENHA_SOLICITADA',
      'Link de recuperação de senha enviado por e-mail.'
    );
  } catch (error) {
    console.error(
      'Erro ao enviar recuperação de senha:',
      error
    );

    await env.DB.prepare(
      'DELETE FROM password_reset_tokens WHERE id = ?'
    ).bind(tokenId).run();
  }

  return json(respostaPadrao);
}

async function confirmarRecuperacaoSenha(request, env) {
  const dados = await bodyAsJson(request);

  const token = String(dados.token || '');
  const novaSenha = String(dados.novaSenha || '');
  const confirmarSenha = String(
    dados.confirmarSenha || ''
  );

    const erroSenha = validarNovaSenha(novaSenha);

  if (erroSenha) {
    return json({ error: erroSenha }, 400);
  }

  if (novaSenha !== confirmarSenha) {
    return json(
      { error: 'As senhas não conferem.' },
      400
    );
  }

  if (!token || token.length > 128) {
    return json(
      {
        error:
          'Este link é inválido, expirou ou já foi utilizado.'
      },
      400
    );
  }

  await garantirTabelaRecuperacaoSenha(env);

  const tokenHash = await sha256(token);
  const agora = new Date().toISOString();

  const recuperacao = await env.DB.prepare(
    `SELECT
       password_reset_tokens.id AS reset_id,
       users.id AS user_id,
       users.username
     FROM password_reset_tokens
     JOIN users
       ON users.id = password_reset_tokens.user_id
     WHERE password_reset_tokens.token_hash = ?
       AND password_reset_tokens.used_at IS NULL
       AND password_reset_tokens.expires_at > ?`
  ).bind(
    tokenHash,
    agora
  ).first();

  if (!recuperacao) {
    return json(
      {
        error:
          'Este link é inválido, expirou ou já foi utilizado.'
      },
      400
    );
  }

  const salt = randomToken(16);
  const passwordHash = await hashPassword(
    novaSenha,
    salt
  );

  await env.DB.batch([
    env.DB.prepare(
      `UPDATE users
       SET password_hash = ?,
           password_salt = ?,
           password_algorithm = 'pbkdf2-sha256'
       WHERE id = ?`
    ).bind(
      passwordHash,
      salt,
      recuperacao.user_id
    ),

    env.DB.prepare(
      `UPDATE password_reset_tokens
       SET used_at = ?
       WHERE user_id = ?
         AND used_at IS NULL`
    ).bind(
      agora,
      recuperacao.user_id
    ),

    env.DB.prepare(
      'DELETE FROM sessions WHERE user_id = ?'
    ).bind(recuperacao.user_id)
  ]);

  await writeAudit(
    env,
    recuperacao.username,
    'SENHA_REDEFINIDA_POR_EMAIL',
    'Senha redefinida pelo link de recuperação.'
  );

  return json({ ok: true });
}

async function bootstrap(request, env) {
  if (!env.SETUP_TOKEN) {
    return json({ error: 'O primeiro acesso ainda não foi configurado.' }, 503);
  }

  const count = await env.DB.prepare('SELECT COUNT(*) AS total FROM users').first();
  if (Number(count?.total || 0) > 0) {
    return json({ error: 'O primeiro acesso já foi criado.' }, 409);
  }

  const data = await bodyAsJson(request);
  if (String(data.setupToken || '') !== env.SETUP_TOKEN) {
    return json({ error: 'Código de configuração inválido.' }, 403);
  }

  const username = normalizeUsername(data.username);
  const email = normalizeEmail(data.email);
  const password = String(data.password || '');
  const erroSenha = validarNovaSenha(password);

if (erroSenha) {
  return json({ error: erroSenha }, 400);
}

validateAccount(username, email, password);

  const salt = randomToken(16);
  const passwordHash = await hashPassword(password, salt);
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  await env.DB.batch([
    env.DB.prepare(
      `INSERT INTO users
       (id, username, email, role, password_hash, password_salt, password_algorithm, created_at)
       VALUES (?, ?, ?, 'Administrador', ?, ?, 'pbkdf2-sha256', ?)`
    ).bind(id, username, email, passwordHash, salt, createdAt),
    env.DB.prepare(
      'INSERT INTO audit_log (id, created_at, username, action, detail) VALUES (?, ?, ?, ?, ?)'
    ).bind(crypto.randomUUID(), createdAt, username, 'USUARIO_ADMINISTRADOR_CRIADO', 'Primeiro acesso do Portal Casa do Croissant.')
  ]);

  return createSessionResponse(env, id, username, email, 'Administrador');
}

async function garantirTabelaProtecaoLogin(env) {
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS login_attempts (
      attempt_key TEXT PRIMARY KEY,
      failed_attempts INTEGER NOT NULL,
      first_failed_at INTEGER NOT NULL,
      locked_until INTEGER NOT NULL DEFAULT 0
    )`
  ).run();
}

function chaveTentativaLogin(request, username) {
  const ip = request.headers.get('CF-Connecting-IP') || 'ip-indisponivel';

  return sha256(ip + '|' + username);
}

async function minutosBloqueioLogin(env, attemptKey) {
  const now = Math.floor(Date.now() / 1000);

  const tentativa = await env.DB.prepare(
    `SELECT locked_until
     FROM login_attempts
     WHERE attempt_key = ?`
  ).bind(attemptKey).first();

  if (!tentativa || Number(tentativa.locked_until) <= now) {
    return 0;
  }

  return Math.ceil(
    (Number(tentativa.locked_until) - now) / 60
  );
}

async function registrarFalhaLogin(env, attemptKey) {
  const now = Math.floor(Date.now() / 1000);

  const tentativa = await env.DB.prepare(
    `SELECT failed_attempts, first_failed_at
     FROM login_attempts
     WHERE attempt_key = ?`
  ).bind(attemptKey).first();

  if (!tentativa) {
    await env.DB.prepare(
      `INSERT INTO login_attempts (
        attempt_key,
        failed_attempts,
        first_failed_at,
        locked_until
      ) VALUES (?, ?, ?, ?)`
    ).bind(attemptKey, 1, now, 0).run();

    return;
  }

  const dentroDaJanela =
    now - Number(tentativa.first_failed_at) <
    LOGIN_JANELA_SEGUNDOS;

  const totalFalhas = dentroDaJanela
    ? Number(tentativa.failed_attempts) + 1
    : 1;

  const bloqueadoAte = totalFalhas >= LOGIN_MAX_FALHAS
    ? now + LOGIN_JANELA_SEGUNDOS
    : 0;

  await env.DB.prepare(
    `UPDATE login_attempts
     SET failed_attempts = ?,
         first_failed_at = ?,
         locked_until = ?
     WHERE attempt_key = ?`
  ).bind(
    totalFalhas,
    dentroDaJanela ? Number(tentativa.first_failed_at) : now,
    bloqueadoAte,
    attemptKey
  ).run();
}

async function limparFalhasLogin(env, attemptKey) {
  await env.DB.prepare(
    'DELETE FROM login_attempts WHERE attempt_key = ?'
  ).bind(attemptKey).run();
}

async function validarTurnstile(request, env, token) {
  if (!env.TURNSTILE_SECRET_KEY || !token || token.length > 2048) {
    return false;
  }

  try {
    const resposta = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        headers: {
          'content-type': 'application/json'
        },
        body: JSON.stringify({
          secret: env.TURNSTILE_SECRET_KEY,
          response: token,
          remoteip: request.headers.get('CF-Connecting-IP') || ''
        })
      }
    );

    const resultado = await resposta.json();

    return resposta.ok && resultado.success === true;
  } catch (error) {
    console.error('Falha ao validar Turnstile:', error);
    return false;
  }
}

async function login(request, env) {
  const data = await bodyAsJson(request);
  const username = normalizeUsername(data.username);
  const password = String(data.password || '');
const turnstileToken = String(data.turnstileToken || '');

const turnstileValido = await validarTurnstile(
  request,
  env,
  turnstileToken
);

if (!turnstileValido) {
  return json(
  { code: 'TURNSTILE_INVALIDO' },
  403
);
}

await garantirTabelaProtecaoLogin(env);

  const attemptKey = await chaveTentativaLogin(
    request,
    username
  );

  const minutosRestantes = await minutosBloqueioLogin(
    env,
    attemptKey
  );

  if (minutosRestantes > 0) {
    return json(
      {
        error:
          'Muitas tentativas de login. Aguarde ' +
          minutosRestantes +
          ' minuto(s) antes de tentar novamente.'
      },
      429
    );
  }

  const user = await env.DB.prepare(
    `SELECT id, username, email, role, password_hash,
            password_salt, password_algorithm
     FROM users
     WHERE username = ? COLLATE NOCASE`
  ).bind(username).first();

  if (!user || !(await verifyPassword(password, user))) {
    await registrarFalhaLogin(env, attemptKey);

    return json(
      { error: 'Usuário ou senha inválidos.' },
      401
    );
  }

  await limparFalhasLogin(env, attemptKey);

    if (env.PORTAL_EM_MANUTENCAO === '1' && user.role !== 'Administrador') {
    return json(
      { error: 'Portal em manutenção. Tente novamente mais tarde.' },
      503
    );
  }

  await writeAudit(
    env,
    user.username,
    'LOGIN_REALIZADO',
    'Login realizado com sucesso.'
  );

  return createSessionResponse(
    env,
    user.id,
    user.username,
    user.email,
    user.role
  );
}

async function logout(request, env) {
  const token = getCookie(request, 'portal_session');

  if (token) {
    const tokenHash = await sha256(token);

    await env.DB.prepare(
      'DELETE FROM sessions WHERE id = ?'
    ).bind(tokenHash).run();
  }

  return json({ ok: true }, 200, {
    'set-cookie': expiredSessionCookie()
  });
}

async function currentUser(request, env) {
  const session = await getSession(request, env);
  if (!session) {
    return json({ error: 'Sessão não encontrada.' }, 401);
  }

  const modules = await getModulesForUser(env, session);
  return json({
    user: {
      id: session.user_id,
      username: session.username,
       nome: session.nome || '',
      email: session.email,
      role: session.role
    },
    modules
  });
}

async function garantirTabelaPerfil(env) {
  await env.DB.prepare(
    `CREATE TABLE IF NOT EXISTS user_profiles (
      user_id TEXT PRIMARY KEY,
      avatar_data TEXT,
      updated_at TEXT NOT NULL
    )`
  ).run();
}

async function carregarPerfil(request, env) {
  const session = await getSession(request, env);

  if (!session) {
    return json({ error: 'Sessão não encontrada.' }, 401);
  }

  await garantirTabelaPerfil(env);

  const perfil = await env.DB.prepare(
    `SELECT avatar_data
     FROM user_profiles
     WHERE user_id = ?`
  ).bind(session.user_id).first();

  return json({
    user: {
      id: session.user_id,
      username: session.username,
      email: session.email,
      role: session.role
    },
    avatar: perfil?.avatar_data || null
  });
}

async function salvarAvatarPerfil(request, env) {
  const session = await getSession(request, env);

  if (!session) {
    return json({ error: 'Sessão não encontrada.' }, 401);
  }

  const dados = await bodyAsJson(request);
  const avatar = dados.avatar === null
    ? null
    : String(dados.avatar || '');

  const imagemValida =
    /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/i;

  if (avatar && !imagemValida.test(avatar)) {
    return json(
      { error: 'Envie uma imagem JPG, PNG ou WebP válida.' },
      400
    );
  }

  if (avatar && avatar.length > 650000) {
    return json(
      { error: 'A foto é muito grande. Escolha uma imagem menor.' },
      400
    );
  }

  await garantirTabelaPerfil(env);

  await env.DB.prepare(
    `INSERT INTO user_profiles (
      user_id,
      avatar_data,
      updated_at
    )
    VALUES (?, ?, ?)
    ON CONFLICT(user_id) DO UPDATE SET
      avatar_data = excluded.avatar_data,
      updated_at = excluded.updated_at`
  ).bind(
    session.user_id,
    avatar || null,
    new Date().toISOString()
  ).run();

  await writeAudit(
    env,
    session.username,
    'FOTO_PERFIL_ATUALIZADA',
    avatar ? 'Foto de perfil atualizada.' : 'Foto de perfil removida.'
  );

  return json({ avatar: avatar || null });
}

async function alterarSenhaDoPerfil(request, env) {
  const session = await getSession(request, env);

  if (!session) {
    return json({ error: 'Sessão não encontrada.' }, 401);
  }

  const dados = await bodyAsJson(request);
  const senhaAtual = String(dados.senhaAtual || '');
  const novaSenha = String(dados.novaSenha || '');
  const confirmarSenha = String(dados.confirmarSenha || '');

  const usuario = await env.DB.prepare(
    `SELECT password_hash, password_salt, password_algorithm
     FROM users
     WHERE id = ?`
  ).bind(session.user_id).first();

  if (!usuario || !(await verifyPassword(senhaAtual, usuario))) {
    return json({ error: 'A senha atual está incorreta.' }, 400);
  }

    const erroSenha = validarNovaSenha(novaSenha);

  if (erroSenha) {
    return json({ error: erroSenha }, 400);
  }

  if (novaSenha !== confirmarSenha) {
    return json(
      { error: 'A confirmação da nova senha não confere.' },
      400
    );
  }

  const salt = randomToken(16);
  const passwordHash = await hashPassword(novaSenha, salt);

  await env.DB.batch([
    env.DB.prepare(
      `UPDATE users
       SET password_hash = ?,
           password_salt = ?,
           password_algorithm = 'pbkdf2-sha256'
       WHERE id = ?`
    ).bind(passwordHash, salt, session.user_id),

    env.DB.prepare(
      `DELETE FROM sessions
       WHERE user_id = ?
         AND id <> ?`
    ).bind(session.user_id, session.id)
  ]);

  await writeAudit(
    env,
    session.username,
    'SENHA_ALTERADA',
    'O próprio usuário alterou sua senha.'
  );

  return json({ ok: true });
}

async function requireAdministrator(request, env) {
  const session = await getSession(request, env);
  if (!session) throw new Response(JSON.stringify({ error: 'Sessão não encontrada.' }), { status: 401 });
  if (session.role !== 'Administrador') {
    throw new Response(JSON.stringify({ error: 'Apenas administradores podem concluir esta ação.' }), { status: 403 });
  }
  return session;
}

async function requireModulePermission(
  request,
  env,
  moduleId,
  permission
) {
  const acesso = await obterAcessoModulo(request, env, moduleId);

  if (!acesso?.permissions?.[permission]) {
    throw new Response(
      JSON.stringify({ error: 'Acesso não autorizado.' }),
      { status: 403 }
    );
  }

  return acesso.session;
}

async function listUsers(request, env) {
  const session = await requireModulePermission(
    request,
    env,
    'USUARIOS',
    'view'
  );

  const podeEditarCodigoVendedor = session.role === 'Administrador';
  await garantirVinculosVendedores(env);

  const result = await env.DB.prepare(
    `SELECT
       users.id,
       users.nome,
       users.username,
       users.email,
       users.role,
       users.created_at,
       CASE WHEN ? = 1 THEN v.codigo_vendedor END AS codigoVendedor,
       COUNT(user_module_permissions.module_id) AS permission_count
     FROM users
     LEFT JOIN usuarios_vendedores v
       ON v.user_id = users.id
     LEFT JOIN user_module_permissions
       ON user_module_permissions.user_id = users.id
     GROUP BY users.id
     ORDER BY LOWER(users.username)`
  ).bind(podeEditarCodigoVendedor ? 1 : 0).all();

  return json({
    users: result.results,
    podeEditarCodigoVendedor
  });
}

async function createUser(request, env) {
  const administrator = await requireModulePermission(
    request,
    env,
    'USUARIOS',
    'create'
  );

  const data = await bodyAsJson(request);
const nome = String(data.nome ?? '').trim();

if (nome.length > 120 || (data.nome !== undefined && !nome)) {
  return json({
    error: 'Informe um nome com até 120 caracteres.'
  }, 400);
}
  const username = normalizeUsername(data.username);
  const email = normalizeEmail(data.email);
  const password = String(data.password || '');
  const role = String(data.role || 'Colaborador');
  const codigoVendedor = String(data.codigoVendedor || '').trim();
  const roleBanco = role === 'Vendedor'
  ? 'Colaborador'
  : role;

  const erroSenha = validarNovaSenha(password);

if (erroSenha) {
  return json({ error: erroSenha }, 400);
}

validateAccount(username, email, password);

  if (
    !['Administrador', 'Gestor', 'Colaborador', 'Vendedor']
      .includes(role)
  ) {
    return json({
      error: 'Perfil de usuário inválido.'
    }, 400);
  }

  if (role === 'Vendedor' && !/^\d+$/.test(codigoVendedor)) {
    return json({
      error: 'Informe o código numérico do vendedor no Sankhya.'
    }, 400);
  }

  await garantirModulosAcesso(env);
  await garantirVinculosVendedores(env);

  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();
  const salt = randomToken(16);
  const passwordHash = await hashPassword(password, salt);

  try {
    const comandos = [
      env.DB.prepare(
                `INSERT INTO users
         (id, nome, username, email, role, password_hash, password_salt,
          password_algorithm, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'pbkdf2-sha256', ?)`
      ).bind(
        id,
        nome,
        username,
        email,
        roleBanco,
        passwordHash,
        salt,
        createdAt
      )
    ];

    if (role === 'Vendedor') {
      comandos.push(
        env.DB.prepare(
          `INSERT INTO usuarios_vendedores
            (user_id, codigo_vendedor, criado_em)
           VALUES (?, ?, ?)`
        ).bind(id, codigoVendedor, createdAt),

        env.DB.prepare(
          `INSERT INTO user_module_permissions
            (user_id, module_id, can_view, can_create, can_update,
             can_delete, can_configure, updated_at, updated_by)
           VALUES (?, 'DASHBOARD_VENDAS', 1, 0, 0, 0, 0, ?, ?)
           ON CONFLICT(user_id, module_id) DO UPDATE SET
             can_view = 1,
             can_create = 0,
             can_update = 0,
             can_delete = 0,
             can_configure = 0,
             updated_at = excluded.updated_at,
             updated_by = excluded.updated_by`
        ).bind(id, createdAt, administrator.username)
      );
    }

    comandos.push(
      env.DB.prepare(
        `INSERT INTO audit_log
          (id, created_at, username, action, detail)
         VALUES (?, ?, ?, ?, ?)`
      ).bind(
        crypto.randomUUID(),
        createdAt,
        administrator.username,
        'USUARIO_CRIADO',
        `Usuário ${username} criado com perfil ${role}.`
      )
    );

    await env.DB.batch(comandos);

  } catch (error) {
    if (String(error.message || '').includes('UNIQUE constraint failed')) {
      return json({
        error: 'Já existe um usuário com este nome, e-mail ou código de vendedor.'
      }, 409);
    }

    throw error;
  }

  return json({
    user: {
      id,
      username,
      email,
      role,
      created_at: createdAt
    }
  }, 201);
}

async function userPermissions(request, env, userId) {
  await requireModulePermission(
    request,
    env,
    'ACESSOS',
    'configure'
  );
  const user = await env.DB.prepare('SELECT id, username, role FROM users WHERE id = ?').bind(userId).first();
  if (!user) return json({ error: 'Usuário não encontrado.' }, 404);
  const result = await env.DB.prepare(
    `SELECT modules.id, modules.name, modules.sort_order,
       COALESCE(user_module_permissions.can_view, 0) AS can_view,
       COALESCE(user_module_permissions.can_create, 0) AS can_create,
       COALESCE(user_module_permissions.can_update, 0) AS can_update,
       COALESCE(user_module_permissions.can_delete, 0) AS can_delete,
       COALESCE(user_module_permissions.can_configure, 0) AS can_configure
     FROM modules
     LEFT JOIN user_module_permissions
       ON user_module_permissions.module_id = modules.id
      AND user_module_permissions.user_id = ?
     ORDER BY modules.sort_order`
  ).bind(userId).all();
  return json({ user, modules: result.results });
}

async function updateUser(request, env, userId) {
  const administrator = await requireModulePermission(
    request,
    env,
    'USUARIOS',
    'update'
  );

  const targetUser = await env.DB.prepare(
    'SELECT id, nome, username, email, role FROM users WHERE id = ?'
  ).bind(userId).first();

  if (!targetUser) {
    return json({ error: 'Usuário não encontrado.' }, 404);
  }

  const data = await bodyAsJson(request);
const nome = String(data.nome ?? targetUser.nome ?? '').trim();

if (nome.length > 120 || (data.nome !== undefined && !nome)) {
  return json({
    error: 'Informe um nome com até 120 caracteres.'
  }, 400);
}
  const username = normalizeUsername(data.username);
  const email = normalizeEmail(data.email);
  const role = String(data.role || '');

  if (username.length < 3) {
    return json({ error: 'O usuário precisa ter pelo menos 3 caracteres.' }, 400);
  }

  if (!email.includes('@')) {
    return json({ error: 'Informe um e-mail válido.' }, 400);
  }

  if (!['Administrador', 'Gestor', 'Colaborador', 'Vendedor'].includes(role)) {
    return json({ error: 'Perfil de usuário inválido.' }, 400);
  }

  if (targetUser.id === administrator.user_id && role !== 'Administrador') {
    return json({ error: 'Você não pode remover seu próprio perfil de administrador.' }, 400);
  }

  const vinculos = [];

  if (Object.prototype.hasOwnProperty.call(data, 'codigoVendedor')) {
    if (administrator.role !== 'Administrador') {
      return json({
        error: 'Somente administradores podem alterar o código do vendedor.'
      }, 403);
    }

    const codigoNovo = String(data.codigoVendedor ?? '').trim();

    if (!/^\d+$/.test(codigoNovo)) {
      return json({
        error: 'Informe somente os números do código do vendedor.'
      }, 400);
    }

    const codigoAnterior = await obterVendedorVinculado(env, userId);

    if (codigoNovo !== codigoAnterior) {
      const conflito = await env.DB.prepare(
        `SELECT
           EXISTS (
             SELECT 1 FROM usuarios_vendedores
             WHERE codigo_vendedor = ? AND user_id <> ?
           ) AS tem_usuario,
           EXISTS (
             SELECT 1 FROM vendas_metas_vendedores
             WHERE codigo_vendedor = ?
           ) AS tem_meta,
           EXISTS (
             SELECT 1 FROM vendas_metas_caixas
             WHERE codigo_vendedor = ?
           ) AS tem_meta_caixas`
      ).bind(codigoNovo, userId, codigoNovo, codigoNovo).first();

      if (conflito.tem_usuario || conflito.tem_meta || conflito.tem_meta_caixas) {
        return json({
          error: 'O novo código já possui usuário ou metas. Nenhuma alteração foi salva.'
        }, 409);
      }

      if (codigoAnterior) {
        vinculos.push(
          env.DB.prepare(
            `UPDATE vendas_metas_vendedores
             SET codigo_vendedor = ?
             WHERE codigo_vendedor = ?`
          ).bind(codigoNovo, codigoAnterior),

          env.DB.prepare(
            `UPDATE vendas_metas_caixas
             SET codigo_vendedor = ?
             WHERE codigo_vendedor = ?`
          ).bind(codigoNovo, codigoAnterior)
        );
      }

      vinculos.push(
        env.DB.prepare(
          `INSERT INTO usuarios_vendedores (user_id, codigo_vendedor, criado_em)
           VALUES (?, ?, ?)
           ON CONFLICT(user_id) DO UPDATE
           SET codigo_vendedor = excluded.codigo_vendedor`
        ).bind(userId, codigoNovo, new Date().toISOString())
      );
    }
  }

  if (targetUser.role === 'Administrador' && role !== 'Administrador') {
    const total = await env.DB.prepare(
      "SELECT COUNT(*) AS total FROM users WHERE role = 'Administrador'"
    ).first();

    if (Number(total.total) <= 1) {
      return json({ error: 'O último administrador não pode ter o perfil alterado.' }, 400);
    }
  }

  try {
    await env.DB.batch([
      env.DB.prepare(
          'UPDATE users SET nome = ?, username = ?, email = ?, role = ? WHERE id = ?'
      ).bind(nome, username, email, role, userId),
            ...vinculos,

      env.DB.prepare(
        'INSERT INTO audit_log (id, created_at, username, action, detail) VALUES (?, ?, ?, ?, ?)'
      ).bind(
        crypto.randomUUID(),
        new Date().toISOString(),
        administrator.username,
        'USUARIO_ALTERADO',
        'Usuário ' + targetUser.username + ' alterado para ' + username + '.'
      )
    ]);
  } catch (error) {

    if (String(error.message || '').includes('usuarios_vendedores.codigo_vendedor')) {
      return json({
        error: 'Este código de vendedor já está vinculado a outro usuário.'
      }, 409);
    }
    
    if (String(error.message || '').includes('UNIQUE constraint failed')) {
      return json({ error: 'Já existe um usuário com este nome ou e-mail.' }, 409);
    }

    throw error;
  }

  return json({ ok: true });
}

async function deleteUser(request, env, userId) {
  const administrator = await requireModulePermission(
    request,
    env,
    'USUARIOS',
    'delete'
  );

  const targetUser = await env.DB.prepare(
    'SELECT id, username, role FROM users WHERE id = ?'
  ).bind(userId).first();

  if (!targetUser) {
    return json({ error: 'Usuário não encontrado.' }, 404);
  }

  if (targetUser.id === administrator.user_id) {
    return json({ error: 'Você não pode excluir o próprio usuário.' }, 400);
  }

  if (targetUser.role === 'Administrador') {
    const total = await env.DB.prepare(
      "SELECT COUNT(*) AS total FROM users WHERE role = 'Administrador'"
    ).first();

    if (Number(total.total) <= 1) {
      return json({ error: 'O último administrador não pode ser excluído.' }, 400);
    }
  }

  await env.DB.batch([
    env.DB.prepare('DELETE FROM sessions WHERE user_id = ?').bind(userId),
    env.DB.prepare('DELETE FROM user_module_permissions WHERE user_id = ?').bind(userId),
    env.DB.prepare('DELETE FROM users WHERE id = ?').bind(userId),
    env.DB.prepare(
      'INSERT INTO audit_log (id, created_at, username, action, detail) VALUES (?, ?, ?, ?, ?)'
    ).bind(
      crypto.randomUUID(),
      new Date().toISOString(),
      administrator.username,
      'USUARIO_EXCLUIDO',
      'Usuário ' + targetUser.username + ' excluído.'
    )
  ]);

  return json({ ok: true });
}

async function saveUserPermissions(request, env, userId) {
  const administrator = await requireAdministrator(request, env);
  const targetUser = await env.DB.prepare('SELECT id, username, role FROM users WHERE id = ?').bind(userId).first();
  if (!targetUser) return json({ error: 'Usuário não encontrado.' }, 404);
  if (targetUser.role === 'Administrador') {
    return json({ error: 'As permissões de administradores são completas e não precisam ser alteradas.' }, 400);
  }
  const data = await bodyAsJson(request);
  const incoming = Array.isArray(data.permissions) ? data.permissions : [];
  const available = await env.DB.prepare('SELECT id FROM modules').all();
  const availableIds = new Set(available.results.map((module) => module.id));
  const timestamp = new Date().toISOString();
  const commands = [];
  for (const item of incoming) {
    if (!availableIds.has(item.moduleId)) continue;
    const allowed = (value) => value ? 1 : 0;
    commands.push(env.DB.prepare(
      `INSERT INTO user_module_permissions
       (user_id, module_id, can_view, can_create, can_update, can_delete, can_configure, updated_at, updated_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON CONFLICT(user_id, module_id) DO UPDATE SET
         can_view = excluded.can_view, can_create = excluded.can_create,
         can_update = excluded.can_update, can_delete = excluded.can_delete,
         can_configure = excluded.can_configure, updated_at = excluded.updated_at,
         updated_by = excluded.updated_by`
    ).bind(userId, item.moduleId, allowed(item.view), allowed(item.create), allowed(item.update), allowed(item.delete), allowed(item.configure), timestamp, administrator.username));
  }
  if (commands.length) await env.DB.batch(commands);
  await writeAudit(env, administrator.username, 'PERMISSOES_ATUALIZADAS', `Permissões atualizadas para ${targetUser.username}.`);
  return json({ ok: true });
}

async function carregarAcessos(request, env) {
  await garantirModulosAcesso(env);
  await requireModulePermission(
    request,
    env,
    'ACESSOS',
    'view'
  );

  const resultados = await Promise.all([
    env.DB.prepare(
      "SELECT id, name, sort_order FROM modules WHERE id <> 'INICIO' ORDER BY sort_order"
    ).all(),

    env.DB.prepare(
      `SELECT id, username, email, role
       FROM users
       ORDER BY LOWER(username)`
    ).all(),

    env.DB.prepare(
      `SELECT user_id, module_id,
              can_view, can_create, can_update,
              can_delete, can_configure
       FROM user_module_permissions`
    ).all()
  ]);

  return json({
    modules: resultados[0].results || [],
    users: resultados[1].results || [],
    grants: resultados[2].results || []
  });
}

async function salvarAcessos(request, env) {
  await garantirModulosAcesso(env);
  const administrator = await requireModulePermission(
  request,
  env,
  'ACESSOS',
  'configure'
);
  const data = await bodyAsJson(request);

  const userIds = Array.isArray(data.userIds)
    ? [...new Set(data.userIds.map(String))]
    : [];

  const moduleIds = Array.isArray(data.moduleIds)
    ? [...new Set(data.moduleIds.map(String))]
    : [];

  if (!userIds.length) {
    return json({ error: 'Selecione ao menos um usuário.' }, 400);
  }

  if (!moduleIds.length) {
    return json({ error: 'Selecione ao menos um módulo.' }, 400);
  }

  const usuarios = await env.DB.prepare(
    `SELECT id, username, role
     FROM users
     WHERE id IN (${userIds.map(() => '?').join(', ')})`
  ).bind(...userIds).all();

  if ((usuarios.results || []).length !== userIds.length) {
    return json({ error: 'Um ou mais usuários não foram encontrados.' }, 404);
  }

  if (usuarios.results.some((usuario) => usuario.role === 'Administrador')) {
    return json({
      error: 'Administradores já possuem todos os acessos.'
    }, 400);
  }

  const modulosDisponiveis = await env.DB.prepare(
    "SELECT id FROM modules WHERE id <> 'INICIO'"
  ).all();

  const idsValidos = new Set(
    (modulosDisponiveis.results || []).map((modulo) => modulo.id)
  );

  const selecionados = moduleIds.filter((id) => idsValidos.has(id));

  if (!selecionados.length) {
    return json({ error: 'Nenhum módulo válido foi selecionado.' }, 400);
  }

  const permissoes = data.permissions || {};

  if (![
    permissoes.view,
    permissoes.create,
    permissoes.update,
    permissoes.delete,
    permissoes.configure
  ].some(Boolean)) {
    return json({
      error: 'Selecione ao menos um tipo de acesso.'
    }, 400);
  }

  const permitido = (valor) => valor ? 1 : 0;
  const atualizadoEm = new Date().toISOString();
  const comandos = [];

  usuarios.results.forEach((usuario) => {
    selecionados.forEach((moduleId) => {
      comandos.push(
        env.DB.prepare(
          `INSERT INTO user_module_permissions
           (user_id, module_id, can_view, can_create, can_update,
            can_delete, can_configure, updated_at, updated_by)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
           ON CONFLICT(user_id, module_id) DO UPDATE SET
             can_view = excluded.can_view,
             can_create = excluded.can_create,
             can_update = excluded.can_update,
             can_delete = excluded.can_delete,
             can_configure = excluded.can_configure,
             updated_at = excluded.updated_at,
             updated_by = excluded.updated_by`
        ).bind(
          usuario.id,
          moduleId,
          permitido(permissoes.view),
          permitido(permissoes.create),
          permitido(permissoes.update),
          permitido(permissoes.delete),
          permitido(permissoes.configure),
          atualizadoEm,
          administrator.username
        )
      );
    });
  });

  comandos.push(
    env.DB.prepare(
      'INSERT INTO audit_log (id, created_at, username, action, detail) VALUES (?, ?, ?, ?, ?)'
    ).bind(
      crypto.randomUUID(),
      atualizadoEm,
      administrator.username,
      'ACESSOS_ATUALIZADOS',
      'Acessos atualizados para ' + usuarios.results.length + ' usuário(s).'
    )
  );

  await env.DB.batch(comandos);

  return json({ ok: true });
}

async function removerAcessosDosUsuarios(request, env) {
  const administrator = await requireModulePermission(
  request,
  env,
  'ACESSOS',
  'configure'
);
  const data = await bodyAsJson(request);

  const userIds = Array.isArray(data.userIds)
    ? [...new Set(data.userIds.map(String))]
    : [];

  if (!userIds.length) {
    return json({ error: 'Selecione ao menos um usuário.' }, 400);
  }

  const usuarios = await env.DB.prepare(
    `SELECT id, username, role
     FROM users
     WHERE id IN (${userIds.map(() => '?').join(', ')})`
  ).bind(...userIds).all();

  if ((usuarios.results || []).length !== userIds.length) {
    return json({ error: 'Um ou mais usuários não foram encontrados.' }, 404);
  }

  if (usuarios.results.some((usuario) => usuario.role === 'Administrador')) {
    return json({
      error: 'Administradores já possuem todos os acessos.'
    }, 400);
  }

  const comandos = usuarios.results.map((usuario) =>
    env.DB.prepare(
      'DELETE FROM user_module_permissions WHERE user_id = ?'
    ).bind(usuario.id)
  );

  comandos.push(
    env.DB.prepare(
      'INSERT INTO audit_log (id, created_at, username, action, detail) VALUES (?, ?, ?, ?, ?)'
    ).bind(
      crypto.randomUUID(),
      new Date().toISOString(),
      administrator.username,
      'ACESSOS_REMOVIDOS',
      'Acessos removidos de ' + usuarios.results.length + ' usuário(s).'
    )
  );

  await env.DB.batch(comandos);

  return json({ ok: true });
}

async function removerAcessosDoUsuario(request, env, userId) {
  const administrator = await requireModulePermission(
  request,
  env,
  'ACESSOS',
  'configure'
);

  const usuario = await env.DB.prepare(
    'SELECT id, username, role FROM users WHERE id = ?'
  ).bind(userId).first();

  if (!usuario) {
    return json({ error: 'Usuário não encontrado.' }, 404);
  }

  if (usuario.role === 'Administrador') {
    return json({
      error: 'Administradores já possuem todos os acessos.'
    }, 400);
  }

  await env.DB.batch([
    env.DB.prepare(
      'DELETE FROM user_module_permissions WHERE user_id = ?'
    ).bind(userId),

    env.DB.prepare(
      'INSERT INTO audit_log (id, created_at, username, action, detail) VALUES (?, ?, ?, ?, ?)'
    ).bind(
      crypto.randomUUID(),
      new Date().toISOString(),
      administrator.username,
      'ACESSOS_REMOVIDOS',
      'Todos os acessos de ' + usuario.username + ' foram removidos.'
    )
  ]);

  return json({ ok: true });
}

async function getModulesForUser(env, user) {
  await garantirModulosAcesso(env);
  if (user.role === 'Administrador') {
    const result = await env.DB.prepare(
      'SELECT id, name, sort_order FROM modules ORDER BY sort_order'
    ).all();
    return result.results.map((module) => ({
      ...module,
      permissions: { view: true, create: true, update: true, delete: true, configure: true }
    }));
  }

  const result = await env.DB.prepare(
    `SELECT modules.id, modules.name, modules.sort_order,
       user_module_permissions.can_view, user_module_permissions.can_create,
       user_module_permissions.can_update, user_module_permissions.can_delete,
       user_module_permissions.can_configure
     FROM user_module_permissions
     JOIN modules ON modules.id = user_module_permissions.module_id
     WHERE user_module_permissions.user_id = ?
       AND user_module_permissions.can_view = 1
     ORDER BY modules.sort_order`
  ).bind(user.user_id).all();

  return result.results.map((module) => ({
    id: module.id,
    name: module.name,
    sort_order: module.sort_order,
    permissions: {
      view: Boolean(module.can_view),
      create: Boolean(module.can_create),
      update: Boolean(module.can_update),
      delete: Boolean(module.can_delete),
      configure: Boolean(module.can_configure)
    }
  }));
}

async function podeConsultarModulo(request, env, moduleId) {
  const session = await getSession(request, env);

  if (!session) {
    return false;
  }

  if (session.role === 'Administrador') {
    return true;
  }

  const modules = await getModulesForUser(env, session);

  return modules.some((module) =>
    module.id === moduleId &&
    module.permissions &&
    module.permissions.view
  );
}

async function obterAcessoModulo(request, env, moduloId) {
  const session = await getSession(request, env);

  if (!session) return null;

  if (session.role === 'Administrador') {
    return {
      session,
      permissions: {
        view: true,
        create: true,
        update: true,
        delete: true,
        configure: true
      }
    };
  }

  const modulo = (await getModulesForUser(env, session)).find(
    (item) => item.id === moduloId
  );

  return modulo
    ? { session, permissions: modulo.permissions }
    : null;
}

async function createSessionResponse(env, userId, username, email, role) {
  const token = randomToken(32);
  const tokenHash = await sha256(token);
  const expiresAt = new Date(Date.now() + SESSION_SECONDS * 1000).toISOString();

  await env.DB.prepare(
        `INSERT INTO sessions
       (id, user_id, expires_at, created_at, last_activity)
     VALUES (?, ?, ?, ?, ?)`
  ).bind(
    tokenHash,
    userId,
    expiresAt,
    new Date().toISOString(),
    Date.now()
  ).run();

  return json({
    user: { id: userId, username, email, role }
  }, 200, { 'set-cookie': sessionCookie(token) });
}

async function getSession(request, env) {
  const token = getCookie(request, 'portal_session');
  if (!token) return null;

  const tokenHash = await sha256(token);
  const agora = Date.now();
  const limite = agora - INATIVIDADE_MS;
  const agoraIso = new Date(agora).toISOString();

  const session = await env.DB.prepare(
    `SELECT
       sessions.id,
       sessions.last_activity,
       users.id AS user_id,
       users.nome,
       users.username,
       users.email,
       users.role
     FROM sessions
     JOIN users ON users.id = sessions.user_id
     WHERE sessions.id = ?
       AND sessions.expires_at > ?
       AND sessions.last_activity > ?`
  ).bind(tokenHash, agoraIso, limite).first();

  if (!session) {
    // A condição evita apagar uma sessão renovada por outra aba.
    await env.DB.prepare(
      `DELETE FROM sessions
       WHERE id = ?
         AND (
           expires_at <= ?
           OR last_activity <= ?
         )`
    ).bind(tokenHash, agoraIso, limite).run();

    return null;
  }

  return session;
}

async function listAuditLog(request, env) {
  const session = await getSession(request, env);

  if (!session || session.role !== 'Administrador') {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  const resultado = await env.DB.prepare(
    `SELECT created_at, username, action, detail
     FROM audit_log
     WHERE UPPER(action) NOT LIKE '%LOGIN%'
       AND UPPER(action) NOT LIKE '%LOGOUT%'
     ORDER BY created_at DESC
     LIMIT 500`
  ).all();

  return json({ items: resultado.results || [] });
}

async function podeConsultarDevolucoes(request, env) {
  const session = await getSession(request, env);

  if (!session) {
    return null;
  }

  if (session.role === 'Administrador') {
    return session;
  }

  const modulos = await getModulesForUser(env, session);
  const devolucoes = modulos.find(function(modulo) {
    return modulo.id === 'DEVOLUCOES';
  });

  return devolucoes && devolucoes.permissions && devolucoes.permissions.view
    ? session
    : null;
}

async function listarDevolucoesDoSankhya(request, env) {
  const session = await podeConsultarDevolucoes(request, env);

  if (!session) {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  if (!env.SANKHYA_CLIENT_ID ||
      !env.SANKHYA_CLIENT_SECRET ||
      !env.SANKHYA_X_TOKEN) {
    return json({
      error: 'A integração com o Sankhya ainda não foi configurada.'
    }, 503);
  }

  const url = new URL(request.url);
    const podeVerTodos = ['Administrador', 'Gestor']
    .includes(session.role);

  const vendedorSolicitado = (
    url.searchParams.get('vendedor') || ''
  ).trim();

  if (
    vendedorSolicitado &&
    !/^\d{1,10}$/.test(vendedorSolicitado)
  ) {
    return json({ error: 'Código de vendedor inválido.' }, 400);
  }

  let vendedorFiltro = vendedorSolicitado;

  if (!podeVerTodos) {
    const codigoVinculado = String(
      await obterVendedorVinculado(env, session.user_id) || ''
    ).trim();

    if (!/^\d{1,10}$/.test(codigoVinculado)) {
      return json({
        error: 'Seu usuário não possui um vendedor válido vinculado.'
      }, 403);
    }

    if (
      vendedorSolicitado &&
      Number(vendedorSolicitado) !== Number(codigoVinculado)
    ) {
      return json({
        error: 'Você pode consultar somente suas próprias devoluções.'
      }, 403);
    }

    vendedorFiltro = codigoVinculado;
  }

  const filtroVendedorSQL = vendedorFiltro
    ? '  AND CAB.CODVEND = ' + Number(vendedorFiltro)
    : '';
  const hoje = new Date();
  const mesAnterior = new Date();
  mesAnterior.setMonth(mesAnterior.getMonth() - 1);

  const inicio = dataSankhyaValida(
    url.searchParams.get('inicio'),
    mesAnterior
  );

  const fim = dataSankhyaValida(
    url.searchParams.get('fim'),
    hoje
  );

  try {
          const clientesPortal = await carregarClientesRentabilidade(env);

const redePorCodigoParceiro = new Map(
  clientesPortal.map(function(cliente) {
    return [
      String(cliente.codigoParceiro || '').trim(),
      String(cliente.rede || '').trim() || 'SEM REDE'
    ];
  })
);
    const accessToken = await obterTokenSankhya(env);

    const sqlDevolucoes = [
      'SELECT',
      '  TRUNC(CAB.DTNEG) AS DATA,',
      '  CAB.NUNOTA AS NUMERO_NOTA,',
      '  PAR.CODPARC AS COD_PARCEIRO,',
      '  PAR.NOMEPARC AS PARCEIRO,',
      '  PRO.DESCRPROD AS PRODUTO,',
      '  ITE.QTDNEG AS QTD_NEG,',
      '  ITE.VLRUNIT AS VLR_UNITARIO,',
            '  (',
      '    NVL(ITE.VLRTOT, 0)',
      '    - NVL(ITE.VLRDESC, 0)',
      '    + NVL(ITE.VLRSUBST, 0)',
      '    + NVL(CAB.VLRDESTAQUE, 0) * CASE',
      '        WHEN DEVBASE.BASE_RATEIO <> 0 THEN',
      '          (NVL(ITE.VLRTOT, 0) - NVL(ITE.VLRDESC, 0))',
      '          / DEVBASE.BASE_RATEIO',
      '        ELSE 1 / DEVBASE.QTD_ITENS',
      '      END',
            '  ) AS VALOR_TOTAL,',
      '  ITE.CODVOL AS UNIDADE_ITEM,',
      '  PRO.CODVOL AS UNIDADE_BASE,',
      '  CONV.QTD_CADASTROS AS QTD_CONVERSOES,',
      '  CONV.OPERACAO AS OPERACAO_CONVERSAO,',
      '  CONV.FATOR AS FATOR_CONVERSAO',
      'FROM TGFITE ITE',
      'INNER JOIN TGFCAB CAB ON CAB.NUNOTA = ITE.NUNOTA',
      'LEFT JOIN TGFPRO PRO ON PRO.CODPROD = ITE.CODPROD',
            'LEFT JOIN (',
      '  SELECT',
      '    CODPROD,',
      '    CODVOL,',
      '    TRIM(CONTROLE) AS CONTROLE,',
      '    COUNT(*) AS QTD_CADASTROS,',
      '    MAX(DIVIDEMULTIPLICA) AS OPERACAO,',
      '    MAX(QUANTIDADE) AS FATOR',
      '  FROM TGFVOA',
      '  GROUP BY CODPROD, CODVOL, TRIM(CONTROLE)',
      ') CONV',
      '  ON CONV.CODPROD = ITE.CODPROD',
      ' AND CONV.CODVOL = ITE.CODVOL',
      ' AND (',
      '   TRIM(ITE.CONTROLE) = CONV.CONTROLE',
      '   OR (',
      '     TRIM(ITE.CONTROLE) IS NULL',
      '     AND CONV.CONTROLE IS NULL',
      '   )',
      ' )',
      'LEFT JOIN TGFPAR PAR ON PAR.CODPARC = CAB.CODPARC',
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
      '  AND CAB.CODTIPOPER = 1202',
      "  AND CAB.TIPMOV = 'D'",
      "  AND CAB.STATUSNOTA = 'L'",
      filtroVendedorSQL,
      'ORDER BY CAB.DTNEG DESC'
    ].join('\n'); 

    const sqlFaturamento = [
  'SELECT',
  '  CAB.CODPARC AS COD_PARCEIRO,',
  '  NVL(SUM(CAB.VLRNOTA), 0) AS FATURAMENTO',
  'FROM TGFCAB CAB',
  'INNER JOIN TGFTOP TOP',
  '  ON TOP.CODTIPOPER = CAB.CODTIPOPER',
  ' AND TOP.DHALTER = CAB.DHTIPOPER',
  "WHERE CAB.DTNEG >= TO_DATE('" + inicio + "', 'YYYY-MM-DD')",
  "  AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
  "  AND CAB.TIPMOV = 'V'",
  "  AND CAB.STATUSNOTA = 'L'",
  "  AND UPPER(TRIM(TOP.DESCROPER)) = 'VENDA NF-E'",
  filtroVendedorSQL,
  'GROUP BY CAB.CODPARC'
].join(String.fromCharCode(10));

    const sqlVendedores = [
      'SELECT',
      '  CODVEND,',
      '  APELIDO',
      'FROM TGFVEN',
      'ORDER BY APELIDO, CODVEND'
    ].join('\n');

    const resultados = await Promise.all([
      executarConsultaSankhya(accessToken, sqlDevolucoes),

      podeVerTodos
        ? executarConsultaSankhya(accessToken, sqlFaturamento)
        : Promise.resolve([]),

      podeVerTodos
        ? executarConsultaSankhya(accessToken, sqlVendedores)
        : Promise.resolve([])
    ]);

    const vendedores = resultados[2].map(function(linha) {
      return {
        codigo: String(linha[0] ?? '').trim(),
        nome: String(linha[1] ?? '').trim()
      };
    }).filter(function(vendedor) {
      return /^\d{1,10}$/.test(vendedor.codigo);
    });

    const itens = resultados[0].map(function(linha) {
      return {
        data: converterDataSankhya(linha[0]),
        numeroNota: String(linha[1] || ''),
        codigoParceiro: String(linha[2] || ''),
        parceiro: String(linha[3] || ''),
        rede: redePorCodigoParceiro.get(
              String(linha[2] || '').trim()
        ) || 'SEM REDE',
        produto: String(linha[4] || ''),
        quantidade: numeroSankhya(linha[5]),
        valorUnitario: numeroSankhya(linha[6]),
                valorTotal: numeroSankhya(linha[7]),
        unidadeItem: String(linha[8] || '').trim(),
        unidadeBase: String(linha[9] || '').trim(),
        quantidadeConversoes: numeroSankhya(linha[10]),
        operacaoConversao: String(linha[11] || '').trim(),
        fatorConversao: numeroSankhya(linha[12])
      };
    });

    const faturamentoPorRede = resultados[1].reduce(function(acumulado, linha) {
  const codigoParceiro = String(linha[0] || '').trim();
  const rede = redePorCodigoParceiro.get(codigoParceiro) || 'SEM REDE';
  const valor = numeroSankhya(linha[1]);

  acumulado[rede] = Number(acumulado[rede] || 0) + valor;

  return acumulado;
}, {});

const faturamento = Object.keys(faturamentoPorRede).reduce(
  function(total, rede) {
    return total + Number(faturamentoPorRede[rede] || 0);
  },
  0
);

    const resposta = json({
      items: itens,
      vendedores,
      podeVerTodos,
      vendedorSelecionado: vendedorFiltro,
      podeVerImpacto: podeVerTodos,
      faturamento: podeVerTodos ? faturamento : null,
      faturamentoPorRede: podeVerTodos ? faturamentoPorRede : {}
    });

    resposta.headers.set('Cache-Control', 'no-store');
    return resposta;
  } catch (error) {
  console.error('Falha na consulta ao Sankhya:', error);

  return json({
    error: error.message || 'Não foi possível consultar as devoluções no Sankhya.'
  }, 502);
}
}

async function listarVendasRentabilidadeSankhya(request, env) {
  const session = await getSession(request, env);

  if (!session || session.role !== 'Administrador') {
    return json({ error: 'Acesso não autorizado.' }, 403);
  }

  if (!env.SANKHYA_CLIENT_ID ||
      !env.SANKHYA_CLIENT_SECRET ||
      !env.SANKHYA_X_TOKEN) {
    return json({
      error: 'A integração com o Sankhya ainda não foi configurada.'
    }, 503);
  }

  const url = new URL(request.url);
  const hoje = new Date();
  const mesAnterior = new Date(hoje);
  mesAnterior.setMonth(mesAnterior.getMonth() - 1);

  const inicio = dataSankhyaValida(
    url.searchParams.get('inicio'),
    mesAnterior
  );
  const fim = dataSankhyaValida(
    url.searchParams.get('fim'),
    hoje
  );

  try {
  const clientes = await carregarClientesRentabilidade(env);
  const clientesPorCodigo = new Map(
    clientes.map((cliente) => [cliente.codigoParceiro, cliente])
  );

  const accessToken = await obterTokenSankhya(env);

    const sqlVendas = [
      'SELECT',
      '  TRUNC(CAB.DTNEG) AS DATA,',
      '  CAB.NUNOTA AS NUMERO_NOTA,',
      '  PAR.CODPARC AS COD_PARCEIRO,',
      '  PAR.NOMEPARC AS PARCEIRO,',
      '  PRO.CODPROD AS COD_PRODUTO,',
      '  PRO.DESCRPROD AS PRODUTO,',
      '  ITE.QTDNEG AS QTD_NEG,',
      '  (NVL(ITE.VLRTOT, 0) - NVL(ITE.VLRDESC, 0)) AS VLR_LIQUIDO,',
      '  NVL(ITE.VLRSUBST, 0) AS VLR_ST',
      'FROM TGFITE ITE',
      'INNER JOIN TGFCAB CAB ON CAB.NUNOTA = ITE.NUNOTA',
      'INNER JOIN TGFTOP TOP',
      '  ON TOP.CODTIPOPER = CAB.CODTIPOPER',
      ' AND TOP.DHALTER = CAB.DHTIPOPER',
      'LEFT JOIN TGFPAR PAR ON PAR.CODPARC = CAB.CODPARC',
      'LEFT JOIN TGFPRO PRO ON PRO.CODPROD = ITE.CODPROD',
      "WHERE CAB.DTNEG >= TO_DATE('" + inicio + "', 'YYYY-MM-DD')",
      "  AND CAB.DTNEG < TO_DATE('" + fim + "', 'YYYY-MM-DD') + 1",
      "  AND CAB.TIPMOV = 'V'",
      "  AND CAB.STATUSNOTA = 'L'",
      "  AND CAB.CODTIPOPER IN (1101, 1107)",
      'ORDER BY CAB.DTNEG DESC, CAB.NUNOTA DESC, ITE.SEQUENCIA ASC'
    ].join(String.fromCharCode(10));

    const linhas = await executarConsultaSankhya(accessToken, sqlVendas);

    const items = linhas.map(function(linha) {
    const valorLiquido = numeroSankhya(linha[7]);
    const valorSt = numeroSankhya(linha[8]);
    const clienteCadastrado = clientesPorCodigo.get(
  String(linha[2] || '')
);

      return {
        data: converterDataVendasRentabilidade(linha[0]),
        numeroNota: String(linha[1] || ''),
        codigoParceiro: String(linha[2] || ''),
        parceiro: String(linha[3] || ''),
        cliente: clienteCadastrado
        ? clienteCadastrado.cliente
        : String(linha[3] || ''),
        rede: clienteCadastrado ? clienteCadastrado.rede : null,
        percentualContrato: clienteCadastrado
        ? clienteCadastrado.percentualContrato
        : null,
        percentualPromotoria: clienteCadastrado
        ? clienteCadastrado.percentualPromotoria
        : null,
        percentualComissao: clienteCadastrado
        ? clienteCadastrado.percentualComissao
        : null,
        codigoProduto: String(linha[4] || ''),
        produto: String(linha[5] || ''),
        quantidade: numeroSankhya(linha[6]),
        valorLiquido: valorLiquido,
        valorSt: valorSt,
        faturamentoBruto: valorLiquido + valorSt
      };
    });

    const resumo = items.reduce(function(total, item) {
      total.valorLiquido += item.valorLiquido;
      total.valorSt += item.valorSt;
      total.faturamentoBruto += item.faturamentoBruto;
      return total;
    }, {
      valorLiquido: 0,
      valorSt: 0,
      faturamentoBruto: 0
    });

    return json({
      inicio: inicio,
      fim: fim,
      totalItens: items.length,
      valorLiquido: resumo.valorLiquido,
      valorSt: resumo.valorSt,
      faturamentoBruto: resumo.faturamentoBruto,
      items: items
    });
  } catch (error) {
    console.error('Falha na consulta de vendas para rentabilidade:', error);

    return json({
      error: error.message || 'Não foi possível consultar as vendas no Sankhya.'
    }, 502);
  }
}

function converterDataVendasRentabilidade(valor) {
  const texto = String(valor || '').trim();

  const iso = texto.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) {
    return iso[1] + '-' + iso[2] + '-' + iso[3];
  }

  const brasileiro = texto.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  if (brasileiro) {
    return brasileiro[3] + '-' + brasileiro[2] + '-' + brasileiro[1];
  }

  const numeros = texto.replace(/\D/g, '').slice(0, 8);

  if (/^(19|20)\d{6}$/.test(numeros)) {
    return numeros.slice(0, 4) + '-' +
      numeros.slice(4, 6) + '-' +
      numeros.slice(6, 8);
  }

  if (/^\d{8}$/.test(numeros)) {
    return numeros.slice(4, 8) + '-' +
      numeros.slice(2, 4) + '-' +
      numeros.slice(0, 2);
  }

  return '';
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
    throw new Error('O Sankhya não retornou um token de acesso.');
  }

  return dados.access_token;
}

async function executarConsultaSankhya(accessToken, sql) {
  const resposta = await fetch(
    'https://api.sankhya.com.br/gateway/v1/mge/service.sbr' +
    '?serviceName=DbExplorerSP.executeQuery&outputType=json',
    {
      method: 'POST',
      headers: {
        'Authorization': 'Bearer ' + accessToken,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        serviceName: 'DbExplorerSP.executeQuery',
        requestBody: {
          sql: sql
        }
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

if (!dados.responseBody || !Array.isArray(dados.responseBody.rows)) {
  throw new Error(
    dados.statusMessage ||
    'O Sankhya retornou uma resposta sem linhas.'
  );
}

return dados.responseBody.rows;
}

function dataSankhyaValida(valor, padrao) {
  const texto = String(valor || '').trim();

if (/^\d{4}-\d{2}-\d{2}$/.test(texto)) {
    return texto;
  }

  return padrao.toISOString().slice(0, 10);
}

function converterDataSankhya(valor) {
  const texto = String(valor || '');

  const formatoIso = texto.match(/(\d{4})-(\d{2})-(\d{2})/);

  if (formatoIso) {
    return formatoIso[1] + '-' +
      formatoIso[2] + '-' +
      formatoIso[3];
  }

  const numeros = texto.replace(/\D/g, '');

  if (numeros.length >= 8) {
    return numeros.slice(4, 8) + '-' +
      numeros.slice(2, 4) + '-' +
      numeros.slice(0, 2);
  }

  return '';
}

function numeroSankhya(valor) {
  if (typeof valor === 'number') {
    return Number.isFinite(valor) ? valor : 0;
  }

  let texto = String(valor || '').trim();

  if (texto.includes(',')) {
  texto = texto.replace(/\./g, '').replace(',', '.');
  }

  const numero = Number(texto);
  return Number.isFinite(numero) ? numero : 0;
}

async function writeAudit(env, username, action, detail) {
  await env.DB.prepare(
    'INSERT INTO audit_log (id, created_at, username, action, detail) VALUES (?, ?, ?, ?, ?)'
  ).bind(crypto.randomUUID(), new Date().toISOString(), username, action, detail).run();
}

function normalizeUsername(value) {
  return String(value || '').trim().toLowerCase();
}

function normalizeEmail(value) {
  return String(value || '').trim().toLowerCase();
}

function validarNovaSenha(senha) {
  const valor = String(senha || '');

  const valida =
    Array.from(valor).length >= 8 &&
    /\p{Lu}/u.test(valor) &&
    /[0-9]/.test(valor) &&
    /[^\p{L}\p{N}\s]/u.test(valor);

  return valida
    ? null
    : 'A senha deve ter no mínimo 8 caracteres, incluindo uma letra maiúscula, um número e um caractere especial, como @, !, # ou %.';
}

function validateAccount(username, email, password) {
  if (username.length < 3) throw new Error('O usuário precisa ter pelo menos 3 caracteres.');
  if (!email.includes('@')) throw new Error('Informe um e-mail válido.');
  if (password.length < 8) throw new Error('A senha precisa ter pelo menos 8 caracteres.');
}

async function verifyPassword(password, user) {
  if (user.password_algorithm !== 'pbkdf2-sha256') return false;
  return (await hashPassword(password, user.password_salt)) === user.password_hash;
}

async function hashPassword(password, salt) {
  const key = await crypto.subtle.importKey(
    'raw',
    new TextEncoder().encode(password),
    'PBKDF2',
    false,
    ['deriveBits']
  );
  const bits = await crypto.subtle.deriveBits({
    name: 'PBKDF2',
    salt: base64UrlToBytes(salt),
    iterations: PASSWORD_ITERATIONS,
    hash: 'SHA-256'
  }, key, 256);
  return bytesToBase64Url(new Uint8Array(bits));
}

async function sha256(value) {
  const buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  return bytesToBase64Url(new Uint8Array(buffer));
}

function randomToken(byteLength) {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return bytesToBase64Url(bytes);
}

function bytesToBase64Url(bytes) {
  let text = '';
  bytes.forEach((byte) => { text += String.fromCharCode(byte); });
  return btoa(text).replaceAll('+', '-').replaceAll('/', '_').replaceAll('=', '');
}

function base64UrlToBytes(value) {
  const padded = String(value).replaceAll('-', '+').replaceAll('_', '/')
    + '='.repeat((4 - String(value).length % 4) % 4);
  const text = atob(padded);
  return Uint8Array.from(text, (character) => character.charCodeAt(0));
}

function getCookie(request, name) {
  const value = request.headers.get('cookie') || '';
  const item = value.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${name}=`));
  return item ? decodeURIComponent(item.slice(name.length + 1)) : null;
}

function sessionCookie(token) {
  return `portal_session=${encodeURIComponent(token)}; Path=/; Max-Age=${SESSION_SECONDS}; HttpOnly; Secure; SameSite=Strict`;
}

function expiredSessionCookie() {
  return 'portal_session=; Path=/; Max-Age=0; HttpOnly; Secure; SameSite=Strict';
}

async function bodyAsJson(request) {
  try {
    return await request.json();
  } catch {
    return {};
  }
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=UTF-8',
      'cache-control': 'no-store',
      ...extraHeaders
    }
  });
}

function redirectToPortal() {
  return new Response(null, {
    status: 302,
    headers: { location: '/' }
  });
}

const APP_HTML = `<!doctype html>
<html lang="pt-BR">
  <head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Portal Casa do Croissant</title>

  <script>
  window.turnstileLoginPronto = function () {
    window.dispatchEvent(
      new Event('turnstile-login-pronto')
    );
  };
</script>

  <script
  src="https://challenges.cloudflare.com/turnstile/v0/api.js"
  async
  defer
></script>

  <style>
    :root {
      color-scheme: light;
      --verde: #1b744d;
      --texto: #123d2d;
      --erro: #a52b20;
    }

    * {
      box-sizing: border-box;
    }

    body {
      min-height: 100vh;
      margin: 0;
      font-family: Arial, sans-serif;
    }

    /* Inicialização */

    body.inicializando #login,
    body.inicializando #setup,
    body.inicializando #dashboard {
      display: none !important;
    }

    #inicializacao {
      display: none;
      min-height: 100vh;
      place-items: center;
      background: #f6f8f7;
      color: var(--texto);
      font-family: Arial, sans-serif;
      font-weight: 700;
    }

    body.inicializando #inicializacao {
      display: grid;
    }

    /* Login */

    .tela-login {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      padding: 24px;
      background:
        linear-gradient(rgba(8, 35, 25, .58), rgba(8, 35, 25, .58)),
        url('/imagens/WhatsApp%20Image%202026-08-28%20at%2015.08.14.jpeg');
      background-position: center;
      background-size: cover;
    }

    .cartao-login {
      width: 100%;
      max-width: 390px;
      padding: 30px 30px 16px;
      border-radius: 14px;
      background: rgba(255, 255, 255, .90);
      box-shadow: 0 15px 45px rgba(0, 0, 0, .35);
      text-align: center;
    }

    #loginError:empty {
  min-height: 0;
  margin-top: 0;
}

    .cartao-login h1 {
      margin: 0 0 6px;
      color: var(--texto);
      font-size: 28px;
    }

    .logo-login {
      width: 265px;
      max-width: 100%;
      height: 125px;
      margin: 0 auto 18px;
      object-fit: contain;
      filter: brightness(0) saturate(100%) invert(20%) sepia(24%)
        saturate(1217%) hue-rotate(104deg);
    }

    .campo-login {
      display: flex;
      align-items: center;
      height: 40px;
      margin-bottom: 24px;
      overflow: hidden;
      border: 1px solid #d9dfe6;
      border-radius: 6px;
      background: #fff;
      box-shadow: 0 2px 4px rgba(0, 0, 0, .18);
      transition: .15s;
    }

    .campo-login:focus-within {
      border-color: #76a9fa;
      box-shadow: 0 0 0 3px rgba(118, 169, 250, .45);
    }

    .campo-login span {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 42px;
      height: 100%;
      flex-shrink: 0;
      border-right: 1px solid #d9dfe6;
      color: #000;
    }

    .campo-login svg {
      width: 26px;
      height: 26px;
      fill: #000;
    }

    .campo-login input {
      width: 100%;
      height: 100%;
      padding: 0 10px;
      border: 0;
      outline: 0;
      background: #fff;
      color: #444;
      font-size: 15px;
    }

    .botao-entrar {
      width: 100%;
      padding: 12px;
      border: 0;
      border-radius: 7px;
      background: var(--verde);
      color: #fff;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
      transition: transform .12s ease, background .18s ease, box-shadow .18s ease;
    }

    .botao-entrar:hover {
      background: #35ad69;
      box-shadow: 0 5px 12px rgba(27, 116, 77, .28);
      transform: translateY(-1px);
    }

    .botao-entrar:active {
      background: #126d37;
      box-shadow: none;
      transform: scale(.96);
    }

    .botao-entrar:disabled {
      background: #126d37;
      cursor: wait;
    }

    .botao-entrar.entrando {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
    }

    .botao-entrar.entrando::before {
      content: '';
      width: 14px;
      height: 14px;
      border: 2px solid rgba(255, 255, 255, .45);
      border-top-color: #fff;
      border-radius: 50%;
      animation: girarLogin .7s linear infinite;
    }

    .link-recuperar {
      width: 100%;
      margin-top: 12px;
      border: 0;
      background: transparent;
      color: var(--verde);
      font-size: 14px;
      font-weight: bold;
      cursor: pointer;
    }

    .mensagem,
    .erro {
      min-height: 20px;
      margin-top: 14px;
      color: var(--erro);
      font-size: 14px;
    }

    .oculto {
      display: none !important;
    }

    /* Telas e formulários */

    .tela {
      display: grid;
      min-height: 100vh;
      place-items: center;
      padding: 24px;
      background: linear-gradient(135deg, #f5faf7, #eef4f1);
    }

    .cartao {
      width: min(100%, 440px);
      padding: 34px;
      border: 1px solid #d6e4dd;
      border-radius: 18px;
      background: #fff;
      box-shadow: 0 16px 42px rgba(5, 57, 37, .12);
    }

    .cartao label,
    .formulario label {
      display: block;
      margin: 16px 0 7px;
      font-size: 13px;
      font-weight: 700;
    }

    .cartao input {
      width: 100%;
      padding: 13px 14px;
      border: 1px solid #bdd1c7;
      border-radius: 9px;
      font-size: 16px;
    }

    .cartao button {
      width: 100%;
      margin-top: 22px;
      padding: 13px 16px;
      border: 0;
      border-radius: 9px;
      background: #075638;
      color: #fff;
      font-size: 15px;
      font-weight: 700;
      cursor: pointer;
    }

    .link {
      display: block;
      width: 100%;
      margin-top: 14px;
      background: transparent !important;
      color: #075638 !important;
      text-decoration: underline;
    }

    /* Estrutura do portal */

    .painel {
      display: flex;
      min-height: 100vh;
      background: #f6f8f7;
      color: #183128;
    }

    .menu {
      width: 250px;
      min-height: 100vh;
      flex-shrink: 0;
      padding: 28px 16px;
      background: #123d2d;
      color: #fff;
    }

    .barra-menu-mobile,
    .fechar-menu,
    .fundo-menu {
      display: none;
    }

    .perfil-menu {
  display:flex;
  align-items:center;
  gap:11px;
  margin:0 4px 22px;
  color:#fff;
  text-decoration:none;
}

.perfil-menu:hover {
  opacity:.88;
}

.avatar-menu {
  display:grid;
  width:58px;
  height:58px;
  flex:0 0 58px;
  place-items:center;
  overflow:hidden;
  border:2px solid #fff;
  border-radius:50%;
  background:#edf3f9;
  color:#789bd2;
  font-size:30px;
}

.avatar-menu img {
  width:100%;
  height:100%;
  object-fit:cover;
}

.perfil-menu strong,
.perfil-menu small {
  display:block;
}

.perfil-menu strong {
  font-size:17px;
  font-weight:500;
}

.perfil-menu small {
  margin-top:4px;
  color:#fff;
  font-size:13px;
  text-decoration:underline;
}

    .marca-portal {
      padding: 4px 12px 28px;
      font-size: 20px;
      font-weight: 700;
    }

    .marca-portal small {
      display: block;
      margin-top: 6px;
      color: #b7d7c6;
      font-size: 12px;
      font-weight: 400;
    }

    .nav-btn {
      display: block;
      width: 100%;
      margin: 4px 0;
      padding: 13px 12px;
      border: 0;
      border-radius: 8px;
      background: transparent;
      color: #d7e9df;
      text-align: left;
      font-size: 14px;
      cursor: pointer;
    }

    .nav-btn:hover,
    .nav-btn.ativo {
      background: #256e50;
      color: #fff;
    }

    .nav-btn--sair {
      margin-top: 24px;
      padding-top: 19px;
      border-top: 1px solid rgba(255, 255, 255, .18);
      border-radius: 0;
    }

    .conteudo {
      min-width: 0;
      flex: 1;
      padding: 38px;
    }

    .topo,
    .painel-cabecalho {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 16px;
    }

    .topo {
      align-items: flex-start;
      gap: 20px;
    }

    .topo h1 {
      margin: 0 0 8px;
      font-size: 27px;
    }

    .topo p {
      margin: 0;
      color: #66746d;
    }

    .tag {
      display: inline-block;
      padding: 6px 10px;
      border-radius: 999px;
      background: #e9f4ee;
      color: #075638;
      font-size: 13px;
      font-weight: 700;
    }

    /* Conteúdo */

    .visao {
      max-width: 940px;
      margin: 42px auto 0;
    }

    .boas-vindas {
      padding: 38px;
      border: 1px solid #d6e4dd;
      border-radius: 18px;
      background: #fff;
      text-align: center;
    }

    .boas-vindas p {
      max-width: 620px;
      margin: 12px auto;
      color: #52665d;
    }

    .grade {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(190px, 1fr));
      gap: 16px;
      margin-top: 22px;
    }

    .cartao-modulo {
      padding: 20px;
      border: 1px solid #d6e4dd;
      border-radius: 14px;
      background: #fff;
    }

    .cartao-modulo strong {
      display: block;
      color: var(--texto);
    }

    .cartao-modulo span {
      display: block;
      margin-top: 7px;
      color: #66746d;
      font-size: 13px;
    }

    .acao,
    .acao-secundaria {
      padding: 11px 14px;
      border-radius: 8px;
      font-weight: 700;
      cursor: pointer;
    }

    .acao {
      border: 0;
      background: #075638;
      color: #fff;
    }

    .acao-secundaria {
      padding: 10px 13px;
      border: 1px solid #a8c5b5;
      background: #fff;
      color: #075638;
    }

    .tabela-wrap {
      overflow: auto;
      border: 1px solid #d6e4dd;
      border-radius: 12px;
      background: #fff;
    }

    .tabela {
      width: 100%;
      min-width: 640px;
      border-collapse: collapse;
    }

    .tabela th,
    .tabela td {
      padding: 14px 16px;
      border-bottom: 1px solid #edf2ef;
      text-align: left;
      font-size: 14px;
    }

    .tabela th {
      color: #52665d;
      font-size: 12px;
      letter-spacing: .04em;
      text-transform: uppercase;
    }

    .formulario {
      max-width: 640px;
      padding: 24px;
      border: 1px solid #d6e4dd;
      border-radius: 14px;
      background: #fff;
    }

    .formulario input,
    .formulario select {
      width: 100%;
      padding: 11px 12px;
      border: 1px solid #bdd1c7;
      border-radius: 8px;
      font: inherit;
    }

    .linha-form {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 14px;
    }

    .acoes-form {
      display: flex;
      gap: 10px;
      margin-top: 20px;
    }

    .permissoes {
      display: grid;
      gap: 12px;
    }

    .permissao-item {
      padding: 16px;
      border: 1px solid #d6e4dd;
      border-radius: 12px;
      background: #fff;
    }

    .permissao-titulo {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      margin-bottom: 12px;
      font-weight: 700;
    }

    .checks {
      display: flex;
      flex-wrap: wrap;
      gap: 13px;
    }

    .checks label {
      display: flex;
      align-items: center;
      gap: 5px;
      color: #52665d;
      font-size: 13px;
    }

    .vazio {
      padding: 30px;
      border: 1px dashed #bdd1c7;
      border-radius: 12px;
      background: #fff;
      color: #66746d;
      text-align: center;
    }

    @keyframes girarLogin {
      to {
        transform: rotate(360deg);
      }
    }

         @media (max-width: 700px) {
       .painel {
         display:block;
       }

       body.menu-mobile-aberto {
         overflow:hidden;
       }

       .barra-menu-mobile {
         display:flex;
         align-items:center;
         padding:12px 16px 0;
       }

       .abrir-menu,
       .fechar-menu {
         display:inline-flex;
         align-items:center;
         justify-content:center;
         gap:8px;
         min-width:44px;
         min-height:44px;
         padding:10px 12px;
         border:0;
         border-radius:8px;
         background:#123d2d;
         color:#fff;
         font:inherit;
         font-size:14px;
         cursor:pointer;
       }

       .abrir-menu svg,
       .fechar-menu svg {
         width:22px;
         height:22px;
         flex-shrink:0;
       }

       .menu {
         position:fixed;
         inset:0 auto 0 0;
         z-index:1001;
         width:min(280px, calc(100vw - 48px));
         height:100vh;
         height:100dvh;
         min-height:0;
         padding:calc(12px + env(safe-area-inset-top, 0px)) 16px calc(24px + env(safe-area-inset-bottom, 0px));
         overflow-y:auto;
         overscroll-behavior:contain;
         visibility:hidden;
         transform:translateX(-100%);
         transition:transform .2s ease, visibility .2s;
       }

       .fechar-menu {
         display:flex;
         margin:0 0 12px auto;
         background:#256e50;
       }

       .fundo-menu {
         position:fixed;
         inset:0;
         z-index:1000;
         background:rgba(9, 30, 22, .48);
       }

       .menu-mobile-aberto .menu {
         visibility:visible;
         transform:translateX(0);
       }

       .menu-mobile-aberto .fundo-menu {
         display:block;
       }

       .menu :focus-visible,
       .abrir-menu:focus-visible {
         outline:3px solid #f6be4b;
         outline-offset:2px;
       }

       .conteudo {
         padding:22px 16px 32px;
       }

       .topo {
         flex-direction:column;
         align-items:flex-start;
         gap:10px;
       }

       .visao {
         margin-top:24px;
       }

       .linha-form,
       .grade-dashboards {
         grid-template-columns:1fr;
       }

       .cartao {
         padding:24px;
       }
     }
     @media (prefers-reduced-motion: reduce) {
       .menu { transition:none; }
     }
  .nav-btn--com-contador {
  display:flex;
  align-items:center;
  justify-content:space-between;
  gap:12px;
}

.contador-pendentes {
  display:inline-flex;
  min-width:20px;
  height:20px;
  align-items:center;
  justify-content:center;
  padding:0 6px;
  border-radius:999px;
  background:#f6be4b;
  color:#123d2d;
  font-size:12px;
  font-weight:700;
}

.contador-pendentes[hidden] {
  display:none;
}
</style>
</head>
  <body class="inicializando">
  <div id="inicializacao" role="status">Carregando portal...</div>
    <section id="login" class="tela-login">
      <form id="formLogin" class="cartao-login">
        <h1>Acesso Portal</h1>
        <img
  class="logo-login"
   src="/imagens/logo.png"
  alt="Casa do Croissant"
>

<div class="campo-login">
  <span>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2c-4.42 0-8 2.24-8 5v1h16v-1c0-2.76-3.58-5-8-5z"></path>
    </svg>
  </span>

  <input
    id="username"
    placeholder="Usuário"
    autocomplete="username"
    required
  >
</div>

<div class="campo-login">
  <span>
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17 8h-1V6a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v10h14V10a2 2 0 0 0-2-2zm-7-2a2 2 0 0 1 4 0v2h-4V6zm3 9.73V18h-2v-2.27A2 2 0 1 1 13 15.73z"></path>
    </svg>
  </span>

  <input
    id="password"
    type="password"
    placeholder="Senha"
    autocomplete="current-password"
    required
  >
</div>

<div
  class="cf-turnstile"
  data-sitekey="0x4AAAAAAE_LBGpATur3btRW"
  data-theme="light"
  data-action="login"
  data-callback="turnstileLoginPronto"
></div>

<button
  id="loginButton"
  class="botao-entrar"
  type="submit"
>
  ↪ Entrar
</button>
        <button id="forgotPassword" type="button" class="link-recuperar">Esqueci minha senha</button>
        <button id="setupLink" type="button" class="link oculto">Configurar primeiro acesso</button>
        <div id="loginError" class="mensagem" role="alert"></div>
      </form>
    </section>

    <section id="setup" class="tela oculto">
  <form id="formSetup" class="cartao">
    <div class="marca">
      <div class="marca__icone">C</div>

      <div>
        <h1>Primeiro acesso</h1>
        <small>Configuração protegida</small>
      </div>
    </div>

    <p>Crie o administrador inicial do portal novo.</p>

    <label for="setupUsername">Usuário</label>
    <input
      id="setupUsername"
      autocomplete="username"
      required
    >

    <label for="setupEmail">E-mail</label>
    <input
      id="setupEmail"
      type="email"
      autocomplete="email"
      required
    >

    <label for="setupPassword">Nova senha</label>
    <input
      id="setupPassword"
      type="password"
      autocomplete="new-password"
      minlength="8"
      required
    >

    <label for="setupToken">Código de configuração</label>
    <input
      id="setupToken"
      type="password"
      required
    >

    <div id="setupError" class="erro" role="alert"></div>

    <button id="setupButton" type="submit">
      Criar administrador
    </button>

    <button id="backToLogin" type="button" class="link">
      Voltar ao login
    </button>
  </form>
</section>

<main id="dashboard" class="painel oculto">
  <div class="barra-menu-mobile">
    <button id="abrirMenu" class="abrir-menu" type="button" aria-controls="menuLateral" aria-expanded="false">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
      <span>Menu</span>
    </button>
  </div>
  <div id="fundoMenu" class="fundo-menu" aria-hidden="true"></div>
  <aside id="menuLateral" class="menu" aria-label="Menu principal">
    <button id="fecharMenu" class="fechar-menu" type="button" aria-label="Fechar menu">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6"/></svg>
    </button>
  <a class="perfil-menu" href="/perfil" aria-label="Abrir perfil">
    <span id="avatarMenu" class="avatar-menu">👤</span>

    <span>
      <strong id="nomePerfilMenu">Perfil</strong>
      <small>Perfil</small>
    </span>
  </a>

  <div class="marca-portal">
      Casa do Croissant
      <small>Portal interno</small>
    </div>

    <nav id="menuPortal">
      <button
        class="nav-btn ativo"
        type="button"
        data-view="inicio"
      >
        Página inicial
      </button>

      <button
  id="navDashboards"
  class="nav-btn"
  type="button"
  data-view="dashboards"
  data-module="DASHBOARDS"
>
  Dashboards
</button>

<a
  class="nav-btn oculto"
  data-module="COMISSOES_CADASTRO"
  href="/comissoes/vendedores"
  style="display:block;text-decoration:none;"
>
  Vendedores / Comissões
</a>

<a
  class="nav-btn oculto"
  data-module="COMISSOES_RELATORIO"
  href="/comissoes/demonstrativo"
  style="display:block;text-decoration:none;"
>
  Demonstrativo de Comissões
</a>

<a
  class="nav-btn oculto"
  data-module="COMISSOES_FECHAMENTO"
  href="/comissoes/fechamentos"
  style="display:block;text-decoration:none;"
>
  Fechamento de Comissões
</a>

<button
  id="navDre"
  class="nav-btn oculto"
  type="button"
  data-view="dre"
  data-module="DRE"
>
  DRE
</button>

            <button
        id="navClientes"
        class="nav-btn oculto"
        type="button"
        data-view="clientes"
        data-module="CLIENTES"
      >
        Clientes
      </button>

      <button
        id="navProdutos"
        class="nav-btn oculto"
        type="button"
        data-view="produtos"
        data-module="PRODUTOS"
      >
        Produtos
      </button>

      <button
        class="nav-btn"
        type="button"
        data-view="investimentos"
        data-module="INVESTIMENTOS"
      >
        Investimentos
      </button>

      <button
       id="navInvestimentosPendentes"
       class="nav-btn nav-btn--com-contador"
       type="button"
       data-view="pendentes"
       data-module="INVESTIMENTOS_PENDENTES"
      > 
      <span>Investimentos pendentes</span>
      <span id="contadorPendentes" class="contador-pendentes" hidden>0</span>
     </button>

      <button
        id="navUsuarios"
        class="nav-btn"
        type="button"
        data-view="usuarios"
        data-module="USUARIOS"
      >
        Usuários cadastrados
      </button>

      <button
        class="nav-btn"
        type="button"
        data-view="historico"
        data-module="HISTORICO"
      >
        Histórico de ações
      </button>

      <button
        id="navAcessos"
        class="nav-btn"
        type="button"
        data-view="acessos"
        data-module="ACESSOS"
      >
        Acessos
      </button>

      <button
        id="logout"
        class="nav-btn nav-btn--sair"
        type="button"
      >
        Sair
      </button>
    </nav>
  </aside>

  <section id="conteudoPortal" class="conteudo">
    <header class="topo">
      <div>
        <h1 id="tituloPagina">Página inicial</h1>
        <p id="greeting"></p>
      </div>

      <span id="role" class="tag"></span>
    </header>

    ${paginaInicialPage()}

    <section id="viewUsuarios" class="visao oculto">
      <div class="painel-cabecalho">
        <div>
          <h2>Usuários cadastrados</h2>
          <p>Cadastre os acessos da equipe ao novo portal.</p>
        </div>

        <button id="novoUsuario" class="acao" type="button">
          Novo usuário
        </button>
      </div>

      <form id="formUsuario" class="formulario oculto">
        <h3>Novo usuário</h3>

        <div class="linha-form">
          <div>
            <label for="novoNome">Usuário</label>
            <input
              id="novoNome"
              required
              minlength="3"
              autocomplete="username"
            >
          </div>

          <div>
            <label for="novoPerfil">Perfil</label>

            <select id="novoPerfil">
              <option>Colaborador</option>
              <option>Gestor</option>
              <option>Administrador</option>
            </select>
          </div>
        </div>

        <label for="novoEmail">E-mail</label>
        <input
          id="novoEmail"
          type="email"
          required
          autocomplete="email"
        >

        <label for="novaSenha">Senha inicial</label>
        <input
          id="novaSenha"
          type="password"
          required
          minlength="8"
          autocomplete="new-password"
        >

        <div id="erroUsuario" class="erro" role="alert"></div>

        <div class="acoes-form">
          <button class="acao" type="submit">
            Cadastrar usuário
          </button>

          <button
            id="cancelarUsuario"
            class="acao-secundaria"
            type="button"
          >
            Cancelar
          </button>
        </div>
      </form>

      <div id="listaUsuarios" class="tabela-wrap"></div>
    </section>

    <section id="viewAcessos" class="visao oculto">
      <div class="painel-cabecalho">
        <div>
          <h2>Acessos</h2>
          <p>Escolha quais operações cada usuário poderá realizar.</p>
        </div>
      </div>

      <div class="formulario">
        <label for="usuarioPermissoes">Usuário</label>
        <select id="usuarioPermissoes"></select>

        <div
          id="permissoesUsuario"
          class="permissoes"
          style="margin-top:20px"
        ></div>

        <div id="erroPermissoes" class="erro" role="alert"></div>

        <button id="salvarPermissoes" class="acao" type="button">
          Salvar acessos
        </button>
      </div>
    </section>

    <section id="viewEmMigracao" class="visao oculto">
      <div class="boas-vindas">
        <h2 id="tituloMigracao">Módulo em migração</h2>

        <p>
          Este módulo será incluído depois de concluirmos a adaptação segura
          dos dados e integrações do portal anterior.
        </p>
      </div>
    </section>
  </section>
</main>

    <script>
  const $ = (id) => document.getElementById(id);

  let loginAguardandoTurnstile = false;

window.addEventListener(
  'turnstile-login-pronto',
  function () {
    if (!loginAguardandoTurnstile) return;

    const token = document.querySelector(
      '[name="cf-turnstile-response"]'
    )?.value || '';

    if (!token) return;

    loginAguardandoTurnstile = false;

    $('formLogin').requestSubmit();
  }
);

  const login = $('login');
  const setup = $('setup');
  const dashboard = $('dashboard');
  const fecharMenuMobile = ${MENU_MOBILE_SCRIPT};

  let sessionData = null;
  let cachedUsers = [];
  let permissionModules = [];

  const moduleTitles = {
    investimentos: 'Investimentos',
    pendentes: 'Investimentos pendentes',
    devolucoes: 'Painel de devoluções',
    historico: 'Histórico de ações'
  };

  function show(view) {
    if (view !== 'dashboard') fecharMenuMobile();
    document.body.classList.remove('inicializando');
    $('inicializacao').classList.add('oculto');

    login.classList.toggle('oculto', view !== 'login');
    setup.classList.toggle('oculto', view !== 'setup');
    dashboard.classList.toggle('oculto', view !== 'dashboard');
  }

  function error(id, message) {
    $(id).textContent = message || '';
  }

  async function request(path, options = {}) {
    const response = await fetch(path, {
      headers: {
        'content-type': 'application/json',
        ...(options.headers || {})
      },
      ...options
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
  const erro = new Error(
    data.error || 'Não foi possível concluir esta ação.'
  );

  erro.code = data.code || '';

  throw erro;
}

    return data;
  }

  function html(value) {
    const node = document.createElement('span');
    node.textContent = value || '';
    return node.innerHTML;
  }

  function atualizarAvatarMenu(avatar, nome) {
  var destino = $('avatarMenu');

  if (!destino) {
    return;
  }

  if (avatar) {
    destino.innerHTML = '';

    var imagem = document.createElement('img');
    imagem.src = avatar;
    imagem.alt = 'Foto de perfil de ' + nome;

    destino.appendChild(imagem);
    return;
  }

  destino.textContent = '👤';
}

async function carregarPerfilNoMenu() {
  try {
    var dados = await request('/api/profile');

    $('nomePerfilMenu').textContent = dados.user.username;

    atualizarAvatarMenu(
      dados.avatar,
      dados.user.username
    );
  } catch {
    // O portal continua funcionando mesmo se a foto não carregar.
  }
}

  function hasModule(id) {
    return sessionData &&
      sessionData.modules.some((module) => module.id === id);
  }

  function openView(view) {
    fecharMenuMobile();
    if (view === 'dashboards') {
      window.location.href = '/dashboards';
      return;
    }

    if (view === 'dre') {
  window.location.href = '/dre';
  return;
}

        if (view === 'clientes') {
      window.location.href = '/rentabilidade/clientes';
      return;
    }

    if (view === 'produtos') {
      window.location.href = '/produtos';
      return;
    }

    if (view === 'dashboard-rentabilidade') {
      window.location.href = '/dashboard-rentabilidade';
      return;
    }

    if (view === 'dashboard-vendas') {
      window.location.href = '/dashboard-vendas';
      return;
    }

    if (view === 'investimentos') {
      window.location.href = '/investimentos';
      return;
    }

    if (view === 'pendentes') {
      window.location.href = '/investimentos-pendentes';
      return;
    }

    if (view === 'usuarios') {
      window.location.href = '/usuarios';
      return;
    }

    if (view === 'historico') {
      window.location.href = '/historico-acoes';
      return;
    }

    if (view === 'devolucoes') {
      window.location.href = '/devolucoes';
      return;
    }

    if (view === 'acessos') {
      window.location.href = '/acessos';
      return;
    }

    document
      .querySelectorAll('.visao')
      .forEach((item) => item.classList.add('oculto'));

    document
      .querySelectorAll('[data-view]')
      .forEach((item) => {
        item.classList.toggle(
          'ativo',
          item.dataset.view === view
        );
      });

    if (view === 'inicio') {
      $('tituloPagina').textContent = 'Página inicial';
      $('viewInicio').classList.remove('oculto');
      return;
    }

    if (view === 'usuarios') {
      $('tituloPagina').textContent = 'Usuários cadastrados';
      $('viewUsuarios').classList.remove('oculto');
      loadUsers();
      return;
    }

    if (view === 'acessos') {
      $('tituloPagina').textContent = 'Acessos';
      $('viewAcessos').classList.remove('oculto');
      loadUsers();
      return;
    }

    $('tituloPagina').textContent =
      moduleTitles[view] || 'Módulo em migração';

    $('tituloMigracao').textContent =
      $('tituloPagina').textContent;

    $('viewEmMigracao').classList.remove('oculto');
  }

  var preparandoRentabilidade = false;

async function prepararRentabilidadeAoEntrar() {
  if (
    preparandoRentabilidade ||
    !hasModule('DASHBOARD_RENTABILIDADE')
  ) {
    return;
  }

  preparandoRentabilidade = true;

  try {
    var partes = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(new Date());

    var campos = {};

    partes.forEach(function (parte) {
      campos[parte.type] = parte.value;
    });

    var ano = Number(campos.year);
    var mesAtual = Number(campos.month);
    var hoje = campos.year + '-' + campos.month + '-' + campos.day;

    // Primeiro prepara os cards do mês atual.
    var ordem = [mesAtual];

    for (var mes = 1; mes < mesAtual; mes++) {
      ordem.push(mes);
    }

    for (var indice = 0; indice < ordem.length; indice++) {
      var numeroMes = ordem[indice];
      var mesTexto = String(numeroMes).padStart(2, '0');
      var inicio = ano + '-' + mesTexto + '-01';

      var ultimoDia = new Date(
        Date.UTC(ano, numeroMes, 0)
      ).getUTCDate();

      var fim = numeroMes === mesAtual
        ? hoje
        : ano + '-' + mesTexto + '-' +
          String(ultimoDia).padStart(2, '0');

      var parametros = new URLSearchParams({
        inicio: inicio,
        fim: fim
      });

            var resposta = await fetch(
        '/api/rentabilidade/dashboard?' + parametros.toString(),
        {
          credentials: 'same-origin',
          cache: 'no-store',
          headers: {
            'x-rentabilidade-preparar': '1'
          }
        }
      );

      if (!resposta.ok) {
        throw new Error(
          'Preparação da rentabilidade interrompida: HTTP ' +
          resposta.status
        );
      }

      await resposta.json();
    }
  } catch (erro) {
    // Não bloqueia a entrada no portal.
    // A página de rentabilidade pode retomar as consultas.
    console.warn(erro.message);
  } finally {
    preparandoRentabilidade = false;
  }
}

function startDashboard(data) {
    sessionData = data;
    window.dispatchEvent(new Event('portal-login'));
    prepararRentabilidadeAoEntrar();

    $('greeting').textContent =
      'Bem-vindo, ' + (data.user.nome || data.user.username) + '.';

    $('role').textContent = data.user.role;
    carregarPerfilNoMenu();

    document
      .querySelectorAll('[data-module]')
      .forEach((button) => {
        button.classList.toggle(
          'oculto',
          !hasModule(button.dataset.module)
        );
      });

    show('dashboard');
    atualizarContadorPendentes();
    openView('inicio');
  }

  async function atualizarContadorPendentes() {
  const contador = $('contadorPendentes');

  if (
    !contador ||
    !hasModule('INVESTIMENTOS_PENDENTES')
  ) {
    return;
  }

  try {
    const dados = await request('/api/investimentos/pendentes');
    const quantidade = Array.isArray(dados.investimentos)
      ? dados.investimentos.length
      : 0;

    contador.textContent = quantidade > 99
      ? '99+'
      : String(quantidade);

    contador.hidden = quantidade === 0;
  } catch (erro) {
    contador.hidden = true;
  }
}


  async function loadSession() {
    try {
      const data = await request('/api/me');
      startDashboard(data);
    } catch {
      const status = await request('/api/status');

      $('setupLink').classList.toggle(
        'oculto',
        status.hasUsers
      );

      show('login');
    }
  }

  async function loadUsers() {
    if (
      !sessionData ||
      sessionData.user.role !== 'Administrador'
    ) {
      return;
    }

    try {
      const data = await request('/api/users');

      cachedUsers = data.users;

      renderUsers();
      renderUserSelector();
    } catch (err) {
      error('erroUsuario', err.message);
    }
  }

  function renderUsers() {
    const target = $('listaUsuarios');

    if (!cachedUsers.length) {
      target.innerHTML =
        '<div class="vazio">Nenhum usuário cadastrado.</div>';
      return;
    }

    target.innerHTML =
      '<table class="tabela">' +
        '<thead>' +
          '<tr>' +
            '<th>Usuário</th>' +
            '<th>E-mail</th>' +
            '<th>Perfil</th>' +
            '<th>Acessos configurados</th>' +
          '</tr>' +
        '</thead>' +
        '<tbody>' +
          cachedUsers.map((user) =>
            '<tr>' +
              '<td><strong>' + html(user.username) + '</strong></td>' +
              '<td>' + html(user.email) + '</td>' +
              '<td>' + html(user.role) + '</td>' +
              '<td>' + Number(user.permission_count || 0) + '</td>' +
            '</tr>'
          ).join('') +
        '</tbody>' +
      '</table>';
  }

  function renderUserSelector() {
    const select = $('usuarioPermissoes');
    const previous = select.value;

    const nonAdmins = cachedUsers.filter(
      (user) => user.role !== 'Administrador'
    );

    select.innerHTML =
      '<option value="">Selecione um usuário</option>' +
      nonAdmins.map((user) =>
        '<option value="' + html(user.id) + '">' +
          html(user.username) +
          ' — ' +
          html(user.role) +
        '</option>'
      ).join('');

    if (nonAdmins.some((user) => user.id === previous)) {
      select.value = previous;
    }
  }

  async function loadPermissions() {
    const userId = $('usuarioPermissoes').value;

    $('permissoesUsuario').innerHTML = '';
    error('erroPermissoes');

    if (!userId) {
      return;
    }

    try {
      const data = await request(
        '/api/users/' +
        encodeURIComponent(userId) +
        '/permissions'
      );

      permissionModules = data.modules;

      $('permissoesUsuario').innerHTML = data.modules.map((module) =>
        '<div class="permissao-item" data-permission="' +
          html(module.id) +
        '">' +
          '<div class="permissao-titulo">' +
            html(module.name) +
          '</div>' +

          '<div class="checks">' +
            '<label>' +
              '<input data-key="view" type="checkbox" ' +
              (module.can_view ? 'checked' : '') +
              '> Consultar' +
            '</label>' +

            '<label>' +
              '<input data-key="create" type="checkbox" ' +
              (module.can_create ? 'checked' : '') +
              '> Incluir' +
            '</label>' +

            '<label>' +
              '<input data-key="update" type="checkbox" ' +
              (module.can_update ? 'checked' : '') +
              '> Alterar' +
            '</label>' +

            '<label>' +
              '<input data-key="delete" type="checkbox" ' +
              (module.can_delete ? 'checked' : '') +
              '> Excluir' +
            '</label>' +

            '<label>' +
              '<input data-key="configure" type="checkbox" ' +
              (module.can_configure ? 'checked' : '') +
              '> Configurar' +
            '</label>' +
          '</div>' +
        '</div>'
      ).join('');
    } catch (err) {
      error('erroPermissoes', err.message);
    }
  }

  async function savePermissions() {
    const userId = $('usuarioPermissoes').value;

    if (!userId) {
      error('erroPermissoes', 'Selecione um usuário.');
      return;
    }

    const permissions = Array
      .from(document.querySelectorAll('[data-permission]'))
      .map((item) => {
        const checked = (key) =>
          item.querySelector('[data-key="' + key + '"]').checked;

        return {
          moduleId: item.dataset.permission,
          view: checked('view'),
          create: checked('create'),
          update: checked('update'),
          delete: checked('delete'),
          configure: checked('configure')
        };
      });

    try {
      await request(
        '/api/users/' +
        encodeURIComponent(userId) +
        '/permissions',
        {
          method: 'PUT',
          body: JSON.stringify({ permissions })
        }
      );

      error('erroPermissoes', 'Acessos salvos.');
      $('erroPermissoes').style.color = '#075638';

      await loadUsers();
    } catch (err) {
      $('erroPermissoes').style.color = '';
      error('erroPermissoes', err.message);
    }
  }

  $('formLogin').addEventListener('submit', async (event) => {
    event.preventDefault();

    error('loginError');

    const button = $('loginButton');

const turnstileToken = document.querySelector(
  '[name="cf-turnstile-response"]'
)?.value || '';

if (!turnstileToken) {
  loginAguardandoTurnstile = true;

  button.disabled = true;
  button.classList.add('entrando');
  button.textContent = 'Entrando...';

  return;
}

button.disabled = true;
    button.classList.add('entrando');
    button.textContent = 'Entrando...';

let aguardandoNovoToken = false;

    try {
      await request('/api/login', {
        method: 'POST',
        body: JSON.stringify({
  username: $('username').value,
  password: $('password').value,
  turnstileToken: turnstileToken
})
      });

      await loadSession();
    } catch (err) {
  if (err.code === 'TURNSTILE_INVALIDO') {
    loginAguardandoTurnstile = true;
    aguardandoNovoToken = true;

    if (window.turnstile) {
      window.turnstile.reset();
    }

    return;
  }

  error('loginError', err.message);
      if (window.turnstile) {
        window.turnstile.reset();
      }
    } finally {
      if (aguardandoNovoToken) {
  return;
}

button.disabled = false;
button.classList.remove('entrando');
button.textContent = '↪ Entrar';
    }
  });

  $('setupLink').addEventListener('click', () => {
    show('setup');
  });

  $('forgotPassword').addEventListener('click', () => {
  window.location.href = '/recuperar-senha';
});

  $('backToLogin').addEventListener('click', () => {
    show('login');
  });

  $('formSetup').addEventListener('submit', async (event) => {
    event.preventDefault();

    error('setupError');

    const button = $('setupButton');

    button.disabled = true;

    try {
      await request('/api/bootstrap', {
        method: 'POST',
        body: JSON.stringify({
          username: $('setupUsername').value,
          email: $('setupEmail').value,
          password: $('setupPassword').value,
          setupToken: $('setupToken').value
        })
      });

      await loadSession();
    } catch (err) {
      error('setupError', err.message);
    } finally {
      button.disabled = false;
    }
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-view]');

    if (button && !button.classList.contains('oculto')) {
      openView(button.dataset.view);
    }
  });

  $('novoUsuario').addEventListener('click', () => {
    $('formUsuario').reset();
    error('erroUsuario');

    $('formUsuario').classList.remove('oculto');
    $('novoNome').focus();
  });

  $('cancelarUsuario').addEventListener('click', () => {
    $('formUsuario').classList.add('oculto');
  });

  $('formUsuario').addEventListener('submit', async (event) => {
    event.preventDefault();

    error('erroUsuario');

    try {
      await request('/api/users', {
        method: 'POST',
        body: JSON.stringify({
          username: $('novoNome').value,
          email: $('novoEmail').value,
          password: $('novaSenha').value,
          role: $('novoPerfil').value
        })
      });

      $('formUsuario').classList.add('oculto');

      await loadUsers();
    } catch (err) {
      error('erroUsuario', err.message);
    }
  });

  $('usuarioPermissoes').addEventListener(
    'change',
    loadPermissions
  );

  $('salvarPermissoes').addEventListener(
    'click',
    savePermissions
  );

  $('logout').addEventListener('click', async () => {
    await request('/api/logout', {
      method: 'POST'
    });

    await loadSession();
  });

  loadSession();
  
</script>
  </body>
</html>`;
