window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.survivors = function (container) {
  const ico = window.LW.icons;

  const BUILDINGS = [
    { b: 'Alliance Support Hub', role: 'Lawyers (Amanda, Emily, Michael, Javier)', rule: 'PRIORITIZE HELP TIME PER HELP over +1 Help Count! Always keep Alliance Center at your HQ level.' },
    { b: 'Tech Center (1 & 2)', role: 'UR Scientists', rule: 'Slotting your highest-star Scientists permanently stacks Research Speed % before you click big T10/T11 techs!' },
    { b: 'Headquarters / Builders', role: 'UR Construction Engineers', rule: 'Boosts base construction speed & stacks with Capitol Secretary of Development.' },
    { b: 'Barracks (1–4)', role: 'UR Drill Officers', rule: 'Raises troop training capacity & speed — huge on Friday VS Total Mobilization.' },
    { b: 'Hospitals', role: 'UR Nurses', rule: 'Expands hospital capacity (saves troops from dying!) and speeds up Saturday Kill Day batch healing.' },
    { b: 'Tank / Air / Missile Centers', role: 'Combat / Vehicle Specialists', rule: 'Adds direct squad power & stats to your main troop type.' },
    { b: 'Oil Wells / Gold / Iron / Food', role: 'UR Production Survivors', rule: 'Prioritize Gold & Oil Wells first (the biggest late-game bottlenecks!).' }
  ];

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">BASE OPTIMIZATION • SERVER #1821</span>
      <h1>Complete Survivor Guide</h1>
      <p>How to double your Alliance Help time savings, top UR Survivors to target, and exact building assignments.</p>
    </div>

    <!-- Visual Alliance Support Hub Proof (Image 4) -->
    <div class="card">
      <span class="badge badge-ur">CRITICAL MATH — ALMOST 2× FASTER!</span>
      <h2 style="margin:6px 0 4px;font-size:1.15rem;">Alliance Support Hub: Help Time Beats Help Count</h2>
      <p class="text-xs text-muted mt-0">Notice how swapping 1 Lawyer (<strong>Amanda</strong> over <strong>Karen</strong>) trades just 1 help (+27 vs +28) to DOUBLE Help Time from 3m20s → 6m40s — saving <strong>180 min (3 hours)</strong> instead of 93m20s on EVERY single upgrade!</p>
      <img src="assets/img/guides/survivor-alliance-hub.jpg" alt="Alliance Support Hub Survivor Team Comparison" style="width:100%;border-radius:14px;margin-top:8px;" />
      <div class="dl-bar">
        <span class="text-xs text-muted">Formula: Total Saved = Help Count × Help Time</span>
        <a class="btn btn-primary btn-sm" href="assets/img/guides/survivor-alliance-hub.jpg" download="s1821-survivor-alliance-hub.jpg" style="text-decoration:none;">${ico.download} Download JPEG</a>
      </div>
    </div>

    <!-- Interactive Alliance Help Comparison Calculator -->
    <div class="card mt-12">
      <span class="eyebrow">LIVE COMPARISON TOOL</span>
      <h3 style="margin:4px 0 10px;font-size:1.05rem;">Compare Your Two Lawyer Lineups</h3>
      <div class="grid-2">
        <div class="card-subtle">
          <strong class="text-xs text-accent">TEAM A</strong>
          <div class="form-group mt-8"><label>Help Count</label><input id="svH1" type="number" value="28" class="input mono" /></div>
          <div class="form-group mt-8"><label>Help Time (Seconds)</label><input id="svS1" type="number" value="200" class="input mono" /></div>
          <div class="text-xs text-muted mt-8">Total Saved: <strong id="svRes1" class="mono"></strong></div>
        </div>
        <div class="card-subtle">
          <strong class="text-xs text-success">TEAM B</strong>
          <div class="form-group mt-8"><label>Help Count</label><input id="svH2" type="number" value="27" class="input mono" /></div>
          <div class="form-group mt-8"><label>Help Time (Seconds)</label><input id="svS2" type="number" value="400" class="input mono" /></div>
          <div class="text-xs text-muted mt-8">Total Saved: <strong id="svRes2" class="mono"></strong></div>
        </div>
      </div>
      <div id="svWinner" class="card-indigo mt-12" style="text-align:center;"></div>
    </div>

    <!-- Best Special UR Survivors -->
    <h2 class="section-title"><span class="st-text">Top Special UR Survivors</span></h2>
    <div class="grid-2 grid-stack-xs">
      <div class="card-flat" style="border-top:3px solid var(--accent);">
        <span class="badge badge-ur">#1 BEST VALUE</span>
        <h3 style="margin:6px 0 4px;font-size:1rem;">Taylor (Adventurer)</h3>
        <p class="text-xs text-muted mt-0 mb-0">Grants up to <strong>25–30 Deluxe Radar Chests EVERY DAY</strong> forever (massive Stamina, UR Shards, Gear Ore, Speedups &amp; Decorations). Best long-term value purchase in the entire game!</p>
      </div>
      <div class="card-flat" style="border-top:3px solid var(--info);">
        <span class="badge badge-aircraft">COMBAT BUFF</span>
        <h3 style="margin:6px 0 4px;font-size:1rem;">Shirley (Commander)</h3>
        <p class="text-xs text-muted mt-0 mb-0">Increases <strong>Squad March Size</strong> and combat stats directly — great mid-to-late-game combat edge for competitive PvP players.</p>
      </div>
    </div>

    <!-- Building Assignment Table -->
    <h2 class="section-title"><span class="st-text">Building-by-Building Placement Priority</span></h2>
    <div class="card">
      <div class="stack" style="gap:8px;">
        ${BUILDINGS.map((x, i) => `
          <div class="card-subtle">
            <div class="row-between">
              <strong class="text-sm">${i + 1}. ${x.b}</strong>
              <span class="badge badge-muted">${x.role.split('(')[0].trim()}</span>
            </div>
            <div class="text-xs text-accent mt-8">${x.role}</div>
            <div class="text-xs text-muted mt-8">${x.rule}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  function calcHelp() {
    const t1 = (Number(container.querySelector('#svH1').value) || 0) * (Number(container.querySelector('#svS1').value) || 0);
    const t2 = (Number(container.querySelector('#svH2').value) || 0) * (Number(container.querySelector('#svS2').value) || 0);
    const fmt = (sec) => `${Math.floor(sec / 60)}m ${sec % 60}s (${(sec / 3600).toFixed(2)}h)`;
    container.querySelector('#svRes1').textContent = fmt(t1);
    container.querySelector('#svRes2').textContent = fmt(t2);
    const diff = Math.abs(t2 - t1);
    const win = t2 > t1 ? 'TEAM B WINS' : t1 > t2 ? 'TEAM A WINS' : 'EXACT TIE';
    container.querySelector('#svWinner').innerHTML = `
      <strong style="color:#4ade80;font-size:1rem;">${win}</strong>
      <div class="text-xs text-muted mt-8">Saves <strong>${fmt(diff)}</strong> MORE on EVERY single build &amp; research upgrade!</div>
    `;
  }
  ['#svH1', '#svS1', '#svH2', '#svS2'].forEach((id) => container.querySelector(id).addEventListener('input', calcHelp));
  calcHelp();
};
