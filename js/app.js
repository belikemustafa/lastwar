(function () {
  window.LW = window.LW || {};

  const ROUTES = {
    home: () => window.LW.views.home,
    heroes: () => window.LW.views.heroes,
    formations: () => window.LW.views.formations,
    advisor: () => window.LW.views.advisor,
    battle: () => window.LW.views.battle,
    powerups: () => window.LW.views.powerups,
    infographics: () => window.LW.views.infographics,
    'desert-storm': () => window.LW.views.desertStorm,
    seasons: () => window.LW.views.seasons,
    levelup: () => window.LW.views.levelup
  };

  const GUIDE_ROUTES = new Set(['formations', 'powerups', 'infographics', 'desert-storm', 'seasons', 'levelup']);

  const mainEl = document.getElementById('appMain');
  const drawerEl = document.getElementById('sectionDrawer');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalContent = document.getElementById('modalContent');
  const toastEl = document.getElementById('toast');
  const themeBtn = document.getElementById('themeToggle');
  let toastTimer = null;

  // ---------- Toast ----------
  window.LW.toast = function (msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
  };

  // ---------- Modal ----------
  window.LW.openModal = function (html) {
    modalContent.innerHTML = html;
    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    const closeBtn = modalContent.querySelector('#closeModalBtn');
    if (closeBtn) closeBtn.addEventListener('click', window.LW.closeModal);
  };

  window.LW.closeModal = function () {
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
  };

  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) window.LW.closeModal();
  });

  // ---------- Drawer ----------
  function openDrawer() {
    drawerEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    drawerEl.hidden = true;
    document.body.style.overflow = '';
  }

  document.getElementById('menuToggle').addEventListener('click', openDrawer);
  document.getElementById('bottomMoreBtn').addEventListener('click', openDrawer);
  document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
  drawerEl.addEventListener('click', (e) => {
    if (e.target === drawerEl) closeDrawer();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      window.LW.closeModal();
    }
  });

  // ---------- Theme Toggle ----------
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    themeBtn.querySelector('.theme-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
    try { localStorage.setItem('lw_theme', theme); } catch (e) {}
  }

  const savedTheme = (() => {
    try { return localStorage.getItem('lw_theme') || 'dark'; } catch (e) { return 'dark'; }
  })();
  applyTheme(savedTheme);

  themeBtn.addEventListener('click', () => {
    const curr = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(curr === 'dark' ? 'light' : 'dark');
  });

  // ---------- Navigation / Router ----------
  function updateActiveNav(route) {
    document.querySelectorAll('[data-route]').forEach((el) => {
      if (el.classList.contains('dnav-btn') || el.classList.contains('qpill') || el.classList.contains('bnav-btn')) {
        el.classList.toggle('active', el.dataset.route === route);
      }
    });
    const moreBtn = document.getElementById('bottomMoreBtn');
    moreBtn.classList.toggle('active', GUIDE_ROUTES.has(route));

    const activePill = document.querySelector(`.qpill[data-route="${route}"]`);
    if (activePill && activePill.scrollIntoView) {
      activePill.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }

  window.LW.navigate = function (route, pushHash = true) {
    const clean = ROUTES[route] ? route : 'home';
    closeDrawer();
    window.LW.closeModal();

    if (pushHash && window.location.hash !== '#' + clean) {
      window.location.hash = '#' + clean;
    }

    mainEl.innerHTML = '';
    const renderFn = ROUTES[clean]();
    renderFn(mainEl);
    updateActiveNav(clean);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Global click delegation for [data-route]
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-route]');
    if (!target) return;
    e.preventDefault();
    window.LW.navigate(target.dataset.route);
  });

  window.addEventListener('hashchange', () => {
    const route = (window.location.hash || '#home').replace('#', '');
    window.LW.navigate(route, false);
  });

  // Register Service Worker for offline phone support
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  // Initial render
  const initialRoute = (window.location.hash || '#home').replace('#', '');
  window.LW.navigate(initialRoute, false);
})();
