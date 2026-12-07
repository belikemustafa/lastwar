window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.formations = function (container) {
  const getHero = window.LW.data.getHeroById;
  const formations = window.LW.data.FORMATIONS;
  const auras = window.LW.data.AURA_RULES;
  const ico = window.LW.icons;
  const typeIcon = window.LW.typeIcon;
  let activeCat = 'All';

  function renderSlot(heroId) {
    const h = getHero(heroId);
    if (!h) return '';
    return `
      <div class="slot-pill">
        <div class="hero-emblem hero-emblem-mini type-${h.type}">${typeIcon(h.type)}</div>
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
        <h3 style="margin:0;font-family:var(--font-display);font-size:1.08rem;text-transform:uppercase;">${f.name}</h3>

        <div class="formation-pitch mt-12">
          <div class="pitch-row-label">Front Row — 2 Defenders</div>
          <div class="pitch-front">${f.front.map(renderSlot).join('')}</div>
          <div class="pitch-row-label" style="margin-top:4px;">Back Row — 3 DPS / Support</div>
          <div class="pitch-back">${f.back.map(renderSlot).join('')}</div>
        </div>

        <p class="text-sm mt-12 mb-0">${f.why}</p>

        <div class="grid-2 mt-12">
          <div class="card-subtle" style="border-top:2px solid var(--success);">
            <div class="text-xs text-success" style="font-family:var(--font-display);font-weight:700;">ADVANTAGE</div>
            <div class="text-xs text-muted mt-8">${f.beats}</div>
          </div>
          <div class="card-subtle" style="border-top:2px solid var(--danger);">
            <div class="text-xs text-danger" style="font-family:var(--font-display);font-weight:700;">COUNTERED BY</div>
            <div class="text-xs text-muted mt-8">${f.weakness}</div>
          </div>
        </div>

        <div class="card-subtle mt-8" style="border-left:3px solid var(--gold);">
          <span class="text-xs"><strong>Tactical Note:</strong> ${f.keyTip}</span>
        </div>

        <div class="row-wrap mt-12">
          <button class="btn btn-primary btn-sm" data-sim-formation="${f.id}">${ico.battle} Test in Sim</button>
          <button class="btn btn-secondary btn-sm" data-load-advisor="${f.id}">${ico.advisor} Load in Advisor</button>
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
        window.LW.toast(`Loaded ${f.name.split('(')[0].trim()} as Team A`);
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
      <span class="eyebrow">SQUAD DEPLOYMENT DECKS</span>
      <h1>Best Team Formations</h1>
      <p>Proven PvP, Hybrid, F2P, and World Boss squad layouts with 2-Front / 3-Back placement and counter matchups.</p>
    </div>

    <div class="card-flat" style="margin-bottom:14px;border-left:3px solid var(--gold);">
      <div class="eyebrow">PROGRESSION ORDER FOR SERVER #1821</div>
      <div class="text-xs text-muted mt-8">
        <strong>Stage 1 (Pre-Season → S1):</strong> Max <strong>Mono-Tank</strong> first (Kimberly + Murphy carry everything).<br/>
        <strong>Stage 2 (Season 2 → S3):</strong> Transition Squad 1/2 to <strong>Mono-Aircraft</strong> to dominate Tank servers.<br/>
        <strong>Stage 3 (Season 3–5):</strong> Deploy <strong>Mono-Missile</strong> to punish Aircraft-heavy warzones.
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
              <strong style="font-family:var(--font-display);font-size:0.88rem;text-transform:uppercase;">${a.label}</strong>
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
