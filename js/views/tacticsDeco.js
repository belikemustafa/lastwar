window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.tacticsDeco = function (container, initialTab) {
  const tc = window.LW.data.TACTICS_CARDS;
  const deco = window.LW.data.DECORATIONS;
  let activeTab = initialTab || window.LW.tempTacticsTab || 'tactics';
  window.LW.tempTacticsTab = null;

  function renderBody() {
    const out = container.querySelector('#tdBody');
    if (activeTab === 'tactics') {
      out.innerHTML = `
        <div class="card-flat" style="border-left:3px solid var(--gold);margin-bottom:12px;">
          <span class="eyebrow">UNLOCKS IN SEASON 4 — PROFESSIONAL HALL</span>
          <p class="text-xs text-muted mt-8 mb-0">Equip a <strong>FULL matching card set</strong> (Core + Battle Cards) to trigger set bonuses. Never mix partial sets during war!</p>
        </div>

        <h2 class="section-title"><span class="st-text">Card Categories &amp; Priority</span></h2>
        <div class="stack">
          ${tc.categories.map((c) => `
            <div class="card-flat">
              <div class="row-between">
                <strong style="font-family:var(--font-display);font-size:0.98rem;text-transform:uppercase;">${c.name}</strong>
                <div class="row-wrap" style="gap:5px;">
                  <span class="badge badge-muted">${c.badge}</span>
                  <span class="tier-pill ${c.tier === 'S+' ? 'tier-Splus' : 'tier-' + c.tier}">${c.tier}</span>
                </div>
              </div>
              <p class="text-xs text-muted mt-8 mb-0">${c.desc}</p>
            </div>
          `).join('')}
        </div>

        <h2 class="section-title"><span class="st-text">Best Meta Card Sets (PvE vs PvP)</span></h2>
        <div class="stack">
          ${tc.metaSets.map((s) => `
            <div class="card">
              <div class="row-between">
                <span class="badge badge-ur">${s.priority}</span>
                <span class="text-xs text-muted mono">${s.phase}</span>
              </div>
              <h3 style="margin:7px 0 4px;font-family:var(--font-display);font-size:1.05rem;text-transform:uppercase;">${s.name}</h3>
              <div class="text-xs"><strong>Best For:</strong> <span class="text-muted">${s.bestFor}</span></div>
              <div class="card-subtle mt-8 text-xs" style="border-left:3px solid var(--gold);">
                <strong>Priority Tip:</strong> ${s.tip}
              </div>
            </div>
          `).join('')}
        </div>

        <h2 class="section-title"><span class="st-text">Upgrade &amp; Sub-Stat Rules</span></h2>
        <div class="card">
          <div class="stack" style="gap:7px;">
            ${tc.rules.map((r, i) => `<div class="card-subtle text-xs"><strong class="text-accent mono">0${i + 1}</strong> — ${r}</div>`).join('')}
          </div>
        </div>
      `;
    } else {
      out.innerHTML = `
        <div class="card" style="margin-bottom:14px;">
          <span class="eyebrow">VISUAL TIER CHART — UNIVERSAL DECOR COMPONENTS</span>
          <h3 style="margin:4px 0 6px;font-size:1.1rem;">UR Decorations Priority Guide (Lv 3 Rule)</h3>
          <p class="text-xs text-muted mt-0">${deco.goldenRule}</p>
          <img src="assets/img/guides/decorations-guide.jpg" alt="Decorations Priority Tier Chart" style="width:100%;border-radius:14px;margin-top:10px;" />
          <div class="dl-bar">
            <span class="text-xs text-muted">Avoid Universal Components on HP/ATK/DEF &amp; Monster Decos!</span>
            <a class="btn btn-primary btn-sm" href="assets/img/guides/decorations-guide.jpg" download="s1821-decorations-guide.jpg" style="text-decoration:none;">Download JPEG</a>
          </div>
        </div>

        <h2 class="section-title"><span class="st-text">Decoration Priority Tier List</span> <small>STRICT ORDER</small></h2>
        <div class="stack">
          ${deco.tiers.map((t) => `
            <article class="card" style="border-left:3px solid ${t.tier === 'S+' ? 'var(--gold)' : t.tier === 'A' ? 'var(--success)' : t.tier === 'B' ? 'var(--info)' : 'var(--danger)'};">
              <div class="row-between">
                <div class="row-wrap" style="gap:7px;">
                  <span class="tier-pill ${t.tier === 'S+' ? 'tier-Splus' : 'tier-' + t.tier}">${t.tier} TIER</span>
                  <strong style="font-family:var(--font-display);font-size:1.02rem;text-transform:uppercase;">${t.stat}</strong>
                </div>
                <span class="badge badge-muted">${t.priority.split('—')[0].trim()}</span>
              </div>
              <p class="text-xs text-muted mt-8 mb-0">${t.why}</p>
              <div class="row-wrap mt-8">
                ${t.examples.map((ex) => `<span class="badge badge-ur">${ex}</span>`).join('')}
              </div>
              <div class="card-subtle mt-8 text-xs">
                <strong class="text-accent">Action:</strong> ${t.action}
              </div>
            </article>
          `).join('')}
        </div>

        <h2 class="section-title"><span class="st-text">Universal Component Spending Order</span></h2>
        <div class="card">
          <div class="stack" style="gap:7px;">
            ${deco.quickSteps.map((st) => `<div class="card-subtle text-xs">${st}</div>`).join('')}
          </div>
        </div>
      `;
    }
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">ACCOUNT MULTIPLIERS • SERVER #1821</span>
      <h1>Tactics Cards &amp; Decorations</h1>
      <p>Exact upgrade priority for Season 4+ Tactics Card decks and UR Base Decorations (Level 3 Damage Reduction → Skill Damage → Crit).</p>
    </div>

    <div class="seg-tabs" id="tdTabs" style="margin-bottom:14px;">
      <button class="seg-tab ${activeTab === 'tactics' ? 'active' : ''}" data-tab="tactics">Tactics Cards (S4+)</button>
      <button class="seg-tab ${activeTab === 'decorations' ? 'active' : ''}" data-tab="decorations">Decorations Priority</button>
    </div>

    <div id="tdBody"></div>
  `;

  container.querySelectorAll('#tdTabs .seg-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('#tdTabs .seg-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeTab = btn.dataset.tab;
      renderBody();
    });
  });

  renderBody();
};
