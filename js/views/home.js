window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.home = function (container) {
  const ico = window.LW.icons;
  const st = window.LW.getServerTime();
  const vsToday = window.LW.data.VS_SCHEDULE.find((d) => d.dayIndex === st.dayIndex) || window.LW.data.VS_SCHEDULE[0];

  container.innerHTML = `
    <!-- Velvet Indigo Hero Stage (Welcoming & Modern like Reference Image 1) -->
    <section class="cmd-hero">
      <div class="cmd-hero-grid">
        <div>
          <span class="badge" style="background:rgba(249,115,22,0.22);color:#fdba74;border:1px solid rgba(251,146,60,0.45);">WARZONE #1821 OFFICIAL HUB</span>
          <h1>Welcome to Server #1821 Command</h1>
          <p>Your clean phone-first companion for heroes, formations, Overlord Gorilla, calculators, Desert Storm map assignments &amp; HD JPEG alliance guides.</p>
          <div class="row-wrap">
            <button class="btn btn-white btn-sm" data-route="desert-storm">Desert Storm Map</button>
            <button class="btn btn-glass btn-sm" data-route="advisor">Analyze My Team</button>
          </div>
        </div>

        <div class="hero-showcase">
          <img src="assets/img/gorilla.jpg" alt="Overlord Gorilla" />
          <div style="min-width:0;">
            <span class="badge" style="background:rgba(74,222,128,0.18);color:#4ade80;">LIVE SERVER CLOCK</span>
            <div class="mono" style="font-size:1.15rem;font-weight:800;color:#ffffff;margin-top:4px;" id="liveServerTimeVal">${st.dayShort} ${st.timeStr}</div>
            <div class="text-xs" style="color:#bfc7df;margin-top:2px;">Reset in <strong id="liveResetVal" style="color:#fdba74;">${st.resetStr}</strong></div>
            <div class="text-xs" style="color:#9ca5c2;margin-top:2px;">Arms Race: <span id="liveArmsVal">${st.armsRaceBlock}</span></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Vibrant Accent Ribbon Strip (Reference Image 1 Style!) -->
    <div class="accent-ribbon">
      <div class="ribbon-main">
        <div>
          <div style="font-size:0.68rem;font-weight:800;letter-spacing:0.08em;color:#fdba74;">TODAY'S VS DUEL • ${vsToday.day.toUpperCase()}</div>
          <strong style="font-size:1.05rem;">${vsToday.theme} (${vsToday.vp})</strong>
          <div class="text-xs" style="color:#cbd5e1;margin-top:2px;">Spend: ${vsToday.spend.slice(0, 2).join(' • ')}</div>
        </div>
        <button class="btn btn-white btn-sm" data-route="levelup">VS Plan</button>
      </div>

      <button class="ribbon-pink" data-route="infographics" style="text-align:left;width:100%;">
        <div>
          <div style="font-size:0.68rem;font-weight:800;letter-spacing:0.08em;opacity:0.9;">ALLIANCE MEDIA VAULT</div>
          <strong style="font-size:1.05rem;">15 HD JPEG Guides</strong>
          <div class="text-xs" style="opacity:0.92;">One-tap save for chat</div>
        </div>
        <span style="background:rgba(255,255,255,0.25);padding:8px 12px;border-radius:999px;font-weight:800;font-size:0.78rem;">Download →</span>
      </button>
    </div>

    <!-- Warm Pastel Bento Grid (Clean, Welcoming & Fast on Phone!) -->
    <h2 class="section-title"><span class="st-text">Explore Warzone #1821 Tools</span> <small>TAP TO OPEN</small></h2>
    <div class="grid-2 grid-hub">
      <button class="bento-tile" data-route="heroes">
        <div class="bento-art bg-amber"><img src="assets/img/hero-kimberly.jpg" alt="Kimberly" /></div>
        <strong>Hero Cards (31)</strong>
        <small>Portraits, gear, skills &amp; S1–S5 buffs</small>
        <div class="bento-foot"><span class="text-xs text-muted">UR / SSR / SR</span><span class="bento-pill">Open</span></div>
      </button>

      <button class="bento-tile" data-route="gorilla">
        <div class="bento-art bg-peach"><img src="assets/img/gorilla.jpg" alt="Overlord Gorilla" /></div>
        <strong>Overlord Gorilla</strong>
        <small>Rookie I costs, skills &amp; bonds</small>
        <div class="bento-foot"><span class="text-xs text-muted">Season 2+</span><span class="bento-pill">Open</span></div>
      </button>

      <button class="bento-tile" data-route="desert-storm">
        <div class="bento-art bg-pink"><span class="bento-svg">${ico.desert}</span></div>
        <strong>Desert Storm Map</strong>
        <small>Add player names &amp; download JPEG</small>
        <div class="bento-foot"><span class="text-xs text-muted">11 Nodes</span><span class="bento-pill">Design</span></div>
      </button>

      <button class="bento-tile" data-route="calculators">
        <div class="bento-art bg-sky"><span class="bento-svg">${ico.powerups}</span></div>
        <strong>Calculators</strong>
        <small>EW Shards, Hero EXP, Gorilla &amp; T10</small>
        <div class="bento-foot"><span class="text-xs text-muted">4 Tools</span><span class="bento-pill">Calc</span></div>
      </button>

      <button class="bento-tile" data-route="formations">
        <div class="bento-art bg-mint"><img src="assets/img/hero-dva.jpg" alt="Formations" /></div>
        <strong>Best Formations</strong>
        <small>Meta Tank, Air, Missile &amp; F2P</small>
        <div class="bento-foot"><span class="text-xs text-muted">2F / 3B</span><span class="bento-pill">Decks</span></div>
      </button>

      <button class="bento-tile" data-route="battle">
        <div class="bento-art bg-lilac"><img src="assets/img/hero-tesla.jpg" alt="Battle Sim" /></div>
        <strong>5v5 Battle Sim</strong>
        <small>Custom fights with counters &amp; drone</small>
        <div class="bento-foot"><span class="text-xs text-muted">Live Sim</span><span class="bento-pill">Fight</span></div>
      </button>

      <button class="bento-tile" data-route="tactics">
        <div class="bento-art bg-sky"><span class="bento-svg">${ico.formations}</span></div>
        <strong>Tactics Cards</strong>
        <small>S4 PvE Purgatory vs PvP Full Sets</small>
        <div class="bento-foot"><span class="text-xs text-muted">Season 4+</span><span class="bento-pill">Sets</span></div>
      </button>

      <button class="bento-tile" data-route="decorations">
        <div class="bento-art bg-amber"><img src="assets/img/gear-railgun.svg" alt="Decorations" /></div>
        <strong>Decorations</strong>
        <small>Lv 3 Damage Reduction tier list</small>
        <div class="bento-foot"><span class="text-xs text-muted">S+ → C</span><span class="bento-pill">Tiers</span></div>
      </button>
    </div>

    <!-- Indigo Spotlight Card + Quick Links (Reference Image 1 Bottom Right Bento!) -->
    <div class="grid-2 mt-16">
      <div class="card-indigo">
        <span class="badge" style="background:rgba(249,115,22,0.25);color:#fdba74;">PERSONALIZED DIAGNOSTIC</span>
        <h3 style="margin:8px 0 6px;font-size:1.15rem;">Upgrade My Squad</h3>
        <p class="text-xs text-muted mt-0">Enter your 5 heroes, stars, gear &amp; HQ to get your exact upgrade roadmap.</p>
        <button class="btn btn-primary btn-sm mt-8" data-route="advisor">Open Team Advisor</button>
      </div>

      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <span class="eyebrow">SEASONS 1–5 &amp; POWERUPS</span>
          <h3 style="margin:4px 0 6px;font-size:1.1rem;">Seasonal Guides &amp; Scaling</h3>
          <p class="text-xs text-muted mt-0">Crimson Plague, Polar Storm, Golden Kingdom, Evernight Isle &amp; Wild West loops.</p>
        </div>
        <div class="row-wrap mt-8">
          <button class="btn btn-secondary btn-sm" data-route="seasons">Seasons 1–5</button>
          <button class="btn btn-secondary btn-sm" data-route="powerups">Powerups</button>
        </div>
      </div>
    </div>

    <!-- Official Last War Live Sync Feed -->
    <h2 class="section-title"><span class="st-text">Official Last War Live Feed</span> <small>LASTWAR.COM</small></h2>
    <div class="card" id="officialFeedBox">
      <div class="text-xs text-muted mono">Connecting to official feed...</div>
    </div>
  `;

  function loadOfficialFeed(manual) {
    const box = container.querySelector('#officialFeedBox');
    fetch(`./data/live-official.json?t=${Date.now()}`)
      .then((r) => r.json())
      .then((feed) => {
        const synced = feed.lastSyncedUtc ? new Date(feed.lastSyncedUtc).toLocaleString() : 'Live';
        box.innerHTML = `
          <div class="row-between">
            <div>
              <span class="badge badge-success">${feed.status || 'LIVE SYNC'}</span>
              <span class="text-xs text-dim mono" style="margin-left:6px;">${synced}</span>
            </div>
            <button class="btn btn-secondary btn-sm" id="refreshOfficialBtn">Check Live</button>
          </div>
          <div class="stack mt-12" style="gap:7px;">
            ${(feed.highlights || []).map((h) => `
              <div class="card-subtle">
                <div class="row-between">
                  <strong class="text-xs">${h.title}</strong>
                  <span class="badge badge-ur">${h.tag}</span>
                </div>
                <div class="text-xs text-muted mt-8">${h.summary}</div>
              </div>
            `).join('')}
          </div>
          <div class="dl-bar">
            <span class="text-xs text-muted">Synced with <strong>lastwar.com</strong></span>
            <div class="row-wrap">
              <a class="btn btn-secondary btn-sm" href="${feed.officialUrl || 'https://www.lastwar.com'}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">Official Site ↗</a>
              <a class="btn btn-secondary btn-sm" href="${feed.storeUrl || 'https://store.lastwar.com'}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">Web Store ↗</a>
            </div>
          </div>
        `;
        box.querySelector('#refreshOfficialBtn').addEventListener('click', () => loadOfficialFeed(true));
        if (manual) window.LW.toast('Checked latest official Last War feed');
      })
      .catch(() => {
        box.innerHTML = `
          <div class="row-between">
            <span class="badge badge-ur">OFFICIAL LINKS</span>
            <a class="btn btn-secondary btn-sm" href="https://www.lastwar.com" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">Open lastwar.com ↗</a>
          </div>
        `;
      });
  }

  loadOfficialFeed(false);
};
