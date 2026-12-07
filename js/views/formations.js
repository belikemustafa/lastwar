window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.formations = function (container) {
  const getHero = window.LW.data.getHeroById;
  const formations = window.LW.data.FORMATIONS;
  const auras = window.LW.data.AURA_RULES;
  const ico = window.LW.icons;
  let activeCat = 'All';

  function renderSlot(heroId) {
    const h = getHero(heroId);
    if (!h) return '';
    return `
      <div class="slot-pill">
        <img src="${h.portrait}" alt="${h.name}" class="slot-portrait rarity-ring-${h.rarity}" loading="lazy" />
        <strong>${h.name}</strong>
        <small>${h.rarity} • ${h.role}</small>
      </div>
    `;
  }

  function renderCards() {
    const list = container.querySelector('#formationsList');
    const items = activeCat === 'All' ? formations : formations.filter((f) => f.category === activeCat);

    list.innerHTML = items.map((f) => `
      <article class="card">
        <div class="row-wrap" style="gap:6px;margin-bottom:6px;">
          <span class="badge badge-${f.type.toLowerCase()}">${f.type}</span>
          <span class="badge badge-ur">${f.aura}</span>
          <span class="badge badge-muted">${f.category}</span>
        </div>
        <h3 style="margin:0;font-size:1.08rem;">${f.name}</h3>

        <div class="formation-pitch mt-12">
          <div class="pitch-row-label">Front Row — 2 Defenders</div>
          <div class="pitch-front">${f.front.map(renderSlot).join('')}</div>
          <div class="pitch-row-label" style="margin-top:4px;">Back Row — 3 DPS / Support</div>
          <div class="pitch-back">${f.back.map(renderSlot).join('')}</div>

          <!-- 6th Squad Companion Slot: Overlord Gorilla -->
          <div class="overlord-slot-bar mt-8">
            <img src="assets/img/gorilla.jpg" alt="Overlord Gorilla" />
            <div style="flex:1;min-width:0;">
              <div class="row-between">
                <strong class="text-xs">COMPANION SLOT: OVERLORD GORILLA</strong>
                <span class="badge badge-ur">S2+ SQUAD 1</span>
              </div>
              <div class="text-xs text-muted">Deploy at Rookie Partner I • Max <strong>Brutal Roar</strong> (#1) → <strong>Overlord's Armor</strong> (#2)</div>
            </div>
          </div>
        </div>

        <p class="text-sm mt-12 mb-0">${f.why}</p>

        <div class="grid-2 mt-12">
          <div class="card-subtle" style="border-top:2px solid var(--success);">
            <div class="text-xs text-success" style="font-weight:800;">ADVANTAGE</div>
            <div class="text-xs text-muted mt-8">${f.beats}</div>
          </div>
          <div class="card-subtle" style="border-top:2px solid var(--danger);">
            <div class="text-xs text-danger" style="font-weight:800;">COUNTERED BY</div>
            <div class="text-xs text-muted mt-8">${f.weakness}</div>
          </div>
        </div>

        <div class="card-subtle mt-8" style="border-left:3px solid var(--accent);">
          <span class="text-xs"><strong>Tactical Note:</strong> ${f.keyTip}</span>
        </div>

        <div class="row-wrap mt-12">
          <button class="btn btn-primary btn-sm" data-sim-formation="${f.id}">${ico.battle} Test in Battle Sim</button>
          <button class="btn btn-secondary btn-sm" data-load-advisor="${f.id}">${ico.advisor} Load in Advisor</button>
          <button class="btn btn-secondary btn-sm" data-route="drone">Gear &amp; Drone Board</button>
        </div>
      </article>
    `).join('');

    list.querySelectorAll('[data-sim-formation]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = formations.find((x) => x.id === btn.dataset.simFormation);
        if (!f) return;
        window.LW.tempBattlePresetA = [...f.front, ...f.back];
        window.LW.tempBattlePresetNameA = f.name.split('(')[0].trim();
        window.LW.navigate('battle');
        window.LW.toast(`Loaded ${f.name.split('(')[0].trim()} + Overlord as Team A`);
      });
    });

    list.querySelectorAll('[data-load-advisor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = formations.find((x) => x.id === btn.dataset.loadAdvisor);
        if (!f) return;
        window.LW.tempAdvisorIds = [...f.front, ...f.back];
        window.LW.navigate('advisor');
        window.LW.toast('Loaded formation into Team Advisor');
      });
    });
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">SQUAD DEPLOYMENT + OVERLORD COMPANION</span>
      <h1>Best Team Formations</h1>
      <p>Proven PvP, Hybrid, F2P, and World Boss decks featuring real hero portraits + Overlord Gorilla companion slot.</p>
    </div>

    <div class="card-indigo" style="margin-bottom:14px;">
      <span class="badge" style="background:rgba(249,115,22,0.24);color:#fdba74;">SERVER #1821 BUILD ORDER</span>
      <div class="text-xs text-muted mt-8">
        <strong>Stage 1 (Pre-Season → S1):</strong> Max <strong>Mono-Tank</strong> first (Kimberly + Murphy carry everything).<br/>
        <strong>Stage 2 (Season 2 → S3):</strong> Deploy <strong>Overlord Gorilla</strong> in Squad 1 &amp; build <strong>Mono-Aircraft</strong>.<br/>
        <strong>Stage 3 (Season 4–7):</strong> Add <strong>Mono-Missile</strong> + S6/S7 Hero Awakenings.
      </div>
    </div>

    <div class="filter-bar" id="formCatFilter" style="margin-bottom:12px;">
      ${['All', 'Meta PvP', 'Hybrid Counter', 'F2P / Early', 'PvE / Boss'].map((c) => `<button class="chip ${c === 'All' ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('')}
    </div>

    <div class="stack" id="formationsList"></div>

    <h2 class="section-title"><span class="st-text">Formation Aura Bonuses</span></h2>
    <div class="card">
      <div class="stack" style="gap:8px;">
        ${auras.map((a) => `
          <div class="row-between card-subtle">
            <div>
              <strong style="font-size:0.88rem;">${a.label}</strong>
              <div class="text-xs text-muted">${a.desc}</div>
            </div>
            <span class="badge mono ${a.bonus === 20 ? 'badge-success' : a.bonus > 0 ? 'badge-warn' : 'badge-danger'}">+${a.bonus}%</span>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  const bar = container.querySelector('#formCatFilter');
  bar.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.cat;
      renderCards();
    });
  });

  renderCards();
};
