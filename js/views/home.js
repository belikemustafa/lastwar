window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.home = function (container) {
  const todayIdx = new Date().getDay();
  const vsToday = window.LW.data.VS_SCHEDULE.find((d) => d.dayIndex === todayIdx) || window.LW.data.VS_SCHEDULE[0];

  container.innerHTML = `
    <section class="hero-banner">
      <div class="row-wrap" style="margin-bottom:8px;">
        <span class="badge badge-ur">📱 Mobile-First Guide</span>
        <span class="badge badge-muted">31 Heroes • S0–S5</span>
      </div>
      <h1>Last War: Survival Command HQ</h1>
      <p>Everything you need on your phone — heroes, formations, personalized team upgrades, 5v5 custom battles, Desert Storm map, powerups & seasonal infographics.</p>
      <div class="row-wrap">
        <button class="btn btn-primary btn-sm" data-route="advisor">🧠 Analyze My Team</button>
        <button class="btn btn-secondary btn-sm" data-route="battle">⚔️ 5v5 Battle Sim</button>
      </div>
    </section>

    <!-- Today's VS Duel Alert -->
    <div class="card mt-12" style="border-left:4px solid var(--accent);">
      <div class="row-between">
        <div>
          <div class="text-xs text-accent" style="font-weight:800;text-transform:uppercase;letter-spacing:0.05em;">Today's VS Duel (${vsToday.day})</div>
          <strong style="font-size:1.02rem;">${vsToday.theme} <span class="badge badge-ur" style="margin-left:4px;">${vsToday.vp}</span></strong>
        </div>
        <button class="btn btn-secondary btn-sm" data-route="levelup">Full Schedule</button>
      </div>
      <p class="text-sm text-muted mt-8 mb-0">
        <strong>Spend today:</strong> ${vsToday.spend.slice(0, 3).join(' • ')}.
      </p>
    </div>

    <!-- All 9 Core Modules -->
    <h2 class="section-title">Command Modules <small>Tap any tool</small></h2>
    <div class="grid-2 grid-hub">
      <button class="hub-tile" data-route="heroes">
        <span class="hub-tile-ico">🦸</span>
        <strong>Heroes & Skills</strong>
        <small>All 31 UR/SSR/SR heroes, exact skills, EW & gear</small>
      </button>
      <button class="hub-tile" data-route="formations">
        <span class="hub-tile-ico">🛡️</span>
        <strong>Best Formations</strong>
        <small>Meta Tank, Air, Missile, Hybrids & F2P squads</small>
      </button>
      <button class="hub-tile" data-route="advisor">
        <span class="hub-tile-ico">🧠</span>
        <strong>My Team Advisor</strong>
        <small>Enter your squad & get your exact upgrade plan</small>
      </button>
      <button class="hub-tile" data-route="battle">
        <span class="hub-tile-ico">⚔️</span>
        <strong>Custom Battle Sim</strong>
        <small>Pit any 5v5 squads with counters, skills & drone</small>
      </button>
      <button class="hub-tile" data-route="powerups">
        <span class="hub-tile-ico">⚡</span>
        <strong>Powerups Engine</strong>
        <small>How Drone, Gear, EW, Tech & Gorilla scale power</small>
      </button>
      <button class="hub-tile" data-route="infographics">
        <span class="hub-tile-ico">📊</span>
        <strong>Infographics</strong>
        <small>Basic & advanced SVG charts & formulas</small>
      </button>
      <button class="hub-tile" data-route="desert-storm">
        <span class="hub-tile-ico">🏜️</span>
        <strong>Desert Storm</strong>
        <small>Interactive 11-building map & Silo steal guide</small>
      </button>
      <button class="hub-tile" data-route="seasons">
        <span class="hub-tile-ico">🌍</span>
        <strong>Seasons 1–5</strong>
        <small>Resource loops, UR promos & faction wars</small>
      </button>
      <button class="hub-tile" data-route="levelup" style="grid-column: 1 / -1;">
        <div class="row-between">
          <div>
            <span class="hub-tile-ico" style="margin-right:8px;">🚀</span>
            <strong>Fast Level-Up & Upgrade Priority</strong>
            <div class="text-xs text-muted mt-8">HQ Rush Path (15→35), VS Duel Save/Spend Calendar, Arms Race Double-Dip & Top 8 Mistakes</div>
          </div>
          <span class="text-accent" style="font-weight:800;">→</span>
        </div>
      </button>
    </div>

    <!-- Quick Counter Triangle Reference -->
    <h2 class="section-title">Quick Combat Counter Rule <small>±20% Damage</small></h2>
    <div class="card">
      <div class="grid-3" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;text-align:center;">
        <div class="card-subtle">
          <div style="font-size:1.35rem;">🛡️</div>
          <strong style="color:var(--tank);font-size:0.86rem;">Tank</strong>
          <div class="text-xs text-muted">Beats Missile</div>
        </div>
        <div class="card-subtle">
          <div style="font-size:1.35rem;">✈️</div>
          <strong style="color:var(--air);font-size:0.86rem;">Aircraft</strong>
          <div class="text-xs text-muted">Beats Tank</div>
        </div>
        <div class="card-subtle">
          <div style="font-size:1.35rem;">🚀</div>
          <strong style="color:var(--missile);font-size:0.86rem;">Missile</strong>
          <div class="text-xs text-muted">Beats Aircraft</div>
        </div>
      </div>
      <div class="text-xs text-muted mt-12" style="text-align:center;">
        Always run <strong>5 heroes of the same type</strong> for the maximum <strong>+20% HP, Attack & Defense</strong> squad aura.
      </div>
    </div>
  `;
};
