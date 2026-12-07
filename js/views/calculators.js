window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.calculators = function (container) {
  let tab = 'ew';

  // Exact Exclusive Weapon shard cost from Lv 0 (Locked) -> Lv 30
  function ewShardsToLevel(lv) {
    let total = 0;
    if (lv >= 1) total += 50; // 50 named shards unlock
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

  // Approximate Last War Hero EXP curve per level (in Millions)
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

  function formatExp(m) {
    if (m >= 1000) return `${(m / 1000).toFixed(2)}G`;
    return `${m.toFixed(1)}M`;
  }

  function renderTab() {
    const body = container.querySelector('#calcBody');

    if (tab === 'ew') {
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
            <button class="chip" data-ew-preset="10,20">10 → Lv 20</button>
            <button class="chip" data-ew-preset="20,30">20 → Lv 30</button>
            <button class="chip" data-ew-preset="0,30">0 → Lv 30 (Full)</button>
          </div>

          <div id="ewResult" class="card-indigo mt-12"></div>

          <div class="table-wrap mt-12">
            <table class="data-table">
              <thead><tr><th>Bracket</th><th>Per Level</th><th>Block Total</th><th>Cumulative</th></tr></thead>
              <tbody>
                <tr><td>Locked → Lv 1</td><td class="mono">50 Named</td><td class="mono">50</td><td class="mono"><strong>50</strong></td></tr>
                <tr><td>Lv 1 → 5</td><td class="mono">20</td><td class="mono">80</td><td class="mono"><strong>130</strong></td></tr>
                <tr><td>Lv 5 → 10</td><td class="mono">40</td><td class="mono">200</td><td class="mono"><strong>330</strong></td></tr>
                <tr><td>Lv 10 → 15</td><td class="mono">60</td><td class="mono">300</td><td class="mono"><strong>630</strong></td></tr>
                <tr><td>Lv 15 → 20</td><td class="mono">100</td><td class="mono">500</td><td class="mono text-accent"><strong>1,130</strong></td></tr>
                <tr><td>Lv 20 → 25</td><td class="mono">150</td><td class="mono">750</td><td class="mono"><strong>1,880</strong></td></tr>
                <tr><td>Lv 25 → 30</td><td class="mono">200</td><td class="mono">1,000</td><td class="mono"><strong>2,880</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;

      const updateEw = () => {
        const from = Math.max(0, Math.min(29, Number(body.querySelector('#ewFrom').value) || 0));
        const to = Math.max(from + 1, Math.min(30, Number(body.querySelector('#ewTo').value) || 20));
        const needed = ewShardsToLevel(to) - ewShardsToLevel(from);
        const namedNeed = from === 0 ? 50 : 0;
        const uniNeed = needed - namedNeed;
        body.querySelector('#ewResult').innerHTML = `
          <div class="row-between">
            <div>
              <div class="tele-label">SHARDS REQUIRED (LV ${from} → LV ${to})</div>
              <div class="kpi-num mono" style="color:#fdba74;">${needed.toLocaleString()} Shards</div>
            </div>
            <span class="badge badge-ur">${to >= 20 ? '+7.5% CLASS BUFF' : to >= 10 ? 'TACTICS+' : 'UNLOCK'}</span>
          </div>
          <div class="text-xs text-muted mt-8">
            ${namedNeed ? 'Includes <strong>50 Named Shards</strong> to unlock Lv 1 + ' : ''}<strong>${uniNeed.toLocaleString()}</strong> Named or Universal EW Shards. Spend on Thursday VS!
          </div>
        `;
      };

      body.querySelector('#ewFrom').addEventListener('input', updateEw);
      body.querySelector('#ewTo').addEventListener('input', updateEw);
      body.querySelectorAll('[data-ew-preset]').forEach((b) => {
        b.addEventListener('click', () => {
          const [f, t] = b.dataset.ewPreset.split(',');
          body.querySelector('#ewFrom').value = f;
          body.querySelector('#ewTo').value = t;
          updateEw();
        });
      });
      updateEw();
    } else if (tab === 'exp') {
      body.innerHTML = `
        <div class="card">
          <span class="eyebrow">SQUAD LEVELING PLANNER</span>
          <h2 style="margin:4px 0 12px;font-size:1.15rem;">Hero EXP Calculator</h2>
          <div class="grid-3" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
            <div class="form-group">
              <label for="expFrom">From Lv</label>
              <input id="expFrom" type="number" min="1" max="174" value="120" class="input mono" />
            </div>
            <div class="form-group">
              <label for="expTo">To Lv</label>
              <input id="expTo" type="number" min="2" max="175" value="150" class="input mono" />
            </div>
            <div class="form-group">
              <label for="expCount">Heroes (1–5)</label>
              <input id="expCount" type="number" min="1" max="5" value="5" class="input mono" />
            </div>
          </div>

          <div class="filter-bar mt-12">
            <button class="chip" data-exp-preset="100,125,5">100 → 125 (5 Heroes)</button>
            <button class="chip" data-exp-preset="125,150,5">125 → 150 (HQ 30)</button>
            <button class="chip" data-exp-preset="150,175,5">150 → 175 (HQ 35)</button>
          </div>

          <div id="expResult" class="card-indigo mt-12"></div>
        </div>
      `;

      const updateExp = () => {
        const f = Math.max(1, Math.min(174, Number(body.querySelector('#expFrom').value) || 100));
        const t = Math.max(f + 1, Math.min(175, Number(body.querySelector('#expTo').value) || 150));
        const c = Math.max(1, Math.min(5, Number(body.querySelector('#expCount').value) || 1));
        const oneHero = totalExpM(f, t);
        const total = oneHero * c;
        const reqHq = Math.min(35, Math.ceil(t / 5));

        body.querySelector('#expResult').innerHTML = `
          <div class="row-between">
            <div>
              <div class="tele-label">ESTIMATED HERO EXP (${c} HERO${c > 1 ? 'ES' : ''})</div>
              <div class="kpi-num mono" style="color:#fdba74;">${formatExp(total)}</div>
            </div>
            <span class="badge badge-ur mono">REQUIRES HQ ${reqHq}</span>
          </div>
          <div class="text-xs text-muted mt-8">
            Per hero: <strong>${formatExp(oneHero)}</strong> EXP • Save EXP Chests and dump during <strong>Thursday VS + Hero Advancement Arms Race</strong>!
          </div>
        `;
      };

      ['#expFrom', '#expTo', '#expCount'].forEach((id) => body.querySelector(id).addEventListener('input', updateExp));
      body.querySelectorAll('[data-exp-preset]').forEach((b) => {
        b.addEventListener('click', () => {
          const [f, t, c] = b.dataset.expPreset.split(',');
          body.querySelector('#expFrom').value = f;
          body.querySelector('#expTo').value = t;
          body.querySelector('#expCount').value = c;
          updateExp();
        });
      });
      updateExp();
    } else if (tab === 'gorilla') {
      body.innerHTML = `
        <div class="card">
          <span class="eyebrow">ROOKIE PARTNER I DEPLOYMENT</span>
          <h2 style="margin:4px 0 12px;font-size:1.15rem;">Overlord Gorilla Calculator</h2>
          <p class="text-xs text-muted mt-0">Enter your current levels across the 3 specialized training lines (target: all 3 at Lv 100).</p>
          <div class="grid-3" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
            <div class="form-group">
              <label for="gAtk">Joint Attack</label>
              <input id="gAtk" type="number" min="0" max="100" value="40" class="input mono" />
            </div>
            <div class="form-group">
              <label for="gDef">Defense Supp.</label>
              <input id="gDef" type="number" min="0" max="100" value="40" class="input mono" />
            </div>
            <div class="form-group">
              <label for="gSurv">Survival</label>
              <input id="gSurv" type="number" min="0" max="100" value="40" class="input mono" />
            </div>
          </div>
          <div id="gCalcOut" class="card-indigo mt-12"></div>
        </div>
      `;

      const updateG = () => {
        const a = Math.max(0, Math.min(100, Number(body.querySelector('#gAtk').value) || 0));
        const d = Math.max(0, Math.min(100, Number(body.querySelector('#gDef').value) || 0));
        const s = Math.max(0, Math.min(100, Number(body.querySelector('#gSurv').value) || 0));
        const pctDone = (a + d + s) / 300;
        const remFrac = 1 - pctDone;
        const remBooks = Math.round(300000 * remFrac);
        const remCerts = Math.round(1800 * remFrac);
        const remBadges = Math.max(0, Math.ceil(24 * remFrac));

        body.querySelector('#gCalcOut').innerHTML = `
          <div class="row-between">
            <div>
              <div class="tele-label">ROOKIE PARTNER I PROGRESS</div>
              <div class="kpi-num mono" style="color:#4ade80;">${Math.round(pctDone * 100)}% Ready</div>
            </div>
            <span class="badge badge-ur">${pctDone >= 1 ? 'DEPLOYABLE!' : 'IN TRAINING'}</span>
          </div>
          <div class="telemetry-grid">
            <div class="tele-box"><div class="tele-label">Guidebooks Left</div><div class="tele-val">${remBooks.toLocaleString()}</div></div>
            <div class="tele-box"><div class="tele-label">Certs Left</div><div class="tele-val">${remCerts.toLocaleString()}</div></div>
            <div class="tele-box"><div class="tele-label">Bond Badges</div><div class="tele-val" style="color:#fdba74;">${remBadges} Left</div></div>
          </div>
        `;
      };

      ['#gAtk', '#gDef', '#gSurv'].forEach((id) => body.querySelector(id).addEventListener('input', updateG));
      updateG();
    } else {
      body.innerHTML = `
        <div class="card">
          <span class="eyebrow">SPECIAL FORCES ENDGAME GATE</span>
          <h2 style="margin:4px 0 12px;font-size:1.15rem;">T10 (Unit X) Progress Calculator</h2>
          <p class="text-xs text-muted mt-0">Slide your current levels on the final 4 Special Forces prerequisite nodes (all must reach Lv 10 to research Unit X).</p>
          <div class="grid-2" style="gap:10px;">
            <div class="form-group">
              <label class="row-between"><span>Morale (Lv 0–10)</span><strong id="t10L1" class="mono text-accent">5</strong></label>
              <input id="t10N1" type="range" min="0" max="10" value="5" />
            </div>
            <div class="form-group">
              <label class="row-between"><span>Adv. Protection (0–10)</span><strong id="t10L2" class="mono text-accent">5</strong></label>
              <input id="t10N2" type="range" min="0" max="10" value="5" />
            </div>
            <div class="form-group">
              <label class="row-between"><span>Adv. Health (0–10)</span><strong id="t10L3" class="mono text-accent">5</strong></label>
              <input id="t10N3" type="range" min="0" max="10" value="5" />
            </div>
            <div class="form-group">
              <label class="row-between"><span>Adv. Damage (0–10)</span><strong id="t10L4" class="mono text-accent">5</strong></label>
              <input id="t10N4" type="range" min="0" max="10" value="5" />
            </div>
          </div>
          <div id="t10Out" class="card-indigo mt-12"></div>
        </div>
      `;

      // Approx gold (G) & Valor Badges per level 1..10 for bottom 4 nodes + Unit X unlock (~1.1G gold + 4.8k valor each node avg)
      const updateT10 = () => {
        const vals = [1, 2, 3, 4].map((i) => {
          const v = Number(body.querySelector(`#t10N${i}`).value);
          body.querySelector(`#t10L${i}`).textContent = `${v}/10`;
          return v;
        });
        const remLevels = vals.reduce((s, v) => s + (10 - v), 0);
        const remGoldG = (remLevels * 0.24 + 0.54).toFixed(2);
        const remValor = Math.round(remLevels * 920 + 4800);
        const pct = Math.round(((40 - remLevels) / 40) * 100);

        body.querySelector('#t10Out').innerHTML = `
          <div class="row-between">
            <div>
              <div class="tele-label">UNIT X (T10) READINESS</div>
              <div class="kpi-num mono" style="color:#4ade80;">${pct}% Complete</div>
            </div>
            <span class="badge badge-ur mono">${remLevels} NODES LEFT</span>
          </div>
          <div class="telemetry-grid">
            <div class="tele-box"><div class="tele-label">Est. Gold Needed</div><div class="tele-val" style="color:#fdba74;">~${remGoldG}G</div></div>
            <div class="tele-box"><div class="tele-label">Est. Valor Badges</div><div class="tele-val">~${remValor.toLocaleString()}</div></div>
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
      <span class="eyebrow">SERVER #1821 PLANNING TOOLS</span>
      <h1>Calculators Hub</h1>
      <p>Fast, accurate mobile calculators for Exclusive Weapon Shards, Hero EXP, Overlord Gorilla Training, and T10 Unit X.</p>
    </div>

    <div class="seg-tabs" id="calcTabs" style="margin-bottom:14px;">
      <button class="seg-tab active" data-ctab="ew">EW Shards</button>
      <button class="seg-tab" data-ctab="exp">Hero EXP</button>
      <button class="seg-tab" data-ctab="gorilla">Gorilla</button>
      <button class="seg-tab" data-ctab="t10">Unit X (T10)</button>
    </div>

    <div id="calcBody"></div>
  `;

  container.querySelectorAll('#calcTabs .seg-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('#calcTabs .seg-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      tab = btn.dataset.ctab;
      renderTab();
    });
  });

  renderTab();
};
