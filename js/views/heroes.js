window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.heroes = function (container) {
  const state = { query: '', rarity: 'All', type: 'All', role: 'All' };
  const typeIcon = window.LW.typeIcon;

  function tierClass(tier) {
    return tier === 'S+' ? 'tier-Splus' : `tier-${tier}`;
  }

  function openHeroModal(hero) {
    const ewHtml = hero.ew
      ? `
        <div class="card-subtle mt-12" style="border-color:rgba(240,180,41,0.4);">
          <div class="row-between">
            <strong style="font-family:var(--font-display);text-transform:uppercase;">Exclusive Weapon: ${hero.ew.name}</strong>
            <span class="badge badge-ur">Unlocks at 5-Star</span>
          </div>
          <div class="stack mt-8" style="gap:6px;font-size:0.82rem;">
            <div><strong class="text-accent mono">LV 01</strong> — ${hero.ew.lv1}</div>
            <div><strong class="text-accent mono">LV 10</strong> — ${hero.ew.lv10}</div>
            <div><strong class="text-success mono">LV 20</strong> — ${hero.ew.lv20}</div>
            <div><strong class="text-accent mono">LV 30</strong> — ${hero.ew.lv30}</div>
          </div>
        </div>`
      : hero.urPromotion
        ? `<div class="card-subtle mt-12" style="border-color:rgba(176,107,249,0.4);">
            <strong style="font-family:var(--font-display);text-transform:uppercase;color:var(--ssr);">Seasonal UR Promotion Path</strong>
            <p class="text-sm text-muted mt-8 mb-0">${hero.urPromotion}</p>
          </div>`
        : '';

    const html = `
      <div class="sheet-handle"></div>
      <div class="row-between">
        <div class="row-wrap" style="gap:11px;">
          <div class="hero-emblem type-${hero.type}">
            ${typeIcon(hero.type)}
            <span class="emblem-row">${hero.row}</span>
          </div>
          <div>
            <div class="row-wrap" style="gap:6px;">
              <strong style="font-family:var(--font-display);font-size:1.2rem;text-transform:uppercase;">${hero.name}</strong>
              <span class="badge badge-${hero.rarity.toLowerCase()}">${hero.rarity}</span>
              <span class="tier-pill ${tierClass(hero.tier)}">${hero.tier}</span>
            </div>
            <div class="text-xs text-muted">"${hero.title}" • ${hero.type} • ${hero.role} (${hero.row} Row) • ${hero.dmgType} Damage</div>
          </div>
        </div>
        <button class="icon-btn" id="closeModalBtn" aria-label="Close">✕</button>
      </div>

      <!-- Base Combat Stat Bars -->
      <div class="grid-3 mt-12" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
        <div class="card-subtle">
          <div class="row-between text-xs"><span class="text-muted">ATK</span><strong class="mono">${hero.baseStats.atk}</strong></div>
          <div class="bar-track mt-8" style="height:5px;"><div class="bar-fill bar-rose" style="width:${Math.min(100, hero.baseStats.atk - 12)}%;"></div></div>
        </div>
        <div class="card-subtle">
          <div class="row-between text-xs"><span class="text-muted">DEF</span><strong class="mono">${hero.baseStats.def}</strong></div>
          <div class="bar-track mt-8" style="height:5px;"><div class="bar-fill bar-cyan" style="width:${Math.min(100, hero.baseStats.def - 12)}%;"></div></div>
        </div>
        <div class="card-subtle">
          <div class="row-between text-xs"><span class="text-muted">HP</span><strong class="mono">${hero.baseStats.hp}</strong></div>
          <div class="bar-track mt-8" style="height:5px;"><div class="bar-fill bar-green" style="width:${Math.min(100, hero.baseStats.hp - 12)}%;"></div></div>
        </div>
      </div>

      <p class="text-sm mt-12" style="background:var(--bg-inset);padding:10px 12px;border-radius:8px;border-left:3px solid var(--gold);">
        <strong>Tactical Verdict:</strong> ${hero.verdict}
      </p>

      <h4 class="section-title" style="margin-top:14px;"><span class="st-text">Combat Skills</span> <small>4 SLOTS</small></h4>
      <div class="stack" style="gap:7px;">
        ${hero.skills.map((sk) => `
          <div class="card-subtle">
            <div class="row-between">
              <strong style="font-family:var(--font-display);font-size:0.9rem;text-transform:uppercase;">${sk.name}</strong>
              <span class="badge badge-muted">${sk.slot}</span>
            </div>
            <p class="text-xs text-muted mt-8 mb-0">${sk.desc}</p>
          </div>
        `).join('')}
      </div>

      <div class="card-subtle mt-12">
        <div class="eyebrow">Skill Upgrade Order</div>
        <div class="text-xs text-muted mt-8">${hero.skillPriority}</div>
        <div class="eyebrow mt-12">Gear Upgrade Priority</div>
        <div class="row-wrap mt-8">
          ${hero.gearPriority.map((g, i) => `<span class="badge badge-muted">${i + 1}. ${g}</span>`).join('')}
        </div>
      </div>

      ${ewHtml}
    `;
    window.LW.openModal(html);
  }

  function renderList() {
    const listEl = container.querySelector('#heroesList');
    const countEl = container.querySelector('#heroesCount');
    const q = state.query.trim().toLowerCase();

    const filtered = window.LW.data.HEROES.filter((h) => {
      if (state.rarity !== 'All' && h.rarity !== state.rarity) return false;
      if (state.type !== 'All' && h.type !== state.type) return false;
      if (state.role !== 'All' && h.role !== state.role) return false;
      if (q) {
        const hay = `${h.name} ${h.title} ${h.type} ${h.role} ${h.skills.map((s) => s.name + ' ' + s.desc).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    countEl.textContent = `SHOWING ${filtered.length} / ${window.LW.data.HEROES.length} HEROES`;

    if (!filtered.length) {
      listEl.innerHTML = `<div class="card text-muted" style="text-align:center;">No heroes match your current filters.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((h) => `
      <button class="hero-card rarity-${h.rarity}" data-hero-id="${h.id}">
        <div class="hero-emblem type-${h.type}">
          ${typeIcon(h.type)}
          <span class="emblem-row">${h.row}</span>
        </div>
        <div class="hero-card-body">
          <div class="hero-card-top">
            <strong>${h.name}</strong>
            <span class="badge badge-${h.rarity.toLowerCase()}">${h.rarity}</span>
            <span class="badge badge-${h.type.toLowerCase()}">${h.type}</span>
            <span class="tier-pill ${tierClass(h.tier)}">${h.tier}</span>
          </div>
          <div class="hero-sub">${h.role} • ${h.dmgType} • Tactics: <strong>${h.skills[1].name}</strong></div>
          <div class="text-xs text-dim" style="margin-top:3px;">
            ${h.ew ? 'Exclusive Weapon Available (5★)' : h.urPromotion ? 'Seasonal UR Promotion Eligible' : 'Tap to view all 4 skills & gear'}
          </div>
        </div>
      </button>
    `).join('');

    listEl.querySelectorAll('[data-hero-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const hero = window.LW.data.getHeroById(btn.dataset.heroId);
        if (hero) openHeroModal(hero);
      });
    });
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">COMPLETE ROSTER DATABASE</span>
      <h1>All Heroes &amp; Skills</h1>
      <p>15 UR, 12 SSR &amp; 4 SR heroes. Tap any unit to inspect all 4 skills, stats, Exclusive Weapon spikes &amp; gear order.</p>
    </div>

    <div class="stack">
      <div class="search-box">
        <span class="search-ico">${window.LW.icons.search}</span>
        <input type="search" id="heroSearch" placeholder="Search hero, skill, stun, shield..." />
      </div>

      <div class="filter-bar" id="rarityFilter">
        ${['All', 'UR', 'SSR', 'SR'].map((r) => `<button class="chip ${r === 'All' ? 'active' : ''}" data-val="${r}">${r === 'All' ? 'All Rarities' : r}</button>`).join('')}
      </div>

      <div class="filter-bar" id="typeFilter">
        ${['All', 'Tank', 'Aircraft', 'Missile'].map((t) => `<button class="chip ${t === 'All' ? 'active' : ''}" data-val="${t}">${t === 'All' ? 'All Types' : t}</button>`).join('')}
      </div>

      <div class="filter-bar" id="roleFilter">
        ${['All', 'Attack', 'Defense', 'Support'].map((ro) => `<button class="chip ${ro === 'All' ? 'active' : ''}" data-val="${ro}">${ro === 'All' ? 'All Roles' : ro}</button>`).join('')}
      </div>

      <div class="row-between">
        <span class="text-xs text-muted mono" id="heroesCount"></span>
        <span class="text-xs text-accent">Rule: Max Tactics &amp; Passive first</span>
      </div>

      <div class="heroes-grid" id="heroesList"></div>
    </div>
  `;

  container.querySelector('#heroSearch').addEventListener('input', (e) => {
    state.query = e.target.value;
    renderList();
  });

  function wireChips(selector, key) {
    const bar = container.querySelector(selector);
    bar.querySelectorAll('.chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        bar.querySelectorAll('.chip').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        state[key] = btn.dataset.val;
        renderList();
      });
    });
  }

  wireChips('#rarityFilter', 'rarity');
  wireChips('#typeFilter', 'type');
  wireChips('#roleFilter', 'role');
  renderList();
};
