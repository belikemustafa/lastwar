window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.battle = function (container) {
  const heroes = window.LW.data.HEROES;
  const ico = window.LW.icons;

  const PRESETS = {
    metaTank: { name: 'Meta Tank', ids: ['murphy', 'williams', 'kimberly', 'stetmann', 'marshall'] },
    metaAir: { name: 'Meta Aircraft', ids: ['lucius', 'carlie', 'dva', 'schuyler', 'morrison'] },
    metaMissile: { name: 'Meta Missile', ids: ['adam', 'mcgregor', 'tesla', 'fiona', 'swift'] },
    hybridTank: { name: '4-Tank + Lucius', ids: ['murphy', 'lucius', 'kimberly', 'stetmann', 'marshall'] },
    f2pTank: { name: 'F2P Tank', ids: ['murphy', 'violet', 'kimberly', 'mason', 'marshall'] }
  };

  function makeTeam(name, ids, stars = 5, level = 150, ew = 10, droneLevel = 110, gearTier = 'goldStar', troopTier = 'T10') {
    return {
      name,
      gearTier,
      troopTier,
      droneLevel,
      techBonus: 15,
      hasGorilla: true,
      slots: ids.map((id) => ({ heroId: id, stars, level, ew }))
    };
  }

  let teamA = makeTeam('Meta Tank', PRESETS.metaTank.ids);
  let teamB = makeTeam('Meta Aircraft', PRESETS.metaAir.ids);

  if (window.LW.tempBattleConfigA) {
    teamA = { techBonus: 10, ...window.LW.tempBattleConfigA };
    window.LW.tempBattleConfigA = null;
  } else if (window.LW.tempBattlePresetA) {
    teamA = makeTeam(window.LW.tempBattlePresetNameA || 'Selected Squad', window.LW.tempBattlePresetA);
    window.LW.tempBattlePresetA = null;
  }

  let editSide = 'A';

  function heroOptions(selectedId) {
    return ['UR', 'SSR', 'SR'].map((r) => `
      <optgroup label="${r}">
        ${heroes.filter((h) => h.rarity === r).map((h) =>
          `<option value="${h.id}" ${h.id === selectedId ? 'selected' : ''}>${h.name} (${h.type[0]}•${h.role[0]})</option>`
        ).join('')}
      </optgroup>
    `).join('');
  }

  function renderEditor() {
    const team = editSide === 'A' ? teamA : teamB;
    const est = window.LW.engine.estimateSquadPower(team);
    const slotNames = ['Front 1', 'Front 2', 'Back 1', 'Back 2', 'Back 3'];

    const editorEl = container.querySelector('#battleEditor');
    editorEl.innerHTML = `
      <div class="row-between" style="margin-bottom:10px;">
        <div>
          <strong style="color:${editSide === 'A' ? 'var(--info)' : 'var(--danger)'};">Team ${editSide}: ${team.name}</strong>
          <div class="text-xs text-muted mono">${est.aura.label} • ${est.totalMillions}M EST.</div>
        </div>
      </div>

      <div class="filter-bar" style="margin-bottom:10px;">
        <button class="chip" data-load-preset="mySaved">My Saved Team</button>
        <button class="chip" data-load-preset="metaTank">Meta Tank</button>
        <button class="chip" data-load-preset="metaAir">Meta Air</button>
        <button class="chip" data-load-preset="metaMissile">Meta Missile</button>
        <button class="chip" data-load-preset="hybridTank">4T + Lucius</button>
        <button class="chip" data-load-preset="f2pTank">F2P Tank</button>
      </div>

      <div class="grid-2" style="gap:8px;">
        <div class="form-group">
          <label>Gear Tier</label>
          <select class="select" id="edGear">
            <option value="purple" ${team.gearTier === 'purple' ? 'selected' : ''}>Purple</option>
            <option value="gold20" ${team.gearTier === 'gold20' ? 'selected' : ''}>Gold Lv20</option>
            <option value="gold40" ${team.gearTier === 'gold40' ? 'selected' : ''}>Gold Lv40</option>
            <option value="goldStar" ${team.gearTier === 'goldStar' ? 'selected' : ''}>Starred Gold</option>
            <option value="mythic" ${team.gearTier === 'mythic' ? 'selected' : ''}>Mythic (Red)</option>
          </select>
        </div>
        <div class="form-group">
          <label>Troop Tier</label>
          <select class="select" id="edTroop">
            ${['T7', 'T8', 'T9', 'T10', 'T11'].map((t) => `<option value="${t}" ${team.troopTier === t ? 'selected' : ''}>${t}</option>`).join('')}
          </select>
        </div>
        <div class="form-group">
          <label>Drone Lv (${team.droneLevel})</label>
          <input type="range" id="edDrone" min="1" max="200" value="${team.droneLevel}" />
        </div>
        <div class="form-group">
          <label>Tech / Deco Buff (+${team.techBonus}%)</label>
          <input type="range" id="edTech" min="0" max="60" value="${team.techBonus}" />
        </div>
      </div>

      <div class="overlord-slot-bar mt-12">
        <img src="assets/img/gorilla.jpg" alt="Overlord Gorilla" />
        <div style="flex:1;min-width:0;">
          <label class="text-xs" style="display:flex;align-items:center;gap:7px;cursor:pointer;font-weight:800;">
            <input type="checkbox" id="edGorilla" ${team.hasGorilla ? 'checked' : ''} />
            <span>6th Slot: Overlord Gorilla Deployed</span>
          </label>
          <div class="text-xs text-muted">+8% Combat Stats &amp; casts Brutal Roar AoE (-6% Enemy ATK) every 4 rounds</div>
        </div>
      </div>

      <div class="stack mt-12" style="gap:7px;">
        ${team.slots.map((s, idx) => {
          const h = window.LW.data.getHeroById(s.heroId);
          return `
            <div class="card-subtle" style="padding:8px 10px;display:flex;align-items:center;gap:9px;">
              ${h ? `<img src="${h.portrait}" alt="${h.name}" style="width:38px;height:38px;border-radius:9px;object-fit:cover;flex-shrink:0;" />` : ''}
              <div style="flex:1;min-width:0;">
                <div style="display:grid;grid-template-columns:1.5fr 0.65fr 0.7fr 0.7fr;gap:5px;align-items:center;">
                  <select class="select b-hero" data-idx="${idx}" style="padding:6px;font-size:0.8rem;">${heroOptions(s.heroId)}</select>
                  <select class="select b-stars mono" data-idx="${idx}" style="padding:6px;font-size:0.78rem;">
                    ${[1, 2, 3, 4, 5].map((st) => `<option value="${st}" ${s.stars === st ? 'selected' : ''}>${st}★</option>`).join('')}
                  </select>
                  <input type="number" class="input b-lv mono" data-idx="${idx}" min="1" max="175" value="${s.level}" style="padding:6px;font-size:0.78rem;" />
                  <input type="number" class="input b-ew mono" data-idx="${idx}" min="0" max="30" value="${s.ew}" style="padding:6px;font-size:0.78rem;" />
                </div>
                <div class="text-xs text-dim mono" style="margin-top:3px;">${slotNames[idx].toUpperCase()} • STARS • LV • EW</div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    editorEl.querySelectorAll('[data-load-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.loadPreset;
        if (key === 'mySaved') {
          try {
            const raw = localStorage.getItem('lw_saved_team_v1');
            if (!raw) { window.LW.toast('Save your squad in Team Advisor first'); return; }
            const saved = JSON.parse(raw);
            Object.assign(team, { name: 'My S1821 Squad', techBonus: 15, ...saved });
          } catch (e) {}
        } else if (PRESETS[key]) {
          team.name = PRESETS[key].name;
          team.slots = PRESETS[key].ids.map((id, i) => ({
            heroId: id,
            stars: team.slots[i]?.stars || 5,
            level: team.slots[i]?.level || 150,
            ew: team.slots[i]?.ew ?? 10
          }));
        }
        renderEditor();
        runAndRenderBattle();
      });
    });

    editorEl.querySelector('#edGear').addEventListener('change', (e) => { team.gearTier = e.target.value; renderEditor(); });
    editorEl.querySelector('#edTroop').addEventListener('change', (e) => { team.troopTier = e.target.value; renderEditor(); });
    editorEl.querySelector('#edDrone').addEventListener('input', (e) => { team.droneLevel = Number(e.target.value); renderEditor(); });
    editorEl.querySelector('#edTech').addEventListener('input', (e) => { team.techBonus = Number(e.target.value); renderEditor(); });
    editorEl.querySelector('#edGorilla').addEventListener('change', (e) => { team.hasGorilla = e.target.checked; renderEditor(); });
    editorEl.querySelectorAll('.b-hero').forEach((el) => el.addEventListener('change', (e) => { team.slots[Number(e.target.dataset.idx)].heroId = e.target.value; renderEditor(); }));
    editorEl.querySelectorAll('.b-stars').forEach((el) => el.addEventListener('change', (e) => { team.slots[Number(e.target.dataset.idx)].stars = Number(e.target.value); renderEditor(); }));
    editorEl.querySelectorAll('.b-lv').forEach((el) => el.addEventListener('change', (e) => { team.slots[Number(e.target.dataset.idx)].level = Math.max(1, Math.min(175, Number(e.target.value) || 100)); renderEditor(); }));
    editorEl.querySelectorAll('.b-ew').forEach((el) => el.addEventListener('change', (e) => { team.slots[Number(e.target.dataset.idx)].ew = Math.max(0, Math.min(30, Number(e.target.value) || 0)); renderEditor(); }));
  }

  function runAndRenderBattle() {
    const res = window.LW.engine.simulateBattle(teamA, teamB);
    const out = container.querySelector('#battleResult');
    const maxDmg = Math.max(1, ...res.sideA.units.map((u) => u.dmgDealt), ...res.sideB.units.map((u) => u.dmgDealt));

    const winnerText = res.winner === 'A'
      ? `VICTORY — TEAM A (${res.sideA.name.toUpperCase()})`
      : res.winner === 'B'
        ? `VICTORY — TEAM B (${res.sideB.name.toUpperCase()})`
        : 'BATTLE DRAW';

    const renderUnitList = (team, barCls) => team.units.map((u) => {
      const hpPct = Math.round((Math.max(0, u.hp) / u.maxHp) * 100);
      const dmgPct = Math.round((u.dmgDealt / maxDmg) * 100);
      return `
        <div class="arena-unit ${u.hp <= 0 ? 'ko' : ''}" style="display:flex;gap:10px;align-items:center;">
          <img src="${u.hero.portrait}" alt="${u.hero.name}" style="width:46px;height:46px;border-radius:10px;object-fit:cover;flex-shrink:0;border:2px solid ${u.hp <= 0 ? 'var(--danger)' : 'var(--line-strong)'};" />
          <div style="flex:1;min-width:0;">
            <div class="row-between">
              <strong class="text-sm">${u.hero.name} <span class="text-xs text-muted mono">${u.row[0]} • ${u.stars}★</span></strong>
              <span class="text-xs mono ${u.hp <= 0 ? 'text-danger' : 'text-success'}">${u.hp <= 0 ? 'K.O.' : hpPct + '% HP'}</span>
            </div>
            <div class="bar-track mt-8" style="height:5px;">
              <div class="bar-fill ${u.hp > 0 ? 'bar-green' : 'bar-rose'}" style="width:${hpPct}%;"></div>
            </div>
            <div class="row-between" style="margin-top:4px;">
              <span class="text-xs text-muted mono">DMG ${u.dmgDealt.toLocaleString()}</span>
              <span class="text-xs text-muted mono">TANK ${u.dmgTaken.toLocaleString()}</span>
            </div>
            <div class="bar-track" style="height:4px;margin-top:3px;">
              <div class="bar-fill ${barCls}" style="width:${dmgPct}%;"></div>
            </div>
          </div>
        </div>
      `;
    }).join('');

    const cleanLog = (txt) => txt.replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '').trim();

    out.innerHTML = `
      <div class="arena-box">
        <div class="card-indigo" style="text-align:center;margin-bottom:14px;">
          <span class="badge" style="background:rgba(249,115,22,0.24);color:#fdba74;">${res.roundsPlayed} ROUNDS SIMULATED</span>
          <h2 style="margin:8px 0 4px;font-size:1.25rem;color:#ffffff;">${winnerText}</h2>
          <div class="text-xs text-muted">${res.counterNote}</div>
          ${res.mvp ? `
            <div style="display:inline-flex;align-items:center;gap:8px;margin-top:10px;background:rgba(255,255,255,0.1);padding:6px 12px;border-radius:999px;">
              <img src="${res.mvp.hero.portrait}" alt="${res.mvp.hero.name}" style="width:26px;height:26px;border-radius:999px;object-fit:cover;" />
              <span class="text-xs mono" style="color:#fde68a;font-weight:800;">MVP: ${res.mvp.hero.name.toUpperCase()} — ${res.mvp.dmgDealt.toLocaleString()} DMG</span>
            </div>
          ` : ''}
        </div>

        <div class="arena-teams">
          <div>
            <div class="row-between" style="margin-bottom:6px;">
              <strong style="color:var(--info);">Team A: ${res.sideA.name}</strong>
              <span class="badge badge-muted mono">${res.sideA.hpPct}% HP</span>
            </div>
            ${teamA.hasGorilla ? `
              <div class="overlord-slot-bar" style="margin-bottom:7px;padding:6px 9px;">
                <img src="assets/img/gorilla.jpg" alt="Overlord Gorilla" style="width:32px;height:32px;border-radius:8px;" />
                <div class="text-xs"><strong>Overlord Gorilla Active</strong> <span class="text-muted">• Brutal Roar +8% Stats</span></div>
              </div>
            ` : ''}
            <div class="stack" style="gap:7px;">${renderUnitList(res.sideA, 'bar-cyan')}</div>
          </div>

          <div>
            <div class="row-between" style="margin-bottom:6px;">
              <strong style="color:var(--danger);">Team B: ${res.sideB.name}</strong>
              <span class="badge badge-muted mono">${res.sideB.hpPct}% HP</span>
            </div>
            ${teamB.hasGorilla ? `
              <div class="overlord-slot-bar" style="margin-bottom:7px;padding:6px 9px;">
                <img src="assets/img/gorilla.jpg" alt="Overlord Gorilla" style="width:32px;height:32px;border-radius:8px;" />
                <div class="text-xs"><strong>Overlord Gorilla Active</strong> <span class="text-muted">• Brutal Roar +8% Stats</span></div>
              </div>
            ` : ''}
            <div class="stack" style="gap:7px;">${renderUnitList(res.sideB, 'bar-rose')}</div>
          </div>
        </div>

        <details class="accordion mt-12">
          <summary>Combat Log (${res.logs.length} Events)</summary>
          <div class="accordion-body">
            <div class="combat-log">
              ${res.logs.map((l) => `<div class="log-entry ${l.side}">${l.round ? `<strong class="mono">R${String(l.round).padStart(2, '0')}</strong> ` : ''}${cleanLog(l.text)}</div>`).join('')}
            </div>
          </div>
        </details>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">IMMERSIVE 5V5 COMBAT ARENA</span>
      <h1>Custom Battle Simulator</h1>
      <p>Pit any two squads head-to-head with real hero portraits, troop counters (±20%), shields, stuns, counter-attacks, EW buffs &amp; Drone strikes.</p>
    </div>

    <div class="card">
      <div class="seg-tabs" id="sideSwitcher" style="margin-bottom:12px;">
        <button class="seg-tab active" data-side="A">Configure Team A</button>
        <button class="seg-tab" data-side="B">Configure Team B</button>
      </div>
      <div id="battleEditor"></div>
      <div class="row-wrap mt-12">
        <button class="btn btn-primary btn-block" id="runBattleBtn">${ico.battle} Run 5v5 Simulation</button>
      </div>
    </div>

    <div id="battleResult" class="mt-16"></div>
  `;

  container.querySelectorAll('#sideSwitcher .seg-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('#sideSwitcher .seg-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      editSide = btn.dataset.side;
      renderEditor();
    });
  });

  container.querySelector('#runBattleBtn').addEventListener('click', () => {
    runAndRenderBattle();
    container.querySelector('#battleResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  renderEditor();
  runAndRenderBattle();
};
