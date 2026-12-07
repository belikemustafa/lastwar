window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.heroes = function (container) {
  const state = {
    query: '',
    rarity: 'All',
    type: 'All',
    role: 'All'
  };

  function typeIcon(type) {
    return type === 'Tank' ? '🛡️' : type === 'Aircraft' ? '✈️' : '🚀';
  }

  function tierClass(tier) {
    return tier === 'S+' ? 'tier-Splus' : `tier-${tier}`;
  }

  function openHeroModal(hero) {
    const ewHtml = hero.ew
      ? `
        <div class="card-subtle mt-12" style="border-color:rgba(245,158,11,0.35);">
          <div class="row-between">
            <strong>🔱 Exclusive Weapon: ${hero.ew.name}</strong>
            <span class="badge badge-ur">Unlocks at 5★</span>
          </div>
          <div class="stack mt-8" style="gap:6px;font-size:0.83rem;">
            <div><strong class="text-accent">Lv 1:</strong> ${hero.ew.lv1}</div>
            <div><strong class="text-accent">Lv 10:</strong> ${hero.ew.lv10}</div>
            <div><strong class="text-success">Lv 20:</strong> ${hero.ew.lv20}</div>
            <div><strong class="text-accent">Lv 30:</strong> ${hero.ew.lv30}</div>
          </div>
        </div>`
      : hero.urPromotion
        ? `<div class="card-subtle mt-12" style="border-color:rgba(168,85,247,0.4);">
            <strong>⬆️ Seasonal UR Promotion</strong>
            <p class="text-sm text-muted mt-8 mb-0">${hero.urPromotion}</p>
          </div>`
        : '';

    const html = `
      <div class="sheet-handle"></div>
      <div class="row-between">
        <div class="row-wrap">
          <div class="hero-avatar type-${hero.type}">
            <span>${typeIcon(hero.type)}</span>
          </div>
          <div>
            <div class="row-wrap" style="gap:6px;">
              <strong style="font-size:1.15rem;">${hero.name}</strong>
              <span class="badge badge-${hero.rarity.toLowerCase()}">${hero.rarity}</span>
              <span class="tier-pill ${tierClass(hero.tier)}">${hero.tier}</span>
            </div>
            <div class="text-xs text-muted">"${hero.title}" • ${hero.type} • ${hero.role} (${hero.row} Row) • ${hero.dmgType} Dmg</div>
          </div>
        </div>
        <button class="icon-btn" id="closeModalBtn" aria-label="Close">✕</button>
      </div>

      <p class="text-sm mt-12" style="background:var(--bg-card);padding:10px 12px;border-radius:10px;border:1px solid var(--border);">
        <strong>Meta Verdict:</strong> ${hero.verdict}
      </p>

      <h4 class="section-title" style="margin-top:14px;">Combat Skills (All 4 Slots)</h4>
      <div class="stack" style="gap:8px;">
        ${hero.skills.map((sk) => `
          <div class="card-subtle">
            <div class="row-between">
              <strong style="font-size:0.88rem;">${sk.name}</strong>
              <span class="badge badge-muted">${sk.slot}</span>
            </div>
            <p class="text-xs text-muted mt-8 mb-0">${sk.desc}</p>
          </div>
        `).join('')}
      </div>

      <div class="card-subtle mt-12">
        <strong style="font-size:0.86rem;">📈 Skill Upgrade Order</strong>
        <div class="text-xs text-muted mt-8">${hero.skillPriority}</div>
        <strong style="font-size:0.86rem;display:block;margin-top:10px;">🔫 Gear Upgrade Priority</strong>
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

    countEl.textContent = `${filtered.length} of ${window.LW.data.HEROES.length} heroes`;

    if (!filtered.length) {
      listEl.innerHTML = `<div class="card text-muted" style="text-align:center;">No heroes match your filters. Try clearing search or filters.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((h) => `
      <button class="hero-card rarity-${h.rarity}" data-hero-id="${h.id}">
        <div class="hero-avatar type-${h.type}">
          <span>${typeIcon(h.type)}</span>
          <span style="font-size:0.62rem;opacity:0.85;">${h.row}</span>
        </div>
        <div class="hero-card-body">
          <div class="hero-card-top">
            <strong>${h.name}</strong>
            <span class="badge badge-${h.rarity.toLowerCase()}">${h.rarity}</span>
            <span class="badge badge-${h.type.toLowerCase()}">${h.type}</span>
            <span class="tier-pill ${tierClass(h.tier)}">${h.tier}</span>
          </div>
          <div class="hero-sub">${h.role} • ${h.dmgType} • Tactics: <strong>${h.skills[1].name}</strong></div>
          <div class="text-xs text-muted" style="margin-top:3px;">
            ${h.ew ? '🔱 Has Exclusive Weapon' : h.urPromotion ? '⬆️ UR Promo Hero' : `Tap for all 4 skills & gear`}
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
      <h1>All Heroes & Skills</h1>
      <p>Complete roster of 15 UR, 12 SSR & 4 SR heroes. Tap any hero to inspect all 4 skills, Exclusive Weapons & gear priority.</p>
    </div>

    <div class="stack">
      <div class="search-box">
        <span class="search-ico">🔍</span>
        <input type="search" id="heroSearch" placeholder="Search hero or skill name (e.g. Kimberly, Stun, Shield)..." />
      </div>

      <div class="filter-bar" id="rarityFilter">
        ${['All', 'UR', 'SSR', 'SR'].map((r) => `<button class="chip ${r === 'All' ? 'active' : ''}" data-val="${r}">${r === 'All' ? 'All Rarities' : r}</button>`).join('')}
      </div>

      <div class="filter-bar" id="typeFilter">
        ${['All', 'Tank', 'Aircraft', 'Missile'].map((t) => `<button class="chip ${t === 'All' ? 'active' : ''}" data-val="${t}">${t === 'All' ? 'All Types' : typeIcon(t) + ' ' + t}</button>`).join('')}
      </div>

      <div class="filter-bar" id="roleFilter">
        ${['All', 'Attack', 'Defense', 'Support'].map((ro) => `<button class="chip ${ro === 'All' ? 'active' : ''}" data-val="${ro}">${ro === 'All' ? 'All Roles' : ro}</button>`).join('')}
      </div>

      <div class="row-between">
        <span class="text-xs text-muted" id="heroesCount"></span>
        <span class="text-xs text-accent">Tip: Push Tactics & Passive first!</span>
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
