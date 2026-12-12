(function () {
  window.LW = window.LW || {};

  const ROUTES = {
    home: () => (el) => window.LW.views.home(el),
    heroes: () => (el) => window.LW.views.heroes(el),
    gorilla: () => (el) => window.LW.views.gorilla(el),
    calculators: () => (el) => window.LW.views.calculators(el),
    tactics: () => (el) => window.LW.views.tacticsDeco(el, 'tactics'),
    decorations: () => (el) => window.LW.views.tacticsDeco(el, 'decorations'),
    formations: () => (el) => window.LW.views.formations(el),
    advisor: () => (el) => window.LW.views.advisor(el),
    battle: () => (el) => window.LW.views.battle(el),
    powerups: () => (el) => window.LW.views.powerups(el),
    infographics: () => (el) => window.LW.views.infographics(el),
    'desert-storm': () => (el) => window.LW.views.desertStorm(el),
    events: () => (el) => window.LW.views.events(el),
    professions: () => (el) => window.LW.views.professions(el),
    survivors: () => (el) => window.LW.views.survivors(el),
    drone: () => (el) => window.LW.views.droneTactics(el),
    seasons: () => (el) => window.LW.views.seasons(el),
    levelup: () => (el) => window.LW.views.levelup(el)
  };

  const MORE_ROUTES = new Set(['gorilla', 'calculators', 'tactics', 'decorations', 'formations', 'advisor', 'battle', 'powerups', 'events', 'professions', 'survivors', 'drone', 'seasons', 'levelup']);

  const mainEl = document.getElementById('appMain');
  const drawerEl = document.getElementById('sectionDrawer');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalContent = document.getElementById('modalContent');
  const toastEl = document.getElementById('toast');
  const clockTimeEl = document.getElementById('serverClockTime');
  const clockBtn = document.getElementById('serverClockBtn');
  const themeBtn = document.getElementById('themeToggle');
  let toastTimer = null;

  // Defensive Mobile Keyboard Stability (locks --stable-vh on width-change only, prevents jump/shift)
  (function initKeyboardStability() {
    const root = document.documentElement;
    let lastWidth = window.innerWidth;
    let preFocusScrollY = window.scrollY || 0;
    let blurTimer = null;

    function isTextInput(el) {
      if (!el || el.nodeType !== 1) return false;
      if (el.isContentEditable) return true;
      const tag = el.tagName;
      if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
      if (tag === 'INPUT') {
        const type = (el.type || 'text').toLowerCase();
        return !['checkbox', 'radio', 'range', 'button', 'submit', 'reset', 'file', 'color', 'hidden'].includes(type);
      }
      return false;
    }

    function updateStableVh(force) {
      const w = window.innerWidth;
      if (!force && (Math.abs(w - lastWidth) <= 2 || isTextInput(document.activeElement))) {
        return;
      }
      lastWidth = w;
      root.style.setProperty('--stable-vh', `${window.innerHeight}px`);
    }

    updateStableVh(true);
    window.addEventListener('resize', () => updateStableVh(false), { passive: true });
    window.addEventListener('orientationchange', () => {
      setTimeout(() => updateStableVh(true), 250);
    }, { passive: true });

    document.addEventListener('focusin', (e) => {
      if (!isTextInput(e.target)) return;
      clearTimeout(blurTimer);
      if (!root.classList.contains('kb-open')) {
        preFocusScrollY = window.scrollY || window.pageYOffset || 0;
      }
      root.classList.add('kb-open');
    }, { passive: true });

    document.addEventListener('focusout', (e) => {
      if (!isTextInput(e.target)) return;
      clearTimeout(blurTimer);
      blurTimer = setTimeout(() => {
        if (isTextInput(document.activeElement)) return;
        root.classList.remove('kb-open');
        const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
        const vvOffset = window.visualViewport ? window.visualViewport.offsetTop : 0;
        const currY = window.scrollY || window.pageYOffset || 0;
        if (vvOffset > 0 || currY > maxScroll) {
          const targetY = Math.min(maxScroll, Math.max(0, currY > maxScroll ? preFocusScrollY : currY));
          window.scrollTo(0, targetY);
        }
      }, 140);
    }, { passive: true });
  })();

  document.querySelectorAll('[data-ico]').forEach((el) => {
    const ico = window.LW.icons[el.dataset.ico];
    if (ico) el.innerHTML = ico;
  });

  // Theme Toggle (Default = Warm Stunning Light Bento like reference!)
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    const glyph = document.getElementById('themeGlyph');
    if (glyph) glyph.textContent = theme === 'dark' ? '☀' : '☾';
    try { localStorage.setItem('lw_theme_v4', theme); } catch (e) {}
  }
  const savedTheme = (() => {
    try { return localStorage.getItem('lw_theme_v4') || 'light'; } catch (e) { return 'light'; }
  })();
  applyTheme(savedTheme);
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const curr = document.documentElement.getAttribute('data-theme') || 'light';
      applyTheme(curr === 'dark' ? 'light' : 'dark');
    });
  }

  window.LW.toast = function (msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
  };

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

  // Live Server #1821 Clock (UTC-2 Apocalypse Time)
  function tickServerClock() {
    const st = window.LW.getServerTime();
    if (clockTimeEl) clockTimeEl.textContent = st.timeStr;

    const liveReset = document.getElementById('liveResetVal');
    const liveArms = document.getElementById('liveArmsVal');
    const liveSt = document.getElementById('liveServerTimeVal');
    if (liveReset) liveReset.textContent = st.resetStr;
    if (liveArms) liveArms.textContent = st.armsRaceBlock;
    if (liveSt) liveSt.textContent = `${st.dayShort} ${st.timeStr}`;

    const modalTime = document.getElementById('modalServerClock');
    const modalReset = document.getElementById('modalResetClock');
    const modalArms = document.getElementById('modalArmsClock');
    if (modalTime) modalTime.textContent = `${st.dayFull}, ${st.timeStr} ST`;
    if (modalReset) modalReset.textContent = st.resetStr;
    if (modalArms) modalArms.textContent = `${st.armsRaceBlock} • next in ${st.armsRaceRem}`;
  }

  tickServerClock();
  setInterval(tickServerClock, 1000);

  clockBtn.addEventListener('click', () => {
    const st = window.LW.getServerTime();
    const vsToday = window.LW.data.VS_SCHEDULE.find((d) => d.dayIndex === st.dayIndex) || window.LW.data.VS_SCHEDULE[0];
    window.LW.openModal(`
      <div class="sheet-handle"></div>
      <div class="row-between">
        <div>
          <span class="eyebrow">APOCALYPSE TIME (UTC-2)</span>
          <h3 style="margin:2px 0 0;">Server #1821 Live Clock</h3>
        </div>
        <button class="icon-btn" id="closeModalBtn" aria-label="Close">✕</button>
      </div>

      <div class="card-indigo mt-12" style="text-align:center;">
        <div class="tele-label">CURRENT SERVER #1821 TIME</div>
        <div class="kpi-num mono mt-8" style="color:#fdba74;" id="modalServerClock">${st.dayFull}, ${st.timeStr} ST</div>
        <div class="text-xs text-muted mt-8">Daily Reset (00:00 ST) = <strong>${st.localResetStr}</strong> local time</div>
      </div>

      <div class="grid-2 mt-12">
        <div class="card-subtle">
          <div class="tele-label">Daily Reset In</div>
          <div class="tele-val text-accent" id="modalResetClock">${st.resetStr}</div>
        </div>
        <div class="card-subtle">
          <div class="tele-label">Active VS Day</div>
          <div class="tele-val">${vsToday.theme} (${vsToday.vp})</div>
        </div>
      </div>

      <div class="card-subtle mt-8">
        <div class="tele-label">Current 4-Hour Arms Race Window</div>
        <div class="tele-val" id="modalArmsClock">${st.armsRaceBlock} • next in ${st.armsRaceRem}</div>
      </div>
    `);
  });

  function openDrawer() { drawerEl.hidden = false; document.body.style.overflow = 'hidden'; }
  function closeDrawer() { drawerEl.hidden = true; document.body.style.overflow = ''; }

  document.getElementById('menuToggle').addEventListener('click', openDrawer);
  document.getElementById('bottomMoreBtn').addEventListener('click', openDrawer);
  document.getElementById('closeDrawerBtn').addEventListener('click', closeDrawer);
  drawerEl.addEventListener('click', (e) => { if (e.target === drawerEl) closeDrawer(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeDrawer(); window.LW.closeModal(); } });

  function updateActiveNav(route) {
    document.querySelectorAll('[data-route]').forEach((el) => {
      if (el.classList.contains('dnav-btn') || el.classList.contains('qpill') || el.classList.contains('bnav-btn')) {
        const match = el.dataset.route === route || (el.dataset.route === 'tactics' && route === 'decorations' && el.classList.contains('dnav-btn'));
        el.classList.toggle('active', match);
      }
    });
    const moreBtn = document.getElementById('bottomMoreBtn');
    moreBtn.classList.toggle('active', MORE_ROUTES.has(route));

    const activePill = document.querySelector(`.qpill[data-route="${route}"]`);
    const quickStrip = document.getElementById('quickStrip');
    if (activePill && quickStrip) {
      const targetLeft = Math.max(0, activePill.offsetLeft - (quickStrip.clientWidth - activePill.offsetWidth) / 2);
      if (typeof quickStrip.scrollTo === 'function') {
        quickStrip.scrollTo({ left: targetLeft, behavior: 'smooth' });
      } else {
        quickStrip.scrollLeft = targetLeft;
      }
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
    ROUTES[clean]()(mainEl);
    updateActiveNav(clean);
    tickServerClock();
    window.scrollTo(0, 0);
  };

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

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }

  const initialRoute = (window.location.hash || '#home').replace('#', '');
  window.LW.navigate(initialRoute, false);
})();
