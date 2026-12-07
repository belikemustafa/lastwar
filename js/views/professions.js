window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.professions = function (container) {
  const ico = window.LW.icons;
  let activeTree = 'engineer';

  const TREES = {
    engineer: {
      title: 'Engineer Skill Tree (Growth, Tech & Season Start)',
      img: 'assets/img/guides/prof-engineer.jpg',
      file: 's1821-engineer-skill-tree.jpg',
      when: 'Use from Day 1 of EVERY season through Week 5+, and for 90% of F2P / low-spender gameplay!',
      keyNodes: [
        { tag: 'MAX (5/5)', name: 'Research & Construction Cost Reduction / Speed', why: 'Saves BILLIONS of Gold/Iron/Food on HQ 30–35 & T10/T11 research.' },
        { tag: 'MAX (5/5)', name: 'Build Now / Research Now (Free Instant Finish)', why: 'Instantly shaves hours off every single build & research timer daily.' },
        { tag: 'MAX (5/5)', name: 'Cooperative Construction & Cooperative Research', why: 'Huge speed boost for both you AND your Server #1821 alliance mates.' },
        { tag: 'MAX (3/3)', name: 'Seasonal EXP & Monster/Resource Multipliers', why: 'Rushes your Profession Level to 100 weeks faster so you unlock all top-row skills!' },
        { tag: 'MAX (5/5)', name: 'Double Chests / Drone & Hero Growth Bonuses', why: 'Compounds daily progression value on every VS & Arms Race day.' },
        { tag: 'SKIP (0)', name: 'Red-marked PvP / Niche Utility Nodes', why: 'Zero growth ROI — leave at 0 points as marked in red on the chart.' }
      ]
    },
    warleader: {
      title: 'War Leader Skill Tree (Capitol, Spice, Copper & SvS Wars)',
      img: 'assets/img/guides/prof-warleader.jpg',
      file: 's1821-warleader-skill-tree.jpg',
      when: 'Switch to War Leader ONLY for major late-season faction wars, Capitol Clash, Meteorite/SvS, or if you are a main Rally Whale.',
      keyNodes: [
        { tag: 'MAX (5/5)', name: 'Attack / Defense / HP Combat Boosts & Morale', why: 'Massive direct PvP damage & mitigation boost in every fight.' },
        { tag: 'MAX (5/5)', name: 'March Size & Rally Capacity Upgrades', why: 'More troops in your Squad 1 = dramatically higher real fight power.' },
        { tag: 'MAX (5/5)', name: 'Troop Survival / Reduced Casualties & Instant Heal', why: 'Keeps your Drill Ground full during intense Saturday Kill Days & Capitol Wars.' },
        { tag: 'MAX (1/1)', name: 'War Fever / Battle Banner Active Skills', why: 'Pop active combat buffs right before rallying a Stronghold, Silo, or Temple!' },
        { tag: 'SKIP (0)', name: 'Red-marked Low-Value Skirmish Nodes', why: 'Leave at 0 points (red circles) so you can max every Lv 75–100 combat keystone.' }
      ]
    }
  };

  function renderTree() {
    const t = TREES[activeTree];
    const body = container.querySelector('#profBody');
    body.innerHTML = `
      <div class="card">
        <div class="row-between" style="margin-bottom:8px;">
          <div>
            <span class="badge badge-ur">${activeTree === 'engineer' ? 'RECOMMENDED DEFAULT' : 'WAR / WHALE BUILD'}</span>
            <h2 style="margin:5px 0 2px;font-size:1.15rem;">${t.title}</h2>
          </div>
        </div>
        <p class="text-xs text-muted mt-0">${t.when}</p>

        <!-- Color Legend -->
        <div class="row-wrap mt-8" style="margin-bottom:10px;">
          <span class="badge badge-success">● GREEN = MAX SKILL</span>
          <span class="badge badge-warn">● ORANGE = 1+ POINTS</span>
          <span class="badge badge-danger">● RED (0) = SKIP</span>
        </div>

        <!-- Exact Full Visual Skill Tree Chart -->
        <div style="border-radius:16px;overflow:hidden;border:2px solid var(--line-strong);background:#121624;">
          <img src="${t.img}" alt="${t.title}" style="width:100%;height:auto;display:block;" />
        </div>

        <div class="dl-bar">
          <span class="text-xs text-muted">Full Lv 1–100 exact skill point allocation chart</span>
          <a class="btn btn-primary btn-sm" href="${t.img}" download="${t.file}" style="text-decoration:none;">${ico.download} Download Skill Tree JPEG</a>
        </div>
      </div>

      <h2 class="section-title"><span class="st-text">Key Skill Breakdown</span></h2>
      <div class="stack">
        ${t.keyNodes.map((n) => `
          <div class="card-flat" style="border-left:4px solid ${n.tag.startsWith('SKIP') ? 'var(--danger)' : 'var(--success)'};">
            <div class="row-between">
              <strong class="text-sm">${n.name}</strong>
              <span class="badge ${n.tag.startsWith('SKIP') ? 'badge-danger' : 'badge-success'} mono">${n.tag}</span>
            </div>
            <div class="text-xs text-muted mt-8">${n.why}</div>
          </div>
        `).join('')}
      </div>
    `;
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">PROFESSION HALL • LV 1–100 BUILDS</span>
      <h1>Engineer &amp; War Leader Trees</h1>
      <p>Exact visual skill point charts showing which skills to MAX (Green), partially invest (Orange), and SKIP (Red 0).</p>
    </div>

    <div class="seg-tabs" id="profTabs" style="margin-bottom:14px;">
      <button class="seg-tab active" data-ptab="engineer">Engineer Tree (Growth)</button>
      <button class="seg-tab" data-ptab="warleader">War Leader Tree (PvP)</button>
    </div>

    <div id="profBody"></div>
  `;

  container.querySelectorAll('#profTabs .seg-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('#profTabs .seg-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeTree = btn.dataset.ptab;
      renderTree();
    });
  });

  renderTree();
};
