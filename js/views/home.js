window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.home = function (container) {
  const ico = window.LW.icons;
  const st = window.LW.getServerTime();
  const vsToday = window.LW.data.VS_SCHEDULE.find((d) => d.dayIndex === st.dayIndex) || window.LW.data.VS_SCHEDULE[0];

  container.innerHTML = `
    <!-- Velvet Indigo Hero Stage -->
    <section class="cmd-hero">
      <div class="cmd-hero-grid">
        <div>
          <span class="badge" style="background:rgba(249,115,22,0.22);color:#fdba74;border:1px solid rgba(251,146,60,0.45);">WARZONE #1821 • SEASONS 0–7</span>
          <h1>Welcome to Server #1821 HQ</h1>
          <p>Real in-game hero portraits, Overlord Gorilla, Desert Storm Battle Map Designer, live Arms Race / VS tracker, calculators &amp; HD JPEG alliance guides.</p>
          <div class="row-wrap">
            <button class="btn btn-white btn-sm" data-route="desert-storm">Desert Storm Planner</button>
            <button class="btn btn-glass btn-sm" data-route="heroes">All 31 Hero Cards</button>
          </div>
        </div>

        <div class="hero-showcase">
          <img src="assets/img/gorilla.jpg" alt="Overlord Gorilla" />
          <div style="min-width:0;">
            <span class="badge" style="background:rgba(74,222,128,0.18);color:#4ade80;">● LIVE SERVER #1821</span>
            <div class="mono" style="font-size:1.18rem;font-weight:800;color:#ffffff;margin-top:4px;" id="liveServerTimeVal">${st.dayShort} ${st.timeStr}</div>
            <div class="text-xs" style="color:#bfc7df;margin-top:2px;">Reset in <strong id="liveResetVal" style="color:#fdba74;">${st.resetStr}</strong></div>
            <div class="text-xs" style="color:#9ca5c2;margin-top:2px;">Now: <strong id="liveArmsVal" style="color:#ffffff;">${st.armsRaceBlock}</strong></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Live NOW: 6-Block Arms Race Rotation & Active VS Duel (Inspired by lastwarsurvival.com/now!) -->
    <div class="card mt-12">
      <div class="row-between">
        <div>
          <span class="eyebrow">LIVE NOW ON SERVER #1821</span>
          <h3 style="margin:2px 0 0;font-size:1.04rem;">Arms Race 24h Rotation &amp; Active VS</h3>
        </div>
        <span class="badge badge-success mono">ENDS IN ${st.armsRaceRem}</span>
      </div>

      <div class="arms-track mt-12">
        ${st.armsRaceSchedule.map((b, i) => `
          <div class="arms-pill ${i === st.armsRaceIdx ? 'active' : i < st.armsRaceIdx ? 'done' : ''}">
            <small class="mono">${b.time}</small>
            <strong>${b.short}</strong>
          </div>
        `).join('')}
      </div>
      <div class="bar-track mt-8" style="height:6px;">
        <div class="bar-fill bar-amber" style="width:${st.armsRacePct}%;"></div>
      </div>

      <div class="accent-ribbon mt-12">
        <div class="ribbon-main">
          <div>
            <div style="font-size:0.66rem;font-weight:800;letter-spacing:0.08em;color:#fdba74;">VS DUEL • ${vsToday.day.toUpperCase()} (${vsToday.vp})</div>
            <strong style="font-size:1rem;">${vsToday.theme}</strong>
            <div class="text-xs" style="color:#cbd5e1;margin-top:2px;">Spend: ${vsToday.spend.slice(0, 2).join(' • ')}</div>
          </div>
          <button class="btn btn-white btn-sm" data-route="levelup">VS Plan</button>
        </div>

        <button class="ribbon-pink" data-route="infographics" style="text-align:left;width:100%;">
          <div>
            <div style="font-size:0.66rem;font-weight:800;letter-spacing:0.08em;opacity:0.9;">PRO ALLIANCE MEDIA VAULT</div>
            <strong style="font-size:1rem;">HD JPEG Infographics</strong>
            <div class="text-xs" style="opacity:0.92;">11 detailed pro charts ready to save</div>
          </div>
          <span style="background:rgba(255,255,255,0.26);padding:7px 12px;border-radius:999px;font-weight:800;font-size:0.76rem;">Save →</span>
        </button>
      </div>
    </div>

    <!-- Warm Pastel Bento Hub (Using Real In-Game Hero & Season Icons!) -->
    <h2 class="section-title"><span class="st-text">Warzone #1821 Hub</span> <small>TAP ANY TOOL</small></h2>
    <div class="grid-2 grid-hub">
      <button class="bento-tile" data-route="heroes">
        <div class="bento-art bg-amber"><img src="assets/img/hero-kimberly.jpg" alt="Kimberly" /></div>
        <strong>Hero Cards (31)</strong>
        <small>Real icons, gear, skills &amp; S1–S7 buffs</small>
        <div class="bento-foot"><span class="text-xs text-muted">UR / SSR / SR</span><span class="bento-pill">Open</span></div>
      </button>

      <button class="bento-tile" data-route="desert-storm">
        <div class="bento-art bg-peach"><img src="assets/img/ds-silo.png" alt="Desert Storm Silo" style="object-fit:contain;box-shadow:none;" /></div>
        <strong>Desert Storm Map</strong>
        <small>100% editable hospitals, pawns, tactics &amp; JPEG</small>
        <div class="bento-foot"><span class="text-xs text-muted">11 Nodes</span><span class="bento-pill">Design</span></div>
      </button>

      <button class="bento-tile" data-route="events">
        <div class="bento-art bg-pink"><img src="assets/img/guides/vs-6day-matrix.jpg" alt="Events & Shop Guide" /></div>
        <strong>Events &amp; Shops</strong>
        <small>Best buys in Glitter, Black Market &amp; VS</small>
        <div class="bento-foot"><span class="text-xs text-muted">8 Events</span><span class="bento-pill">Buy List</span></div>
      </button>

      <button class="bento-tile" data-route="professions">
        <div class="bento-art bg-mint"><img src="assets/img/guides/prof-engineer.jpg" alt="Engineer Skill Tree" /></div>
        <strong>Skill Trees (S7)</strong>
        <small>Engineer &amp; War Leader Lv 1–100 charts</small>
        <div class="bento-foot"><span class="text-xs text-muted">Green/Red</span><span class="bento-pill">Trees</span></div>
      </button>

      <button class="bento-tile" data-route="survivors">
        <div class="bento-art bg-sky"><img src="assets/img/guides/survivor-alliance-hub.jpg" alt="Survivor Guide" /></div>
        <strong>Survivor Guide</strong>
        <small>Alliance Hub 2× math, Taylor &amp; slots</small>
        <div class="bento-foot"><span class="text-xs text-muted">Hub Calc</span><span class="bento-pill">Guide</span></div>
      </button>

      <button class="bento-tile" data-route="drone">
        <div class="bento-art bg-lilac"><img src="assets/img/guides/drone-tactics-board.jpg" alt="Drone Tactics & Gear Board" /></div>
        <strong>Drone &amp; Gear</strong>
        <small>Tank/Air/Missile chips &amp; Mythic pip board</small>
        <div class="bento-foot"><span class="text-xs text-muted">3 Classes</span><span class="bento-pill">Board</span></div>
      </button>

      <button class="bento-tile" data-route="calculators">
        <div class="bento-art bg-sky"><span class="bento-svg">${ico.powerups}</span></div>
        <strong>Calculators (7)</strong>
        <small>Shards, Gear Ore, Drone, EW, EXP &amp; T10</small>
        <div class="bento-foot"><span class="text-xs text-muted">7 Tools</span><span class="bento-pill">Calc</span></div>
      </button>

      <button class="bento-tile" data-route="gorilla">
        <div class="bento-art bg-pink"><img src="assets/img/gorilla.jpg" alt="Overlord Gorilla" /></div>
        <strong>Overlord Gorilla</strong>
        <small>Rookie I costs, skills &amp; squad deployment</small>
        <div class="bento-foot"><span class="text-xs text-muted">6th Slot</span><span class="bento-pill">Open</span></div>
      </button>

      <button class="bento-tile" data-route="formations">
        <div class="bento-art bg-sky"><img src="assets/img/hero-dva.jpg" alt="Formations" /></div>
        <strong>Best Formations</strong>
        <small>Tank, Air, Missile + Overlord companion</small>
        <div class="bento-foot"><span class="text-xs text-muted">5+1 Decks</span><span class="bento-pill">Decks</span></div>
      </button>

      <button class="bento-tile" data-route="battle">
        <div class="bento-art bg-lilac"><img src="assets/img/hero-tesla.jpg" alt="Battle Sim" /></div>
        <strong>5v5 Battle Sim</strong>
        <small>Heroes + Overlord Brutal Roar combat log</small>
        <div class="bento-foot"><span class="text-xs text-muted">Arena</span><span class="bento-pill">Fight</span></div>
      </button>

      <button class="bento-tile" data-route="tactics">
        <div class="bento-art bg-amber"><img src="assets/img/guides/decorations-guide.jpg" alt="Tactics & Deco" /></div>
        <strong>Cards &amp; Decos</strong>
        <small>S4 Tactics Sets &amp; Pro Lv 3 Deco Chart</small>
        <div class="bento-foot"><span class="text-xs text-muted">Priority</span><span class="bento-pill">Guide</span></div>
      </button>

      <button class="bento-tile" data-route="seasons">
        <div class="bento-art bg-mint"><img src="assets/img/season-s6.jpg" alt="Season 6" /></div>
        <strong>Seasons S0–S7</strong>
        <small>Live S6 Rainforest &amp; New S7 Golden Realm</small>
        <div class="bento-foot"><span class="text-xs text-muted">S6 / S7 Live</span><span class="bento-pill">Maps</span></div>
      </button>
    </div>

    <!-- Indigo Spotlight Card + Quick Advisor -->
    <div class="grid-2 grid-stack-xs mt-16">
      <div class="card-indigo">
        <span class="badge" style="background:rgba(249,115,22,0.25);color:#fdba74;">PERSONALIZED SQUAD AUDIT</span>
        <h3 style="margin:8px 0 6px;font-size:1.15rem;">Upgrade My Team</h3>
        <p class="text-xs text-muted mt-0">Input your 5 heroes, stars, gear &amp; HQ for an instant prioritized upgrade plan.</p>
        <button class="btn btn-primary btn-sm mt-8" data-route="advisor">Open Team Advisor</button>
      </div>

      <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
        <div>
          <span class="eyebrow">POWERUPS &amp; FAST GROWTH</span>
          <h3 style="margin:4px 0 6px;font-size:1.1rem;">Scale Power Faster</h3>
          <p class="text-xs text-muted mt-0">Interactive Squad 1 powerup sliders, HQ 15→35 rush &amp; store buying rules.</p>
        </div>
        <div class="row-wrap mt-8">
          <button class="btn btn-secondary btn-sm" data-route="powerups">Powerups</button>
          <button class="btn btn-secondary btn-sm" data-route="levelup">Level Up Fast</button>
        </div>
      </div>
    </div>

    <!-- Official Live Sync Feed -->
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
        box.innerHTML = `<a class="btn btn-secondary btn-sm" href="https://www.lastwar.com" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">Open lastwar.com ↗</a>`;
      });
  }

  loadOfficialFeed(false);
};
