window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.advisor = function (container) {
  const STORAGE_KEY = 'lw_saved_team_v1';
  const heroes = window.LW.data.HEROES;

  const defaultConfig = {
    goal: 'pvp',
    hqLevel: 25,
    troopTier: 'T8',
    gearTier: 'gold20',
    droneLevel: 75,
    hasGorilla: false,
    slots: [
      { heroId: 'murphy', stars: 4, level: 120, ew: 0 },
      { heroId: 'violet', stars: 5, level: 120, ew: 0 },
      { heroId: 'kimberly', stars: 4, level: 125, ew: 0 },
      { heroId: 'mason', stars: 5, level: 120, ew: 0 },
      { heroId: 'marshall', stars: 3, level: 115, ew: 0 }
    ]
  };

  let config;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    config = raw ? JSON.parse(raw) : structuredClone(defaultConfig);
  } catch (e) {
    config = structuredClone(defaultConfig);
  }

  // If navigated from Formations "Load in Advisor"
  if (window.LW.tempAdvisorIds && window.LW.tempAdvisorIds.length === 5) {
    config.slots = window.LW.tempAdvisorIds.map((id, i) => ({
      heroId: id,
      stars: config.slots[i]?.stars || 4,
      level: config.slots[i]?.level || 125,
      ew: config.slots[i]?.ew || 0
    }));
    window.LW.tempAdvisorIds = null;
  }

  function saveConfig() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(config)); } catch (e) {}
  }

  function heroOptions(selectedId) {
    const groups = ['UR', 'SSR', 'SR'];
    return groups.map((r) => `
      <optgroup label="${r} Heroes">
        ${heroes.filter((h) => h.rarity === r).map((h) =>
          `<option value="${h.id}" ${h.id === selectedId ? 'selected' : ''}>${h.name} (${h.type} • ${h.role})</option>`
        ).join('')}
      </optgroup>
    `).join('');
  }

  function renderReport() {
    saveConfig();
    const res = window.LW.engine.analyzeTeam(config);
    const out = container.querySelector('#advisorOutput');

    const prioBadge = (p) => p === 'CRITICAL' ? 'badge-danger' : p === 'HIGH' ? 'badge-warn' : 'badge-muted';

    out.innerHTML = `
      <div class="card" style="border:1px solid var(--accent);">
        <div class="row-between">
          <div>
            <div class="text-xs text-muted" style="text-transform:uppercase;font-weight:800;">Squad Diagnostic Grade</div>
            <div class="row-wrap" style="margin-top:4px;">
              <span class="kpi-num text-accent">${res.grade}</span>
              <span class="badge badge-ur">${res.score}/100 Score</span>
              <span class="badge badge-muted">~${res.totalMillions}M Est. Power</span>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" id="sendToBattleBtn">⚔️ Test in Sim</button>
        </div>

        <div class="grid-2 mt-12">
          <div class="card-subtle">
            <div class="text-xs text-muted">Formation Aura</div>
            <strong class="text-sm">${res.aura.label}</strong>
          </div>
          <div class="card-subtle">
            <div class="text-xs text-muted">Counter Matchup</div>
            <strong class="text-sm">Beats ${res.counterInfo.beats} • Weak to ${res.counterInfo.losesTo}</strong>
          </div>
        </div>

        ${res.strengths.length ? `
          <div class="mt-12">
            <div class="text-xs text-success" style="font-weight:800;margin-bottom:6px;">✅ WHAT YOU'RE DOING RIGHT</div>
            <div class="stack" style="gap:5px;">
              ${res.strengths.map((s) => `<div class="text-xs">• ${s}</div>`).join('')}
            </div>
          </div>
        ` : ''}
      </div>

      <h2 class="section-title">Your Personalized Action Plan <small>${res.recommendations.length} steps</small></h2>
      <div class="stack">
        ${res.recommendations.length ? res.recommendations.map((r, i) => `
          <div class="card-flat" style="border-left:4px solid ${r.priority === 'CRITICAL' ? 'var(--danger)' : r.priority === 'HIGH' ? 'var(--warn)' : 'var(--info)'};">
            <div class="row-between">
              <span class="badge ${prioBadge(r.priority)}">${r.priority}</span>
              <span class="text-xs text-muted">${r.category}</span>
            </div>
            <strong style="display:block;margin-top:6px;font-size:0.95rem;">${i + 1}. ${r.title}</strong>
            <p class="text-sm text-muted mt-8 mb-0">${r.detail}</p>
          </div>
        `).join('') : `
          <div class="card text-success">
            <strong>🏆 Endgame Meta Squad Detected!</strong>
            <p class="text-sm text-muted mt-8 mb-0">Your formation, stars, gear, and tech are optimized. Focus on EW Lv 30, Mythic Blueprints, T11 prep, and building your Counter Squad 2!</p>
          </div>
        `}
      </div>
    `;

    out.querySelector('#sendToBattleBtn').addEventListener('click', () => {
      window.LW.tempBattleConfigA = structuredClone(config);
      window.LW.tempBattleConfigA.name = 'My Squad';
      window.LW.navigate('battle');
      window.LW.toast('Your exact team is loaded in Battle Simulator!');
    });
  }

  const slotLabels = ['Front 1 (Main Tank)', 'Front 2 (Off Tank)', 'Back 1 (Main Carry)', 'Back 2 (Sub DPS)', 'Back 3 (Support/DPS)'];

  container.innerHTML = `
    <div class="page-head">
      <h1>My Team Advisor</h1>
      <p>Enter your current 5 heroes, stars, gear & HQ below. We auto-save on your phone and generate your exact next upgrades.</p>
    </div>

    <div class="card">
      <div class="row-between" style="margin-bottom:10px;">
        <strong>1. Account & Squad Setup</strong>
        <button class="btn btn-secondary btn-sm" id="resetTeamBtn">Reset</button>
      </div>

      <div class="grid-2">
        <div class="form-group">
          <label for="advGoal">Primary Focus</label>
          <select id="advGoal" class="select">
            <option value="pvp" ${config.goal === 'pvp' ? 'selected' : ''}>PvP / Alliance Wars</option>
            <option value="f2p" ${config.goal === 'f2p' ? 'selected' : ''}>F2P / Fast Growth</option>
            <option value="boss" ${config.goal === 'boss' ? 'selected' : ''}>World Boss (Wanted Code)</option>
          </select>
        </div>
        <div class="form-group">
          <label for="advHq">HQ Level (1–35)</label>
          <input id="advHq" type="number" min="1" max="35" class="input" value="${config.hqLevel}" />
        </div>
        <div class="form-group">
          <label for="advTroop">Troop Tier</label>
          <select id="advTroop" class="select">
            ${['T7', 'T8', 'T9', 'T10', 'T11'].map((t) => `<option value="${t}" ${config.troopTier === t ? 'selected' : ''}>${t} Troops</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label for="advGear">Avg Squad 1 Gear</label>
          <select id="advGear" class="select">
            <option value="purple" ${config.gearTier === 'purple' ? 'selected' : ''}>Purple Gear</option>
            <option value="gold20" ${config.gearTier === 'gold20' ? 'selected' : ''}>Gold Lv 1–30</option>
            <option value="gold40" ${config.gearTier === 'gold40' ? 'selected' : ''}>Gold Lv 40</option>
            <option value="goldStar" ${config.gearTier === 'goldStar' ? 'selected' : ''}>Starred Gold (1–4★)</option>
            <option value="mythic" ${config.gearTier === 'mythic' ? 'selected' : ''}>Mythic (Red) Gear</option>
          </select>
        </div>
        <div class="form-group">
          <label for="advDrone">Drone Level (1–200)</label>
          <input id="advDrone" type="number" min="1" max="200" class="input" value="${config.droneLevel}" />
        </div>
        <div class="form-group">
          <label for="advGorilla">Overlord Gorilla</label>
          <select id="advGorilla" class="select">
            <option value="no" ${!config.hasGorilla ? 'selected' : ''}>Not Deployed Yet</option>
            <option value="yes" ${config.hasGorilla ? 'selected' : ''}>Deployed (Rookie+)</option>
          </select>
        </div>
      </div>

      <strong style="display:block;margin:16px 0 8px;">2. Your 5 Squad Heroes</strong>
      <div class="stack" style="gap:8px;" id="advisorSlots">
        ${config.slots.map((slot, i) => `
          <div class="card-subtle">
            <div class="text-xs text-accent" style="font-weight:800;margin-bottom:6px;">${slotLabels[i]}</div>
            <div class="grid-2" style="gap:8px;">
              <select class="select slot-hero" data-idx="${i}">
                ${heroOptions(slot.heroId)}
              </select>
              <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;">
                <select class="select slot-stars" data-idx="${i}" aria-label="Stars" style="padding:6px;">
                  ${[1, 2, 3, 4, 5].map((st) => `<option value="${st}" ${slot.stars === st ? 'selected' : ''}>${st}★</option>`).join('')}
                </select>
                <input type="number" class="input slot-lv" data-idx="${i}" min="1" max="175" value="${slot.level}" placeholder="Lv" aria-label="Level" style="padding:6px;" />
                <input type="number" class="input slot-ew" data-idx="${i}" min="0" max="30" value="${slot.ew || 0}" placeholder="EW" aria-label="Exclusive Weapon Level" title="Exclusive Weapon Level (0-30)" style="padding:6px;" />
              </div>
            </div>
            <div class="text-xs text-dim" style="margin-top:4px;">Right boxes: Stars • Hero Lv • Exclusive Weapon Lv (0–30)</div>
          </div>
        `).join('')}
      </div>
    </div>

    <div id="advisorOutput" class="mt-16"></div>
  `;

  // Wire inputs
  const bindVal = (id, fn) => container.querySelector(id).addEventListener('change', (e) => { fn(e.target.value); renderReport(); });
  bindVal('#advGoal', (v) => { config.goal = v; });
  bindVal('#advHq', (v) => { config.hqLevel = Math.max(1, Math.min(35, Number(v) || 20)); });
  bindVal('#advTroop', (v) => { config.troopTier = v; });
  bindVal('#advGear', (v) => { config.gearTier = v; });
  bindVal('#advDrone', (v) => { config.droneLevel = Math.max(1, Math.min(200, Number(v) || 50)); });
  bindVal('#advGorilla', (v) => { config.hasGorilla = v === 'yes'; });

  container.querySelectorAll('.slot-hero').forEach((el) => {
    el.addEventListener('change', (e) => { config.slots[Number(e.target.dataset.idx)].heroId = e.target.value; renderReport(); });
  });
  container.querySelectorAll('.slot-stars').forEach((el) => {
    el.addEventListener('change', (e) => { config.slots[Number(e.target.dataset.idx)].stars = Number(e.target.value); renderReport(); });
  });
  container.querySelectorAll('.slot-lv').forEach((el) => {
    el.addEventListener('change', (e) => { config.slots[Number(e.target.dataset.idx)].level = Math.max(1, Math.min(175, Number(e.target.value) || 100)); renderReport(); });
  });
  container.querySelectorAll('.slot-ew').forEach((el) => {
    el.addEventListener('change', (e) => { config.slots[Number(e.target.dataset.idx)].ew = Math.max(0, Math.min(30, Number(e.target.value) || 0)); renderReport(); });
  });

  container.querySelector('#resetTeamBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    window.LW.views.advisor(container);
    window.LW.toast('Reset to sample F2P Tank squad');
  });

  renderReport();
};
