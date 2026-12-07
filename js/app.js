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

  const INTEL_ROUTES = new Set(['formations', 'powerups', 'infographics', 'desert-storm', 'seasons', 'levelup']);

  const mainEl = document.getElementById('appMain');
  const drawerEl = document.getElementById('sectionDrawer');
  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalContent = document.getElementById('modalContent');
  const toastEl = document.getElementById('toast');
  const clockTimeEl = document.getElementById('serverClockTime');
  const clockBtn = document.getElementById('serverClockBtn');
  let toastTimer = null;

  // Hydrate static SVG icons in bottom nav and drawer
  document.querySelectorAll('[data-ico]').forEach((el) => {
    const ico = window.LW.icons[el.dataset.ico];
    if (ico) el.innerHTML = ico;
  });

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

  // ---------- Live Server #1821 Clock (UTC-2 Apocalypse Time) ----------
  function tickServerClock() {
    const st = window.LW.getServerTime();
    if (clockTimeEl) clockTimeEl.textContent = st.timeStr;

    // Live-update any telemetry widgets currently on screen
    const liveReset = document.getElementById('liveResetVal');
    const liveArms = document.getElementById('liveArmsVal');
    const liveSt = document.getElementById('liveServerTimeVal');
    if (liveReset) liveReset.textContent = st.resetStr;
    if (liveArms) liveArms.textContent = `${st.armsRaceBlock} (${st.armsRaceRem})`;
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
          <h3 style="margin:2px 0 0;font-family:var(--font-display);text-transform:uppercase;">Server #1821 Live Clock</h3>
        </div>
        <button class="icon-btn" id="closeModalBtn" aria-label="Close">✕</button>
      </div>

      <div class="card-subtle mt-12" style="text-align:center;border-color:rgba(240,180,41,0.4);">
        <div class="text-xs text-muted">CURRENT SERVER #1821 TIME</div>
        <div class="kpi-num text-accent mono mt-8" id="modalServerClock">${st.dayFull}, ${st.timeStr} ST</div>
        <div class="text-xs text-muted mt-8">Daily Reset (00:00 ST) equals <strong>${st.localResetStr}</strong> in your local time</div>
      </div>

      <div class="grid-2 mt-12">
        <div class="card-subtle">
          <div class="tele-label">Daily Reset Countdown</div>
          <div class="tele-val text-accent" id="modalResetClock">${st.resetStr}</div>
        </div>
        <div class="card-subtle">
          <div class="tele-label">Active VS Duel Day</div>
          <div class="tele-val">${vsToday.theme} (${vsToday.vp})</div>
        </div>
      </div>

      <div class="card-subtle mt-8">
        <div class="tele-label">Current 4-Hour Arms Race Window</div>
        <div class="tele-val" id="modalArmsClock">${st.armsRaceBlock} • next in ${st.armsRaceRem}</div>
        <div class="text-xs text-muted mt-8">Arms Race blocks rotate every 4 hours at 00:00, 04:00, 08:00, 12:00, 16:00, and 20:00 Server Time.</div>
      </div>
    `);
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
  drawerEl.addEventListener('click', (e) => { if (e.target === drawerEl) closeDrawer(); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      window.LW.closeModal();
    }
  });

  // ---------- Router ----------
  function updateActiveNav(route) {
    document.querySelectorAll('[data-route]').forEach((el) => {
      if (el.classList.contains('dnav-btn') || el.classList.contains('qpill') || el.classList.contains('bnav-btn')) {
        el.classList.toggle('active', el.dataset.route === route);
      }
    });
    const moreBtn = document.getElementById('bottomMoreBtn');
    moreBtn.classList.toggle('active', INTEL_ROUTES.has(route));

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
    tickServerClock();
    window.scrollTo({ top: 0, behavior: 'instant' });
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
