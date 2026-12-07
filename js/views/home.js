window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.home = function (container) {
  const ico = window.LW.icons;
  const st = window.LW.getServerTime();
  const vsToday = window.LW.data.VS_SCHEDULE.find((d) => d.dayIndex === st.dayIndex) || window.LW.data.VS_SCHEDULE[0];

  container.innerHTML = `
    <section class="cmd-hero">
      <div class="row-wrap" style="margin-bottom:6px;">
        <span class="badge badge-ur">WARZONE #1821</span>
        <span class="badge badge-success">OFFICIAL LIVE SYNC</span>
        <span class="badge badge-muted">31 HEROES • GORILLA • S0–S5</span>
      </div>
      <h1>Server #1821 Tactical Command</h1>
      <p>Hero cards with portraits, gear &amp; season buffs, Overlord Gorilla, Tactics Cards, Decorations priority, 5v5 Battle Sim, Desert Storm war map &amp; HD JPEG guides.</p>
      <div class="row-wrap">
        <button class="btn btn-primary btn-sm" data-route="heroes">${ico.heroes} Hero Cards</button>
        <button class="btn btn-secondary btn-sm" data-route="gorilla">${ico.powerups} Overlord Gorilla</button>
        <button class="btn btn-secondary btn-sm" data-route="infographics">${ico.download} JPEG Guides</button>
      </div>

      <!-- Live Server #1821 Telemetry -->
      <div class="telemetry-grid">
        <div class="tele-box">
          <div class="tele-label">Server Time (UTC-2)</div>
          <div class="tele-val text-accent" id="liveServerTimeVal">${st.dayShort} ${st.timeStr}</div>
        </div>
        <div class="tele-box">
          <div class="tele-label">Reset Countdown</div>
          <div class="tele-val" id="liveResetVal">${st.resetStr}</div>
        </div>
        <div class="tele-box">
          <div class="tele-label">Arms Race Block</div>
          <div class="tele-val" id="liveArmsVal">${st.armsRaceBlock}</div>
        </div>
      </div>
    </section>

    <!-- Active VS Duel Banner -->
    <div class="card mt-12" style="border-left:3px solid var(--gold);">
      <div class="row-between">
        <div>
          <span class="eyebrow">ACTIVE VS DUEL • ${vsToday.day.toUpperCase()} (SERVER #1821)</span>
          <div style="margin-top:2px;font-family:var(--font-display);font-size:1.05rem;font-weight:700;text-transform:uppercase;">
            ${vsToday.theme} <span class="badge badge-ur" style="margin-left:6px;">${vsToday.vp}</span>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm" data-route="levelup">VS Calendar</button>
      </div>
      <p class="text-xs text-muted mt-8 mb-0">
        <strong>Spend today:</strong> ${vsToday.spend.slice(0, 3).join(' • ')}.
      </p>
    </div>

    <!-- Command Modules Grid -->
    <h2 class="section-title"><span class="st-text">Tactical Modules</span> <small>WARZONE #1821</small></h2>
    <div class="grid-2 grid-hub">
      <button class="hub-tile" data-route="heroes">
        <span class="hub-ico-box">${ico.heroes}</span>
        <strong>Hero Cards</strong>
        <small>Portraits, gear, skills, priority &amp; S1–S5 buffs</small>
      </button>
      <button class="hub-tile" data-route="gorilla">
        <span class="hub-ico-box">${ico.powerups}</span>
        <strong>Overlord Gorilla</strong>
        <small>Rookie Partner I, skills order &amp; bond badges</small>
      </button>
      <button class="hub-tile" data-route="tactics">
        <span class="hub-ico-box">${ico.formations}</span>
        <strong>Tactics Cards</strong>
        <small>S4 Core vs Battle sets (PvE &amp; PvP)</small>
      </button>
      <button class="hub-tile" data-route="decorations">
        <span class="hub-ico-box">${ico.levelup}</span>
        <strong>Decorations</strong>
        <small>Lv 3 DR → Skill → Crit priority tier list</small>
      </button>
      <button class="hub-tile" data-route="formations">
        <span class="hub-ico-box">${ico.formations}</span>
        <strong>Best Formations</strong>
        <small>Meta Tank, Air, Missile, Hybrids &amp; F2P</small>
      </button>
      <button class="hub-tile" data-route="advisor">
        <span class="hub-ico-box">${ico.advisor}</span>
        <strong>Team Advisor</strong>
        <small>Enter your squad for exact next upgrades</small>
      </button>
      <button class="hub-tile" data-route="battle">
        <span class="hub-ico-box">${ico.battle}</span>
        <strong>Battle Simulator</strong>
        <small>Custom 5v5 fights with counters &amp; skills</small>
      </button>
      <button class="hub-tile" data-route="infographics">
        <span class="hub-ico-box">${ico.infographics}</span>
        <strong>JPEG Guides (17)</strong>
        <small>Detailed low-text HD JPEG downloads</small>
      </button>
      <button class="hub-tile" data-route="desert-storm">
        <span class="hub-ico-box">${ico.desert}</span>
        <strong>Desert Storm</strong>
        <small>11-node war map &amp; Final 60s Silo steal</small>
      </button>
      <button class="hub-tile" data-route="seasons">
        <span class="hub-ico-box">${ico.seasons}</span>
        <strong>Seasons 1–5</strong>
        <small>Resource loops &amp; UR promo roadmap</small>
      </button>
      <button class="hub-tile" data-route="powerups">
        <span class="hub-ico-box">${ico.powerups}</span>
        <strong>Powerups Engine</strong>
        <small>Live Squad 1 power scaling calculator</small>
      </button>
      <button class="hub-tile" data-route="levelup">
        <span class="hub-ico-box">${ico.levelup}</span>
        <strong>Level Up Fast</strong>
        <small>HQ 15→35 rush, VS calendar &amp; shops</small>
      </button>
    </div>

    <!-- Official Last War Website Live Sync Feed -->
    <h2 class="section-title"><span class="st-text">Official Last War Live Feed</span> <small>AUTO-SYNCED EVERY 6H</small></h2>
    <div class="card" id="officialFeedBox">
      <div class="text-xs text-muted mono">Connecting to official sync feed...</div>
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
              <span class="text-xs text-dim mono" style="margin-left:6px;">Synced: ${synced}</span>
            </div>
            <button class="btn btn-secondary btn-sm" id="refreshOfficialBtn">Check Live</button>
          </div>
          <div class="stack mt-12" style="gap:7px;">
            ${(feed.highlights || []).map((h) => `
              <div class="card-subtle">
                <div class="row-between">
                  <strong class="text-xs" style="font-family:var(--font-display);text-transform:uppercase;">${h.title}</strong>
                  <span class="badge badge-ur">${h.tag}</span>
                </div>
                <div class="text-xs text-muted mt-8">${h.summary}</div>
              </div>
            `).join('')}
          </div>
          <div class="dl-bar">
            <span class="text-xs text-muted">Auto-synced from <strong>lastwar.com</strong> via GitHub Actions</span>
            <div class="row-wrap">
              <a class="btn btn-secondary btn-sm" href="${feed.officialUrl || 'https://www.lastwar.com'}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">Official Site ↗</a>
              <a class="btn btn-secondary btn-sm" href="${feed.storeUrl || 'https://store.lastwar.com'}" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">Web Store ↗</a>
            </div>
          </div>
        `;
        box.querySelector('#refreshOfficialBtn').addEventListener('click', () => loadOfficialFeed(true));
        if (manual) window.LW.toast('Synced latest official Last War feed');
      })
      .catch(() => {
        box.innerHTML = `
          <div class="row-between">
            <span class="badge badge-ur">OFFICIAL LINKS</span>
            <a class="btn btn-secondary btn-sm" href="https://www.lastwar.com" target="_blank" rel="noopener noreferrer" style="text-decoration:none;">Open lastwar.com ↗</a>
          </div>
          <p class="text-xs text-muted mt-8 mb-0">Live feed syncs automatically via GitHub Pages (data/live-official.json).</p>
        `;
      });
  }

  loadOfficialFeed(false);
};
