window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.advisor = function (container) {
  const STORAGE_KEY = 'lw_saved_team_v1';
  const heroes = window.LW.data.HEROES;
  const ico = window.LW.icons;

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
    return ['UR', 'SSR', 'SR'].map((r) => `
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
      <div class="card" style="border-color:rgba(240,180,41,0.45);">
        <div class="row-between">
          <div>
            <span class="eyebrow">SQUAD DIAGNOSTIC GRADE</span>
            <div class="row-wrap" style="margin-top:4px;">
              <span class="kpi-num text-accent">${res.grade}</span>
              <span class="badge badge-ur mono">${res.score}/100</span>
              <span class="badge badge-muted mono">~${res.totalMillions}M EST.</span>
            </div>
          </div>
          <button class="btn btn-primary btn-sm" id="sendToBattleBtn">${ico.battle} Test in Sim</button>
        </div>

        <div class="grid-2 mt-12">
          <div class="card-subtle">
            <div class="tele-label">Formation Aura</div>
            <div class="tele-val" style="font-size:0.78rem;">${res.aura.label}</div>
          </div>
          <div class="card-subtle">
            <div class="tele-label">Counter Matchup</div>
            <div class="tele-val" style="font-size:0.78rem;">Beats ${res.counterInfo.beats} • Weak vs ${res.counterInfo.losesTo}</div>
          </div>
        </div>

        ${res.strengths.length ? `
          <div class="mt-12">
            <div class="eyebrow text-success" style="margin-bottom:6px;">ACTIVE STRENGTHS</div>
            <div class="stack" style="gap:5px;">
              ${res.strengths.map((s) => `<div class="text-xs text-muted">• ${s}</div>`).join('')}
            </div>
          </div>
        ` : ''}
      </div>

      <h2 class="section-title"><span class="st-text">Priority Upgrade Roadmap</span> <small>${res.recommendations.length} ACTIONS</small></h2>
      <div class="stack">
        ${res.recommendations.length ? res.recommendations.map((r, i) => `
          <div class="card-flat" style="border-left:3px solid ${r.priority === 'CRITICAL' ? 'var(--danger)' : r.priority === 'HIGH' ? 'var(--gold)' : 'var(--info)'};">
            <div class="row-between">
              <span class="badge ${prioBadge(r.priority)}">${r.priority}</span>
              <span class="text-xs text-dim mono">${r.category.toUpperCase()}</span>
            </div>
            <strong style="display:block;margin-top:7px;font-family:var(--font-display);font-size:0.96rem;text-transform:uppercase;">${i + 1}. ${r.title}</strong>
            <p class="text-sm text-muted mt-8 mb-0">${r.detail}</p>
          </div>
        `).join('') : `
          <div class="card" style="border-color:var(--success);">
            <strong class="text-success" style="font-family:var(--font-display);text-transform:uppercase;">Endgame Meta Squad Verified</strong>
            <p class="text-sm text-muted mt-8 mb-0">Your formation, stars, gear, and tech are optimized. Push EW Lv 30, Mythic Blueprints, T11 prep, and your Counter Squad 2.</p>
          </div>
        `}
      </div>
    `;

    out.querySelector('#sendToBattleBtn').addEventListener('click', () => {
      window.LW.tempBattleConfigA = structuredClone(config);
      window.LW.tempBattleConfigA.name = 'My S1821 Squad';
      window.LW.navigate('battle');
      window.LW.toast('Loaded your saved squad into Battle Simulator');
    });
  }

  const slotLabels = ['Front 1 — Main Tank', 'Front 2 — Off Tank', 'Back 1 — Main Carry', 'Back 2 — Sub DPS', 'Back 3 — Support / DPS'];

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">PERSONALIZED SQUAD AUDIT</span>
      <h1>My Team Advisor</h1>
      <p>Enter your current 5 heroes, stars, gear &amp; HQ below. Auto-saves on your device and builds your exact upgrade order.</p>
    </div>

    <div class="card">
      <div class="row-between" style="margin-bottom:10px;">
        <strong style="font-family:var(--font-display);text-transform:uppercase;">1. Account &amp; Base Parameters</strong>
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
          <input id="advHq" type="number" min="1" max="35" class="input mono" value="${config.hqLevel}" />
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
          <input id="advDrone" type="number" min="1" max="200" class="input mono" value="${config.droneLevel}" />
        </div>
        <div class="form-group">
          <label for="advGorilla">Overlord Gorilla</label>
          <select id="advGorilla" class="select">
            <option value="no" ${!config.hasGorilla ? 'selected' : ''}>Not Deployed Yet</option>
            <option value="yes" ${config.hasGorilla ? 'selected' : ''}>Deployed (Rookie+)</option>
          </select>
        </div>
      </div>

      <strong style="display:block;margin:16px 0 8px;font-family:var(--font-display);text-transform:uppercase;">2. Squad Roster (5 Heroes + Overlord Companion)</strong>
      <div class="stack" style="gap:8px;">
        ${config.slots.map((slot, i) => {
          const h = window.LW.data.getHeroById(slot.heroId);
          return `
            <div class="card-subtle" style="display:flex;align-items:center;gap:10px;">
              <img class="adv-slot-img" data-idx="${i}" src="${h ? h.portrait : 'assets/img/hero-kimberly.jpg'}" alt="${h ? h.name : 'Hero'}" style="width:48px;height:48px;border-radius:11px;object-fit:cover;flex-shrink:0;border:2px solid var(--line-strong);" />
              <div style="flex:1;min-width:0;">
                <div class="eyebrow" style="margin-bottom:5px;">${slotLabels[i]}</div>
                <div class="grid-2" style="gap:8px;">
                  <select class="select slot-hero" data-idx="${i}">
                    ${heroOptions(slot.heroId)}
                  </select>
                  <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;">
                    <select class="select slot-stars mono" data-idx="${i}" aria-label="Stars" style="padding:6px;">
                      ${[1, 2, 3, 4, 5].map((st) => `<option value="${st}" ${slot.stars === st ? 'selected' : ''}>${st}★</option>`).join('')}
                    </select>
                    <input type="number" class="input slot-lv mono" data-idx="${i}" min="1" max="175" value="${slot.level}" aria-label="Level" style="padding:6px;" />
                    <input type="number" class="input slot-ew mono" data-idx="${i}" min="0" max="30" value="${slot.ew || 0}" aria-label="Exclusive Weapon Level" style="padding:6px;" />
                  </div>
                </div>
                <div class="text-xs text-dim mono" style="margin-top:4px;">FIELDS: STARS • HERO LV • EW LV (0–30)</div>
              </div>
            </div>
          `;
        }).join('')}

        <div class="overlord-slot-bar" id="advGorillaBar">
          <img src="assets/img/gorilla.jpg" alt="Overlord Gorilla" />
          <div style="flex:1;min-width:0;">
            <div class="row-between">
              <strong class="text-xs">6TH SLOT: OVERLORD GORILLA</strong>
              <span class="badge ${config.hasGorilla ? 'badge-success' : 'badge-muted'}" id="advGorillaBadge">${config.hasGorilla ? 'DEPLOYED' : 'NOT DEPLOYED'}</span>
            </div>
            <div class="text-xs text-muted">Toggle in Account Parameters above (Rookie Partner I unlocks in Season 2+).</div>
          </div>
        </div>
      </div>
    </div>

    <div id="advisorOutput" class="mt-16"></div>
  `;

  const bindVal = (id, fn) => container.querySelector(id).addEventListener('change', (e) => { fn(e.target.value); renderReport(); });
  bindVal('#advGoal', (v) => { config.goal = v; });
  bindVal('#advHq', (v) => { config.hqLevel = Math.max(1, Math.min(35, Number(v) || 20)); });
  bindVal('#advTroop', (v) => { config.troopTier = v; });
  bindVal('#advGear', (v) => { config.gearTier = v; });
  bindVal('#advDrone', (v) => { config.droneLevel = Math.max(1, Math.min(200, Number(v) || 50)); });
  bindVal('#advGorilla', (v) => {
    config.hasGorilla = v === 'yes';
    const b = container.querySelector('#advGorillaBadge');
    if (b) {
      b.textContent = config.hasGorilla ? 'DEPLOYED' : 'NOT DEPLOYED';
      b.className = `badge ${config.hasGorilla ? 'badge-success' : 'badge-muted'}`;
    }
  });

  container.querySelectorAll('.slot-hero').forEach((el) => el.addEventListener('change', (e) => {
    const idx = Number(e.target.dataset.idx);
    config.slots[idx].heroId = e.target.value;
    const h = window.LW.data.getHeroById(e.target.value);
    const img = container.querySelector(`.adv-slot-img[data-idx="${idx}"]`);
    if (img && h) { img.src = h.portrait; img.alt = h.name; }
    renderReport();
  }));
  container.querySelectorAll('.slot-stars').forEach((el) => el.addEventListener('change', (e) => { config.slots[Number(e.target.dataset.idx)].stars = Number(e.target.value); renderReport(); }));
  container.querySelectorAll('.slot-lv').forEach((el) => el.addEventListener('change', (e) => { config.slots[Number(e.target.dataset.idx)].level = Math.max(1, Math.min(175, Number(e.target.value) || 100)); renderReport(); }));
  container.querySelectorAll('.slot-ew').forEach((el) => el.addEventListener('change', (e) => { config.slots[Number(e.target.dataset.idx)].ew = Math.max(0, Math.min(30, Number(e.target.value) || 0)); renderReport(); }));

  container.querySelector('#resetTeamBtn').addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    window.LW.views.advisor(container);
    window.LW.toast('Reset to default F2P Tank squad');
  });

  renderReport();
};
