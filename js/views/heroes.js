window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.heroes = function (container) {
  const state = { query: '', rarity: 'All', type: 'All', role: 'All' };
  const GEAR = window.LW.data.GEAR_ART;
  const getSkillArt = window.LW.data.getSkillArt;
  const renderPortrait = window.LW.data.renderHeroPortrait;

  function tierClass(tier) {
    return tier === 'S+' ? 'tier-Splus' : `tier-${tier}`;
  }

  function openHeroModal(hero) {
    const ewHtml = hero.ew
      ? `
        <div class="card-subtle mt-12" style="border-color:rgba(240,180,41,0.4);">
          <div class="row-between">
            <strong style="font-family:var(--font-display);text-transform:uppercase;">Exclusive Weapon: ${hero.ew.name}</strong>
            <span class="badge badge-ur">5★ UNLOCK</span>
          </div>
          <div class="stack mt-8" style="gap:6px;font-size:0.82rem;">
            <div><strong class="text-accent mono">LV 01</strong> — ${hero.ew.lv1}</div>
            <div><strong class="text-accent mono">LV 10</strong> — ${hero.ew.lv10}</div>
            <div><strong class="text-success mono">LV 20</strong> — ${hero.ew.lv20}</div>
            <div><strong class="text-accent mono">LV 30</strong> — ${hero.ew.lv30}</div>
          </div>
        </div>`
      : hero.urPromotion
        ? `<div class="card-subtle mt-12" style="border-color:rgba(176,107,249,0.45);">
            <strong style="font-family:var(--font-display);text-transform:uppercase;color:var(--ssr);">Seasonal UR Promotion Path</strong>
            <p class="text-sm text-muted mt-8 mb-0">${hero.urPromotion}</p>
          </div>`
        : '';

    const html = `
      <div class="sheet-handle"></div>
      <div class="row-between" style="align-items:flex-start;">
        <div class="row-wrap" style="gap:12px;">
          ${renderPortrait(hero, 'hero-photo-lg')}
          <div>
            <div class="row-wrap" style="gap:5px;">
              <strong style="font-family:var(--font-display);font-size:1.25rem;text-transform:uppercase;">${hero.name}</strong>
              <span class="badge badge-${hero.rarity.toLowerCase()}">${hero.rarity}</span>
              <span class="tier-pill ${tierClass(hero.tier)}">${hero.tier}</span>
            </div>
            <div class="text-xs text-muted">"${hero.title}" • ${hero.type} • ${hero.role} (${hero.row}) • ${hero.dmgType}</div>
            <div class="row-wrap mt-8" style="gap:5px;">
              <span class="badge ${hero.upgradeMeta.badgeCls}">${hero.upgradeMeta.rank}</span>
              <span class="badge badge-muted mono">TARGET: ${hero.upgradeMeta.starTarget}</span>
            </div>
          </div>
        </div>
        <button class="icon-btn" id="closeModalBtn" aria-label="Close">✕</button>
      </div>

      <!-- Combat Stat Bars -->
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
        <strong>Verdict:</strong> ${hero.verdict}
      </p>

      <!-- Visual Gear Upgrade Priority with Photos -->
      <h4 class="section-title" style="margin-top:14px;"><span class="st-text">Gear Upgrade Priority</span> <small>LEFT → RIGHT</small></h4>
      <div class="gear-grid-4">
        ${hero.gearKeys.map((gk, idx) => {
          const g = GEAR[gk];
          return `
            <div class="gear-slot-card ${idx === 0 ? 'gear-first' : ''}">
              <span class="gear-order mono">#${idx + 1}</span>
              <img src="${g.img}" alt="${g.name}" class="gear-thumb" loading="lazy" />
              <strong>${g.short}</strong>
              <small>${g.stat}</small>
            </div>
          `;
        }).join('')}
      </div>

      <!-- Visual Skills with Photos -->
      <h4 class="section-title" style="margin-top:14px;"><span class="st-text">Combat Skills</span> <small>UPGRADE ORDER BELOW</small></h4>
      <div class="text-xs text-accent mb-0" style="margin-bottom:8px;"><strong>Order:</strong> ${hero.skillPriority}</div>
      <div class="stack" style="gap:7px;">
        ${hero.skills.map((sk) => `
          <div class="card-subtle skill-art-card">
            <img src="${getSkillArt(sk.slot, hero.role)}" alt="${sk.name}" class="skill-thumb" loading="lazy" />
            <div style="flex:1;min-width:0;">
              <div class="row-between">
                <strong style="font-family:var(--font-display);font-size:0.9rem;text-transform:uppercase;">${sk.name}</strong>
                <span class="badge badge-muted">${sk.slot}</span>
              </div>
              <p class="text-xs text-muted mt-8 mb-0">${sk.desc}</p>
            </div>
          </div>
        `).join('')}
      </div>

      ${ewHtml}

      <!-- Season-Wise Hero Buffs (S1 - S7) -->
      <h4 class="section-title" style="margin-top:16px;"><span class="st-text">Season-Wise Buffs &amp; Awakening (S1–S7)</span></h4>
      <div class="stack" style="gap:6px;">
        ${hero.seasonBuffs.map((sb) => `
          <div class="card-subtle" style="display:flex;gap:10px;align-items:flex-start;">
            <span class="badge badge-ur mono" style="flex-shrink:0;">${sb.s}</span>
            <span class="text-xs text-muted">${sb.buff}</span>
          </div>
        `).join('')}
      </div>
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
        const hay = `${h.name} ${h.title} ${h.type} ${h.role} ${h.upgradeMeta.rank} ${h.skills.map((s) => s.name + ' ' + s.desc).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    countEl.textContent = `SHOWING ${filtered.length} / ${window.LW.data.HEROES.length} HERO CARDS`;

    if (!filtered.length) {
      listEl.innerHTML = `<div class="card text-muted" style="text-align:center;">No heroes match your filters.</div>`;
      return;
    }

    listEl.innerHTML = filtered.map((h) => `
      <button class="hero-card-pro rarity-${h.rarity}" data-hero-id="${h.id}">
        <div class="hcp-top">
          ${renderPortrait(h, 'hero-photo')}
          <div class="hcp-info">
            <div class="row-wrap" style="gap:5px;">
              <strong class="hcp-name">${h.name}</strong>
              <span class="tier-pill ${tierClass(h.tier)}">${h.tier}</span>
            </div>
            <div class="row-wrap" style="gap:4px;margin-top:4px;">
              <span class="badge badge-${h.rarity.toLowerCase()}">${h.rarity}</span>
              <span class="badge badge-${h.type.toLowerCase()}">${h.type}</span>
              <span class="badge badge-muted">${h.row}</span>
            </div>
            <div class="hcp-prio mt-8">
              <span class="badge ${h.upgradeMeta.badgeCls}">${h.upgradeMeta.rank}</span>
              <span class="text-xs text-dim mono">${h.upgradeMeta.starTarget}</span>
            </div>
          </div>
        </div>

        <div class="hcp-bottom">
          <div class="hcp-gears" title="Gear Upgrade Priority 1 → 4">
            <span class="text-xs text-dim mono">GEAR:</span>
            ${h.gearKeys.map((gk, idx) => `<img src="${GEAR[gk].img}" alt="${GEAR[gk].short}" class="mini-gear-ico ${idx === 0 ? 'first' : ''}" loading="lazy" />`).join('')}
          </div>
          <span class="text-xs text-accent mono" style="font-weight:700;">SKILLS &amp; S1–S7 →</span>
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
      <span class="eyebrow">COLLECTIBLE HERO CARDS • SERVER #1821</span>
      <h1>All 31 Heroes, Gear &amp; Season Buffs</h1>
      <p>Every hero card uses real in-game portraits, upgrade priority, star target &amp; gear order. Tap any card for skills, Exclusive Weapons &amp; Season 1–7 buffs.</p>
    </div>

    <div class="stack">
      <div class="search-box">
        <span class="search-ico">${window.LW.icons.search}</span>
        <input type="search" id="heroSearch" placeholder="Search hero, skill, priority (e.g. Kimberly, Stun, Carry)..." />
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
        <span class="text-xs text-accent">Tap card for S1–S7 buffs</span>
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
