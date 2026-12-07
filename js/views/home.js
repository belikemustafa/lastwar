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
        <span class="badge badge-muted">31 HEROES • SEASONS 0–5</span>
      </div>
      <h1>Server #1821 Tactical Command</h1>
      <p>Built for Warzone #1821 commanders — hero builds, squad counters, personalized upgrade diagnostics, 5v5 battle testing, Desert Storm war map, and downloadable alliance infographics.</p>
      <div class="row-wrap">
        <button class="btn btn-primary btn-sm" data-route="advisor">${ico.advisor} Analyze My Squad</button>
        <button class="btn btn-secondary btn-sm" data-route="battle">${ico.battle} 5v5 Battle Sim</button>
        <button class="btn btn-secondary btn-sm" data-route="infographics">${ico.download} Download Infographics</button>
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

    <!-- Active VS Duel Banner (Server Time synced) -->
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
        <strong>Hero Roster</strong>
        <small>All 31 UR/SSR/SR heroes, exact skills, EW &amp; gear</small>
      </button>
      <button class="hub-tile" data-route="formations">
        <span class="hub-ico-box">${ico.formations}</span>
        <strong>Best Formations</strong>
        <small>Meta Tank, Air, Missile, Hybrids &amp; F2P decks</small>
      </button>
      <button class="hub-tile" data-route="advisor">
        <span class="hub-ico-box">${ico.advisor}</span>
        <strong>Team Advisor</strong>
        <small>Input your squad for your exact next upgrades</small>
      </button>
      <button class="hub-tile" data-route="battle">
        <span class="hub-ico-box">${ico.battle}</span>
        <strong>Battle Simulator</strong>
        <small>Custom 5v5 fights with counters, skills &amp; drone</small>
      </button>
      <button class="hub-tile" data-route="powerups">
        <span class="hub-ico-box">${ico.powerups}</span>
        <strong>Powerups Engine</strong>
        <small>Drone, Mythic Gear, EW, Tech &amp; Gorilla scaling</small>
      </button>
      <button class="hub-tile" data-route="infographics">
        <span class="hub-ico-box">${ico.infographics}</span>
        <strong>Infographics &amp; DL</strong>
        <small>View &amp; download HD PNG guides for alliance chat</small>
      </button>
      <button class="hub-tile" data-route="desert-storm">
        <span class="hub-ico-box">${ico.desert}</span>
        <strong>Desert Storm</strong>
        <small>Interactive 11-building map &amp; Silo steal guide</small>
      </button>
      <button class="hub-tile" data-route="seasons">
        <span class="hub-ico-box">${ico.seasons}</span>
        <strong>Seasons 1–5</strong>
        <small>Seasonal resource loops &amp; UR hero promos</small>
      </button>
      <button class="hub-tile" data-route="levelup" style="grid-column: 1 / -1;">
        <div class="row-between">
          <div class="row-wrap" style="gap:12px;">
            <span class="hub-ico-box">${ico.levelup}</span>
            <div>
              <strong>Fast Level-Up &amp; Upgrade Priority</strong>
              <div class="text-xs text-muted">HQ 15→35 Rush Path, VS Duel 7-Day Planner, Arms Race Double-Dip &amp; Store Priority</div>
            </div>
          </div>
          <span class="text-accent mono" style="font-weight:700;">OPEN →</span>
        </div>
      </button>
    </div>

    <!-- Compact Counter Triangle -->
    <h2 class="section-title"><span class="st-text">Combat Counter Matrix</span> <small>±20% DAMAGE</small></h2>
    <div class="card">
      <div class="grid-3" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;text-align:center;">
        <div class="card-subtle" style="border-top:2px solid var(--tank);">
          <div style="color:var(--tank);display:flex;justify-content:center;margin-bottom:4px;">${ico.tank}</div>
          <strong style="font-family:var(--font-display);color:var(--tank);font-size:0.86rem;text-transform:uppercase;">Tank</strong>
          <div class="text-xs text-muted">Beats Missile</div>
        </div>
        <div class="card-subtle" style="border-top:2px solid var(--air);">
          <div style="color:var(--air);display:flex;justify-content:center;margin-bottom:4px;">${ico.aircraft}</div>
          <strong style="font-family:var(--font-display);color:var(--air);font-size:0.86rem;text-transform:uppercase;">Aircraft</strong>
          <div class="text-xs text-muted">Beats Tank</div>
        </div>
        <div class="card-subtle" style="border-top:2px solid var(--missile);">
          <div style="color:var(--missile);display:flex;justify-content:center;margin-bottom:4px;">${ico.missile}</div>
          <strong style="font-family:var(--font-display);color:var(--missile);font-size:0.86rem;text-transform:uppercase;">Missile</strong>
          <div class="text-xs text-muted">Beats Aircraft</div>
        </div>
      </div>
      <div class="text-xs text-muted mt-12" style="text-align:center;">
        Deploy <strong>5 heroes of the same troop type</strong> to activate the maximum <strong>+20% HP, Attack &amp; Defense</strong> aura.
      </div>
    </div>
  `;
};
