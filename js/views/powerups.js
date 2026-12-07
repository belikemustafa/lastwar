window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.powerups = function (container) {
  const systems = window.LW.data.POWERUPS;

  const sim = {
    avgStars: 4.2,
    gearScore: 3,
    droneLv: 90,
    chipStars: 3,
    ewTotal: 20,
    techPct: 55,
    decoLv3Count: 4,
    gorillaTier: 1
  };

  function calcBreakdown() {
    const heroBase = 4.5 + sim.avgStars * 2.35;
    const gear = [0.8, 1.9, 3.3, 5.1, 7.6][sim.gearScore - 1];
    const drone = (sim.droneLv * 0.042) + (sim.chipStars * 0.45);
    const ew = sim.ewTotal > 0 ? 0.55 + sim.ewTotal * 0.048 : 0;
    const tech = 1.2 + (sim.techPct / 100) * 6.8;
    const deco = sim.decoLv3Count * 0.34;
    const gorilla = [0, 1.8, 3.4, 5.5][sim.gorillaTier];

    const parts = [
      { label: 'Heroes & Stars', val: heroBase, cls: 'bar-amber' },
      { label: 'Hero Gear / Mythic', val: gear, cls: 'bar-rose' },
      { label: 'Tech & Troops', val: tech, cls: 'bar-cyan' },
      { label: 'Drone & Skill Chips', val: drone, cls: 'bar-green' },
      { label: 'Exclusive Weapons', val: ew, cls: 'bar-purple' },
      { label: 'Decorations + Gorilla', val: deco + gorilla, cls: 'bar-amber' }
    ];
    const total = parts.reduce((s, p) => s + p.val, 0);
    return { total, parts };
  }

  function renderSim() {
    const { total, parts } = calcBreakdown();
    const out = container.querySelector('#powerSimOut');
    const gearNames = ['Purple', 'Gold Lv20', 'Gold Lv40', 'Starred Gold', 'Mythic Red'];
    const gorillaNames = ['Locked', 'Rookie Partner', 'Mid Bond', 'Endgame Max'];

    container.querySelector('#lblStars').textContent = `${sim.avgStars.toFixed(1)}★`;
    container.querySelector('#lblGear').textContent = gearNames[sim.gearScore - 1];
    container.querySelector('#lblDrone').textContent = `LV ${sim.droneLv}`;
    container.querySelector('#lblChips').textContent = `★${sim.chipStars} AVG`;
    container.querySelector('#lblEw').textContent = `LV ${sim.ewTotal}`;
    container.querySelector('#lblTech').textContent = `${sim.techPct}%`;
    container.querySelector('#lblDeco').textContent = `${sim.decoLv3Count} UR LV3+`;
    container.querySelector('#lblGorilla').textContent = gorillaNames[sim.gorillaTier];

    out.innerHTML = `
      <div class="row-between" style="margin-bottom:10px;">
        <div>
          <span class="eyebrow">ESTIMATED SQUAD 1 POWER</span>
          <div class="kpi-num text-accent mono">${total.toFixed(2)}M</div>
        </div>
        <span class="badge badge-ur">LIVE MODEL</span>
      </div>
      <div class="stack" style="gap:8px;">
        ${parts.map((p) => {
          const pct = Math.round((p.val / total) * 100);
          return `
            <div>
              <div class="row-between text-xs" style="margin-bottom:3px;">
                <strong style="font-family:var(--font-display);text-transform:uppercase;">${p.label}</strong>
                <span class="text-muted mono">+${p.val.toFixed(2)}M (${pct}%)</span>
              </div>
              <div class="bar-track">
                <div class="bar-fill ${p.cls}" style="width:${Math.max(4, pct)}%;"></div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">COMBAT SCALING TELEMETRY</span>
      <h1>Powerups &amp; Power Growth</h1>
      <p>Adjust each system to see how Hero Stars, Mythic Gear, Drone Chips, Exclusive Weapons, Tech, and Overlord Gorilla multiply Squad 1 power.</p>
    </div>

    <div class="card">
      <div id="powerSimOut"></div>

      <div class="grid-2 mt-16" style="gap:12px;">
        <div class="form-group">
          <label class="row-between"><span>Avg Hero Stars</span><strong id="lblStars" class="text-accent mono"></strong></label>
          <input type="range" id="rngStars" min="2" max="5" step="0.2" value="${sim.avgStars}" />
        </div>
        <div class="form-group">
          <label class="row-between"><span>Hero Gear Tier</span><strong id="lblGear" class="text-accent mono"></strong></label>
          <input type="range" id="rngGear" min="1" max="5" step="1" value="${sim.gearScore}" />
        </div>
        <div class="form-group">
          <label class="row-between"><span>Tactical Drone Lv</span><strong id="lblDrone" class="text-accent mono"></strong></label>
          <input type="range" id="rngDrone" min="10" max="180" step="5" value="${sim.droneLv}" />
        </div>
        <div class="form-group">
          <label class="row-between"><span>Drone Skill Chips</span><strong id="lblChips" class="text-accent mono"></strong></label>
          <input type="range" id="rngChips" min="0" max="8" step="1" value="${sim.chipStars}" />
        </div>
        <div class="form-group">
          <label class="row-between"><span>Combined EW Levels</span><strong id="lblEw" class="text-accent mono"></strong></label>
          <input type="range" id="rngEw" min="0" max="150" step="5" value="${sim.ewTotal}" />
        </div>
        <div class="form-group">
          <label class="row-between"><span>Combat &amp; SF Tech</span><strong id="lblTech" class="text-accent mono"></strong></label>
          <input type="range" id="rngTech" min="10" max="100" step="5" value="${sim.techPct}" />
        </div>
        <div class="form-group">
          <label class="row-between"><span>UR Decorations (Lv3+)</span><strong id="lblDeco" class="text-accent mono"></strong></label>
          <input type="range" id="rngDeco" min="0" max="15" step="1" value="${sim.decoLv3Count}" />
        </div>
        <div class="form-group">
          <label class="row-between"><span>Overlord Gorilla</span><strong id="lblGorilla" class="text-accent mono"></strong></label>
          <input type="range" id="rngGorilla" min="0" max="3" step="1" value="${sim.gorillaTier}" />
        </div>
      </div>
    </div>

    <h2 class="section-title"><span class="st-text">Powerup Systems &amp; Breakpoints</span></h2>
    <div class="stack">
      ${systems.map((sys, idx) => `
        <details class="accordion" ${idx < 2 ? 'open' : ''}>
          <summary>
            <span>${String(idx + 1).padStart(2, '0')} • ${sys.name}</span>
            <span class="badge badge-ur">${sys.roi.split(' ')[0]}</span>
          </summary>
          <div class="accordion-body">
            <div class="row-wrap" style="margin-bottom:8px;">
              <span class="badge badge-success">ROI: ${sys.roi}</span>
              <span class="badge badge-muted mono">~${sys.weightPct}% SHARE</span>
            </div>
            <p class="text-sm mt-8 mb-0">${sys.summary}</p>
            <div class="stack mt-12" style="gap:6px;">
              ${sys.breakpoints.map((b) => `<div class="card-subtle text-xs"><strong class="text-accent mono">▸</strong> ${b}</div>`).join('')}
            </div>
            <div class="card-subtle mt-12" style="border-left:3px solid var(--gold);">
              <span class="text-xs"><strong>Tactical Rule:</strong> ${sys.proTip}</span>
            </div>
          </div>
        </details>
      `).join('')}
    </div>
  `;

  const wire = (id, key) => container.querySelector(id).addEventListener('input', (e) => {
    sim[key] = Number(e.target.value);
    renderSim();
  });
  wire('#rngStars', 'avgStars');
  wire('#rngGear', 'gearScore');
  wire('#rngDrone', 'droneLv');
  wire('#rngChips', 'chipStars');
  wire('#rngEw', 'ewTotal');
  wire('#rngTech', 'techPct');
  wire('#rngDeco', 'decoLv3Count');
  wire('#rngGorilla', 'gorillaTier');

  renderSim();
};
