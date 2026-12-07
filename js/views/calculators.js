window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

// Full 7-tool cpt-hedge.com inspired Calculator Suite
window.LW.views.calculators = function (container) {
  let tab = 'shards';

  // Exact UR Hero Shards per star tier (0 -> 5 stars)
  const HERO_SHARD_TIERS = [
    { star: 0, toNext: 10, cum: 0, label: 'Locked → 0★ Unlock (10)' },
    { star: 1, toNext: 25, cum: 10, label: '0★ → 1★ (25)' },
    { star: 2, toNext: 50, cum: 35, label: '1★ → 2★ (50)' },
    { star: 3, toNext: 100, cum: 85, label: '2★ → 3★ (100)' },
    { star: 4, toNext: 300, cum: 185, label: '3★ → 4★ (300 — Big Spike!)' },
    { star: 5, toNext: 500, cum: 485, label: '4★ → 5★ (500 — Max + EW Gate)' }
  ];
  // Cumulative UR shards from 0★ to N★ (1★=25, 2★=75, 3★=175, 4★=475, 5★=975)
  const STAR_CUM = [0, 25, 75, 175, 475, 975];

  function ewShardsToLevel(lv) {
    let total = 0;
    if (lv >= 1) total += 50;
    for (let i = 2; i <= lv; i++) {
      if (i <= 5) total += 20;
      else if (i <= 10) total += 40;
      else if (i <= 15) total += 60;
      else if (i <= 20) total += 100;
      else if (i <= 25) total += 150;
      else total += 200;
    }
    return total;
  }

  function expForLevelM(lv) {
    if (lv <= 50) return 0.15 + lv * 0.045;
    if (lv <= 100) return 2.4 + Math.pow((lv - 50) / 10, 2.05) * 1.15;
    if (lv <= 150) return 32 + Math.pow((lv - 100) / 10, 2.15) * 4.8;
    return 185 + Math.pow((lv - 150) / 10, 2.2) * 18.5;
  }

  function totalExpM(fromLv, toLv) {
    let sum = 0;
    for (let l = fromLv; l < toLv; l++) sum += expForLevelM(l);
    return sum;
  }

  function dronePartsToLevel(lv) {
    // Cumulative Drone Parts curve every 5-level gate (Lv 1 -> 200)
    let total = 0;
    for (let i = 5; i <= lv; i += 5) {
      if (i <= 40) total += 40;
      else if (i <= 80) total += 100;
      else if (i <= 115) total += 220;
      else if (i <= 145) total += 450;
      else if (i <= 170) total += 950;
      else total += 1800;
    }
    return total;
  }

  function formatExp(m) {
    return m >= 1000 ? `${(m / 1000).toFixed(2)}G` : `${m.toFixed(1)}M`;
  }

  function renderTab() {
    const body = container.querySelector('#calcBody');

    if (tab === 'shards') {
      body.innerHTML = `
        <div class="card">
          <span class="eyebrow">UR HERO STAR PLANNER</span>
          <h2 style="margin:4px 0 12px;font-size:1.15rem;">UR Hero Shards Calculator (0★ → 5★)</h2>
          <div class="grid-3" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
            <div class="form-group">
              <label for="shFrom">Current ★ (0–4)</label>
              <select id="shFrom" class="select mono">
                ${[0, 1, 2, 3, 4].map((s) => `<option value="${s}" ${s === 3 ? 'selected' : ''}>${s}★</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="shTiers">Sub-Tiers (0–4)</label>
              <select id="shTiers" class="select mono">
                ${[0, 1, 2, 3, 4].map((t) => `<option value="${t}">${t}/5</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label for="shTo">Target ★ (1–5)</label>
              <select id="shTo" class="select mono">
                ${[1, 2, 3, 4, 5].map((s) => `<option value="${s}" ${s === 5 ? 'selected' : ''}>${s}★</option>`).join('')}
              </select>
            </div>
          </div>
          <div id="shOut" class="card-indigo mt-12"></div>
          <div class="table-wrap mt-12">
            <table class="data-table">
              <thead><tr><th>Star Tier</th><th>Per Sub-Tier (×5)</th><th>Tier Cost</th><th>Cumulative</th></tr></thead>
              <tbody>
                <tr><td>0★ → 1★</td><td class="mono">5</td><td class="mono">25</td><td class="mono"><strong>25</strong></td></tr>
                <tr><td>1★ → 2★</td><td class="mono">10</td><td class="mono">50</td><td class="mono"><strong>75</strong></td></tr>
                <tr><td>2★ → 3★</td><td class="mono">20</td><td class="mono">100</td><td class="mono"><strong>175</strong></td></tr>
                <tr><td>3★ → 4★</td><td class="mono">60</td><td class="mono text-accent"><strong>300</strong></td><td class="mono"><strong>475</strong></td></tr>
                <tr><td>4★ → 5★</td><td class="mono">100</td><td class="mono text-accent"><strong>500</strong></td><td class="mono"><strong>975</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
      const upd = () => {
        const f = Number(body.querySelector('#shFrom').value);
        const sub = Number(body.querySelector('#shTiers').value);
        const t = Math.max(f + 1, Number(body.querySelector('#shTo').value));
        const perSub = [5, 10, 20, 60, 100][f] || 0;
        const currCum = STAR_CUM[f] + sub * perSub;
        const need = Math.max(0, STAR_CUM[t] - currCum);
        const vsPts = (need * 20000).toLocaleString();
        body.querySelector('#shOut').innerHTML = `
          <div class="row-between">
            <div>
              <div class="tele-label">UR SHARDS NEEDED (${f}★.${sub} → ${t}★)</div>
              <div class="kpi-num mono" style="color:#fdba74;">${need.toLocaleString()} Shards</div>
            </div>
            <span class="badge badge-ur">THU VS DAY</span>
          </div>
          <div class="text-xs text-muted mt-8">Base Thursday VS points (before Alliance Duel Tech): ~<strong>${vsPts} pts</strong>. Push Carry to 5★ first!</div>
        `;
      };
      ['#shFrom', '#shTiers', '#shTo'].forEach((id) => body.querySelector(id).addEventListener('change', upd));
      upd();
    } else if (tab === 'gear') {
      body.innerHTML = `
        <div class="card">
          <span class="eyebrow">UR GOLD &amp; MYTHIC RED GEAR</span>
          <h2 style="margin:4px 0 12px;font-size:1.15rem;">Gear Ore, Gold &amp; Blueprints Calculator</h2>
          <div class="grid-3" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
            <div class="form-group">
              <label for="grFrom">Current Stage</label>
              <select id="grFrom" class="select">
                <option value="0">Gold Lv 0</option>
                <option value="1" selected>Gold Lv 40 (0★)</option>
                <option value="2">Gold 1★</option>
                <option value="3">Gold 2★</option>
                <option value="4">Gold 3★</option>
                <option value="5">Gold 4★</option>
              </select>
            </div>
            <div class="form-group">
              <label for="grTo">Target Stage</label>
              <select id="grTo" class="select">
                <option value="1">Gold Lv 40</option>
                <option value="2">Gold 1★ (5 BP)</option>
                <option value="3">Gold 2★ (15 BP)</option>
                <option value="4">Gold 3★ (30 BP)</option>
                <option value="5">Gold 4★ (50 BP)</option>
                <option value="6" selected>Mythic Red (5★)</option>
              </select>
            </div>
            <div class="form-group">
              <label for="grQty">Pieces (1–20)</label>
              <input id="grQty" type="number" min="1" max="20" value="1" class="input mono" />
            </div>
          </div>
          <div id="grOut" class="card-indigo mt-12"></div>
        </div>
      `;
      // Cumulative costs per stage [Lv0, Lv40, 1*, 2*, 3*, 4*, Mythic]
      const ORE = [0, 91600, 136600, 196600, 271600, 361600, 481600];
      const GOLD = [0, 38.5, 62.5, 94.5, 134.5, 184.5, 256.5]; // Millions
      const UR_BP = [0, 0, 5, 15, 30, 50, 50];
      const MYTH_BP = [0, 0, 0, 0, 0, 0, 10];
      const upd = () => {
        const f = Number(body.querySelector('#grFrom').value);
        const t = Math.max(f + 1, Number(body.querySelector('#grTo').value));
        const q = Math.max(1, Math.min(20, Number(body.querySelector('#grQty').value) || 1));
        const ore = (ORE[t] - ORE[f]) * q;
        const gold = ((GOLD[t] - GOLD[f]) * q).toFixed(1);
        const urBp = (UR_BP[t] - UR_BP[f]) * q;
        const mBp = (MYTH_BP[t] - MYTH_BP[f]) * q;
        body.querySelector('#grOut').innerHTML = `
          <div class="tele-label">MATERIALS REQUIRED (${q} PIECE${q > 1 ? 'S' : ''})</div>
          <div class="telemetry-grid">
            <div class="tele-box"><div class="tele-label">Upgrade Ore</div><div class="tele-val" style="color:#fdba74;">${ore.toLocaleString()}</div></div>
            <div class="tele-box"><div class="tele-label">Gold Coins</div><div class="tele-val">${gold}M</div></div>
            <div class="tele-box"><div class="tele-label">UR / Mythic BP</div><div class="tele-val" style="color:#4ade80;">${urBp} UR / ${mBp} Red</div></div>
          </div>
          <div class="text-xs text-muted mt-8">Buy UR Blueprints 100% in Honor Store, and Mythic Blueprints in Glittering Market &amp; Ammo Bonanza!</div>
        `;
      };
      ['#grFrom', '#grTo', '#grQty'].forEach((id) => body.querySelector(id).addEventListener('input', upd));
      upd();
    } else if (tab === 'drone') {
      body.innerHTML = `
        <div class="card">
          <span class="eyebrow">TACTICAL DRONE BREAKTHROUGHS</span>
          <h2 style="margin:4px 0 12px;font-size:1.15rem;">Drone Parts &amp; Battle Data Calculator</h2>
          <div class="grid-2">
            <div class="form-group">
              <label for="drFrom">Current Drone Lv (1–220)</label>
              <input id="drFrom" type="number" min="1" max="220" value="90" class="input mono" />
            </div>
            <div class="form-group">
              <label for="drTo">Target Drone Lv (5–225)</label>
              <input id="drTo" type="number" min="5" max="225" value="150" class="input mono" />
            </div>
          </div>
          <div id="drOut" class="card-indigo mt-12"></div>
        </div>
      `;
      const upd = () => {
        const f = Math.max(1, Math.min(220, Number(body.querySelector('#drFrom').value) || 50));
        const t = Math.max(f + 1, Math.min(225, Number(body.querySelector('#drTo').value) || 125));
        const parts = Math.max(0, dronePartsToLevel(t) - dronePartsToLevel(f));
        const dataK = Math.round((t - f) * (f + t) * 1.45);
        body.querySelector('#drOut').innerHTML = `
          <div class="row-between">
            <div>
              <div class="tele-label">ESTIMATED DRONE PARTS (LV ${f} → LV ${t})</div>
              <div class="kpi-num mono" style="color:#fdba74;">${parts.toLocaleString()} Parts</div>
            </div>
            <span class="badge badge-ur">MON VS DAY</span>
          </div>
          <div class="text-xs text-muted mt-8">Est. Battle Data: ~<strong>${(dataK / 1000).toFixed(1)}M</strong> • Buy out Drone Parts weekly in Campaign, Alliance &amp; VIP stores!</div>
        `;
      };
      ['#drFrom', '#drTo'].forEach((id) => body.querySelector(id).addEventListener('input', upd));
      upd();
    } else if (tab === 'ew') {
      body.innerHTML = `
        <div class="card">
          <span class="eyebrow">EXACT VERIFIED SHARD TABLE (LV 0 → 30)</span>
          <h2 style="margin:4px 0 12px;font-size:1.15rem;">Exclusive Weapon Shards Calculator</h2>
          <div class="grid-2">
            <div class="form-group">
              <label for="ewFrom">Current Level (0 = Locked)</label>
              <input id="ewFrom" type="number" min="0" max="29" value="0" class="input mono" />
            </div>
            <div class="form-group">
              <label for="ewTo">Target Level (1–30)</label>
              <input id="ewTo" type="number" min="1" max="30" value="20" class="input mono" />
            </div>
          </div>
          <div class="filter-bar mt-12">
            <button class="chip" data-ew-preset="0,10">0 → Lv 10</button>
            <button class="chip" data-ew-preset="0,20">0 → Lv 20 (Sweet Spot)</button>
            <button class="chip" data-ew-preset="20,30">20 → Lv 30</button>
            <button class="chip" data-ew-preset="0,30">0 → Lv 30 (Full)</button>
          </div>
          <div id="ewResult" class="card-indigo mt-12"></div>
        </div>
      `;
      const updateEw = () => {
        const from = Math.max(0, Math.min(29, Number(body.querySelector('#ewFrom').value) || 0));
        const to = Math.max(from + 1, Math.min(30, Number(body.querySelector('#ewTo').value) || 20));
        const needed = ewShardsToLevel(to) - ewShardsToLevel(from);
        body.querySelector('#ewResult').innerHTML = `
          <div class="row-between">
            <div>
              <div class="tele-label">EW SHARDS (LV ${from} → LV ${to})</div>
              <div class="kpi-num mono" style="color:#fdba74;">${needed.toLocaleString()} Shards</div>
            </div>
            <span class="badge badge-ur">${to >= 20 ? '+7.5% CLASS BUFF' : 'MILESTONE'}</span>
          </div>
          <div class="text-xs text-muted mt-8">${from === 0 ? 'Includes 50 Named Shards to unlock + ' : ''}Use Black Market Cash exclusively for EW Choice Chests!</div>
        `;
      };
      ['#ewFrom', '#ewTo'].forEach((id) => body.querySelector(id).addEventListener('input', updateEw));
      body.querySelectorAll('[data-ew-preset]').forEach((b) => b.addEventListener('click', () => {
        const [f, t] = b.dataset.ewPreset.split(',');
        body.querySelector('#ewFrom').value = f; body.querySelector('#ewTo').value = t; updateEw();
      }));
      updateEw();
    } else if (tab === 'exp') {
      body.innerHTML = `
        <div class="card">
          <span class="eyebrow">SQUAD LEVELING PLANNER</span>
          <h2 style="margin:4px 0 12px;font-size:1.15rem;">Hero EXP Calculator (Lv 1 → 175)</h2>
          <div class="grid-3" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
            <div class="form-group"><label for="expFrom">From Lv</label><input id="expFrom" type="number" min="1" max="174" value="125" class="input mono" /></div>
            <div class="form-group"><label for="expTo">To Lv</label><input id="expTo" type="number" min="2" max="175" value="150" class="input mono" /></div>
            <div class="form-group"><label for="expCount">Heroes</label><input id="expCount" type="number" min="1" max="5" value="5" class="input mono" /></div>
          </div>
          <div id="expResult" class="card-indigo mt-12"></div>
        </div>
      `;
      const updateExp = () => {
        const f = Math.max(1, Math.min(174, Number(body.querySelector('#expFrom').value) || 100));
        const t = Math.max(f + 1, Math.min(175, Number(body.querySelector('#expTo').value) || 150));
        const c = Math.max(1, Math.min(5, Number(body.querySelector('#expCount').value) || 1));
        const oneHero = totalExpM(f, t);
        body.querySelector('#expResult').innerHTML = `
          <div class="row-between">
            <div><div class="tele-label">HERO EXP (${c} HEROES)</div><div class="kpi-num mono" style="color:#fdba74;">${formatExp(oneHero * c)}</div></div>
            <span class="badge badge-ur mono">HQ ${Math.min(35, Math.ceil(t / 5))} REQ</span>
          </div>
          <div class="text-xs text-muted mt-8">Per hero: <strong>${formatExp(oneHero)}</strong> EXP • Spend on Thursday VS + Hero Advancement Arms Race!</div>
        `;
      };
      ['#expFrom', '#expTo', '#expCount'].forEach((id) => body.querySelector(id).addEventListener('input', updateExp));
      updateExp();
    } else if (tab === 'gorilla') {
      body.innerHTML = `
        <div class="card">
          <span class="eyebrow">ROOKIE PARTNER I DEPLOYMENT</span>
          <h2 style="margin:4px 0 12px;font-size:1.15rem;">Overlord Gorilla Calculator</h2>
          <div class="grid-3" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
            <div class="form-group"><label for="gAtk">Joint Attack</label><input id="gAtk" type="number" min="0" max="100" value="40" class="input mono" /></div>
            <div class="form-group"><label for="gDef">Defense Supp.</label><input id="gDef" type="number" min="0" max="100" value="40" class="input mono" /></div>
            <div class="form-group"><label for="gSurv">Survival</label><input id="gSurv" type="number" min="0" max="100" value="40" class="input mono" /></div>
          </div>
          <div id="gCalcOut" class="card-indigo mt-12"></div>
        </div>
      `;
      const updateG = () => {
        const pctDone = ((Number(body.querySelector('#gAtk').value) || 0) + (Number(body.querySelector('#gDef').value) || 0) + (Number(body.querySelector('#gSurv').value) || 0)) / 300;
        const rem = Math.max(0, 1 - pctDone);
        body.querySelector('#gCalcOut').innerHTML = `
          <div class="row-between">
            <div><div class="tele-label">ROOKIE PARTNER I PROGRESS</div><div class="kpi-num mono" style="color:#4ade80;">${Math.min(100, Math.round(pctDone * 100))}%</div></div>
            <span class="badge badge-ur">FRIDAY VS SCORE!</span>
          </div>
          <div class="telemetry-grid">
            <div class="tele-box"><div class="tele-label">Guidebooks</div><div class="tele-val">${Math.round(300000 * rem).toLocaleString()}</div></div>
            <div class="tele-box"><div class="tele-label">Certificates</div><div class="tele-val">${Math.round(1800 * rem).toLocaleString()}</div></div>
            <div class="tele-box"><div class="tele-label">Bond Badges</div><div class="tele-val" style="color:#fdba74;">${Math.ceil(24 * rem)}</div></div>
          </div>
        `;
      };
      ['#gAtk', '#gDef', '#gSurv'].forEach((id) => body.querySelector(id).addEventListener('input', updateG));
      updateG();
    } else {
      body.innerHTML = `
        <div class="card">
          <span class="eyebrow">SPECIAL FORCES ENDGAME GATE</span>
          <h2 style="margin:4px 0 12px;font-size:1.15rem;">Unit X (T10) Research Calculator</h2>
          <div class="grid-2" style="gap:10px;">
            ${['Morale', 'Adv. Protection', 'Adv. Health', 'Adv. Damage'].map((n, i) => `
              <div class="form-group">
                <label class="row-between"><span>${n} (0–10)</span><strong id="t10L${i + 1}" class="mono text-accent">5/10</strong></label>
                <input id="t10N${i + 1}" type="range" min="0" max="10" value="5" />
              </div>
            `).join('')}
          </div>
          <div id="t10Out" class="card-indigo mt-12"></div>
        </div>
      `;
      const updateT10 = () => {
        const vals = [1, 2, 3, 4].map((i) => {
          const v = Number(body.querySelector(`#t10N${i}`).value);
          body.querySelector(`#t10L${i}`).textContent = `${v}/10`;
          return v;
        });
        const rem = vals.reduce((s, v) => s + (10 - v), 0);
        body.querySelector('#t10Out').innerHTML = `
          <div class="row-between">
            <div><div class="tele-label">UNIT X READINESS</div><div class="kpi-num mono" style="color:#4ade80;">${Math.round(((40 - rem) / 40) * 100)}%</div></div>
            <span class="badge badge-ur mono">${rem} LEVELS LEFT</span>
          </div>
          <div class="telemetry-grid">
            <div class="tele-box"><div class="tele-label">Est. Gold</div><div class="tele-val" style="color:#fdba74;">~${(rem * 0.24 + 0.54).toFixed(2)}G</div></div>
            <div class="tele-box"><div class="tele-label">Valor Badges</div><div class="tele-val">~${Math.round(rem * 920 + 4800).toLocaleString()}</div></div>
            <div class="tele-box"><div class="tele-label">Best VS Day</div><div class="tele-val">Wednesday</div></div>
          </div>
        `;
      };
      [1, 2, 3, 4].forEach((i) => body.querySelector(`#t10N${i}`).addEventListener('input', updateT10));
      updateT10();
    }
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">CPT-HEDGE STYLE CALCULATOR SUITE</span>
      <h1>All 7 Last War Calculators</h1>
      <p>Exact mobile calculators for UR Hero Shards, Gear Ore &amp; Blueprints, Drone Parts, EW Shards, Hero EXP, Overlord Gorilla &amp; T10 Unit X.</p>
    </div>

    <div class="filter-bar" id="calcTabs" style="margin-bottom:14px;">
      <button class="chip active" data-ctab="shards">Hero Shards</button>
      <button class="chip" data-ctab="gear">Gear &amp; Mythic</button>
      <button class="chip" data-ctab="drone">Drone Parts</button>
      <button class="chip" data-ctab="ew">EW Shards</button>
      <button class="chip" data-ctab="exp">Hero EXP</button>
      <button class="chip" data-ctab="gorilla">Gorilla</button>
      <button class="chip" data-ctab="t10">Unit X (T10)</button>
    </div>

    <div id="calcBody"></div>
  `;

  container.querySelectorAll('#calcTabs .chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('#calcTabs .chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      tab = btn.dataset.ctab;
      renderTab();
    });
  });

  renderTab();
};
