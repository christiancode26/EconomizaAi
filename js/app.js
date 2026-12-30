import { iniciarCadastro } from './registration.js';
import { iniciarDashboard } from './dashboard-view.js';
import { carregarDados, salvarDados } from './storage.js';

const sidebar = document.querySelector('#sidebar');
const menuToggle = document.querySelector('.menu-toggle');
const links = [...sidebar.querySelectorAll('a')];
const pageTitle = document.querySelector('#page-title');
const description = document.querySelector('#description');
const content = document.querySelector('#content');
const desktop = window.matchMedia('(min-width: 64rem)');

const carregamento = await carregarDados();
let estado = carregamento.ok ? carregamento.dados : null;
if (estado === null) {
  document.querySelector('#storage-error').textContent =
    `${carregamento.erro} Os dados existentes foram preservados. Apenas a navegação está disponível.`;
}

const aplicacao = {
  get dados() { return estado; },
  async salvar(proximo) {
    const resultado = await salvarDados(proximo, undefined, estado);
    if (resultado.ok) {
      estado = resultado.dados;
      atualizarDashboard();
    }
    return resultado;
  },
};

const dashboard = document.querySelector('#dashboard');
const atualizarDashboard = iniciarDashboard(aplicacao);
const alternarCadastro = iniciarCadastro(aplicacao);

function setMenuOpen(open) {
  if (!open && sidebar.contains(document.activeElement)) {
    menuToggle.focus();
  }
  sidebar.hidden = !open;
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}

function showSection(moveFocus = true) {
  let activeLink = links.find(link => link.hash === location.hash);
  if (!activeLink) {
    activeLink = sidebar.querySelector('[href="#/dashboard"]');
    history.replaceState(null, '', activeLink.hash);
  }

  for (const link of links) {
    link.removeAttribute('aria-current');
  }
  activeLink.setAttribute('aria-current', 'page');
  pageTitle.textContent = activeLink.title;
  document.title = `${activeLink.title} | EconomizaAi`;
  const transacoes = activeLink.hash === '#/transactions';
  const visaoGeral = activeLink.hash === '#/dashboard';
  dashboard.hidden = !visaoGeral;
  description.closest('.placeholder').hidden = transacoes || visaoGeral;
  alternarCadastro(transacoes, visaoGeral);
  description.textContent = activeLink.dataset.description;

  if (!desktop.matches) setMenuOpen(false);
  if (moveFocus) content.focus();
}

menuToggle.addEventListener('click', () => setMenuOpen(sidebar.hidden));
desktop.addEventListener('change', () => setMenuOpen(desktop.matches));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !desktop.matches && !sidebar.hidden) {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

// Selecionar a seção atual não dispara hashchange.
sidebar.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (link?.hash === location.hash && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    event.preventDefault();
    showSection();
  }
});

window.addEventListener('hashchange', () => showSection());
setMenuOpen(desktop.matches);
showSection(false);
