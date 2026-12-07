window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.seasons = function (container) {
  const seasons = window.LW.data.SEASONS;
  const ico = window.LW.icons;
  let activeId = 's6';

  function renderSeason() {
    const s = seasons.find((x) => x.id === activeId) || seasons[6];
    const body = container.querySelector('#seasonBody');

    body.innerHTML = `
      <article class="card" style="border-top:4px solid ${s.accent};">
        <div class="row-wrap" style="gap:12px;align-items:center;">
          <img src="${s.icon}" alt="${s.name}" style="width:74px;height:74px;border-radius:14px;object-fit:cover;border:2px solid ${s.accent};background:#121826;flex-shrink:0;" />
          <div style="flex:1;min-width:0;">
            <div class="row-wrap" style="gap:6px;">
              <span class="badge" style="background:${s.accent}22;color:${s.accent};">${s.num} • ${s.theme}</span>
              ${s.status === 'LIVE' ? '<span class="badge badge-success">● LIVE</span>' : s.status === 'NEW' ? '<span class="badge badge-ur">NEW</span>' : ''}
            </div>
            <h2 style="margin:5px 0 2px;font-size:1.25rem;">${s.name}</h2>
          </div>
        </div>

        <div class="grid-2 mt-12">
          <div class="card-subtle">
            <div class="tele-label">UR Promo / Awakening</div>
            <div class="tele-val text-accent" style="font-size:0.78rem;white-space:normal;">${s.urPromo}</div>
          </div>
          <div class="card-subtle">
            <div class="tele-label">Key Progression Gate</div>
            <div class="tele-val" style="font-size:0.78rem;white-space:normal;">${s.resistanceStat}</div>
          </div>
        </div>

        <p class="text-sm text-muted mt-12 mb-0"><strong>Core Mechanic:</strong> ${s.coreMechanic}</p>

        <h3 class="section-title" style="margin-top:16px;"><span class="st-text">Resource &amp; Progression Loop</span></h3>
        <div class="svg-frame">
          <svg id="seasonLoopSvg" viewBox="0 0 440 130" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${s.name} Progression Loop">
            ${s.loop.map((step, i) => {
              const x = 10 + i * 107;
              return `
                <rect x="${x}" y="16" width="95" height="92" rx="9" fill="#111927" stroke="${s.accent}" stroke-width="1.8" />
                <circle cx="${x + 17}" cy="33" r="10" fill="${s.accent}" />
                <text x="${x + 17}" y="37" fill="#080c12" font-size="10" font-weight="900" text-anchor="middle">${i + 1}</text>
                <text x="${x + 48}" y="66" fill="#ffffff" font-size="9.5" font-weight="900" text-anchor="middle">${step.label}</text>
                <text x="${x + 48}" y="84" fill="#94a3b8" font-size="7.8" text-anchor="middle">${step.sub}</text>
                ${i < 3 ? `<path d="M ${x + 97} 62 L ${x + 104} 62" stroke="${s.accent}" stroke-width="2.4" /><polygon points="${x + 107},62 ${x + 101},57 ${x + 101},67" fill="${s.accent}" />` : ''}
              `;
            }).join('')}
          </svg>
        </div>

        <div class="dl-bar">
          <span class="text-xs text-muted">Save ${s.num} infographic for Server #1821</span>
          <div class="row-wrap">
            <button class="btn btn-primary btn-sm" id="dlSeasonJpg">${ico.download} Download JPEG</button>
            <button class="btn btn-secondary btn-sm" id="dlSeasonPng">PNG</button>
          </div>
        </div>

        <h3 class="section-title"><span class="st-text">Key Seasonal Structures</span></h3>
        <div class="row-wrap">
          ${s.buildings.map((b) => `<span class="badge badge-muted">${b}</span>`).join('')}
        </div>

        <h3 class="section-title"><span class="st-text">Season Survival Checklist</span></h3>
        <div class="stack" style="gap:7px;">
          ${s.priorities.map((p, idx) => `
            <div class="card-subtle text-xs">
              <strong class="mono" style="color:${s.accent};">0${idx + 1}</strong> — ${p}
            </div>
          `).join('')}
        </div>

        <div class="card-subtle mt-12" style="border-left:3px solid ${s.accent};">
          <span class="text-xs"><strong>Pro Tip:</strong> ${s.proTip}</span>
        </div>
      </article>
    `;

    const loopSvg = body.querySelector('#seasonLoopSvg');
    body.querySelector('#dlSeasonJpg').addEventListener('click', () => {
      window.LW.exporter.downloadJpg(loopSvg, `s1821-${s.id}-loop`, s.name.toUpperCase(), `${s.theme} • ${s.urPromo}`);
    });
    body.querySelector('#dlSeasonPng').addEventListener('click', () => {
      window.LW.exporter.downloadPng(loopSvg, `s1821-${s.id}-loop`, s.name.toUpperCase(), `${s.theme} • ${s.urPromo}`);
    });
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">SEASONS 0–7 • INCLUDING LIVE S6 &amp; NEW S7</span>
      <h1>Interactive Season Guides</h1>
      <p>All 7 Last War seasons with boss artwork, resistance gates, Hero Awakening milestones, and downloadable HD JPEG loops.</p>
    </div>

    <!-- Visual Season Selector Grid -->
    <div class="season-strip" id="seasonPills" style="margin-bottom:14px;">
      ${seasons.map((s) => `
        <button class="season-chip-card ${s.id === activeId ? 'active' : ''}" data-sid="${s.id}">
          <img src="${s.icon}" alt="${s.num}" />
          <div>
            <strong>${s.num}</strong>
            <small>${s.name.split(':')[1] ? s.name.split(':')[1].trim() : 'Pre-Season'}</small>
          </div>
          ${s.status === 'LIVE' ? '<span class="s-dot-live"></span>' : s.status === 'NEW' ? '<span class="s-tag-new">NEW</span>' : ''}
        </button>
      `).join('')}
    </div>

    <div id="seasonBody"></div>

    <!-- Master S1-S7 UR Promotion & Hero Awakening Timeline -->
    <h2 class="section-title"><span class="st-text">S1–S7 UR Promotion &amp; Awakening Roadmap</span></h2>
    <div class="card">
      <div class="svg-frame">
        <svg id="urTimelineSvg" viewBox="0 0 460 126" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Seasons 1 to 7 UR Promo and Awakening Roadmap">
          <line x1="28" y1="50" x2="432" y2="50" stroke="#2c3a52" stroke-width="5" />
          ${[
            { s: 'S1', n: 'Mason', t: 'UR Promo', col: '#ef4444' },
            { s: 'S2', n: 'Violet', t: 'UR Promo', col: '#38bdf8' },
            { s: 'S3', n: 'Scarlett', t: 'UR Promo', col: '#eab308' },
            { s: 'S4', n: 'Sarah', t: 'UR Promo', col: '#a855f7' },
            { s: 'S5', n: 'Venom', t: 'UR Promo', col: '#f97316' },
            { s: 'S6', n: 'Kim/DVA/T', t: 'Awaken!', col: '#10b981' },
            { s: 'S7', n: 'Mur/Car/M', t: 'Awaken!', col: '#facc15' }
          ].map((item, i) => {
            const x = 36 + i * 64.5;
            return `
              <circle cx="${x}" cy="50" r="15" fill="#0d131f" stroke="${item.col}" stroke-width="3" />
              <text x="${x}" y="54" fill="${item.col}" font-size="9.5" font-weight="900" text-anchor="middle">${item.s}</text>
              <text x="${x}" y="84" fill="#ffffff" font-size="8.6" font-weight="900" text-anchor="middle">${item.n}</text>
              <text x="${x}" y="99" fill="#94a3b8" font-size="7.6" text-anchor="middle">${item.t}</text>
            `;
          }).join('')}
        </svg>
      </div>
      <div class="dl-bar">
        <span class="text-xs text-muted">S1–S5 SSR→UR Promotions • S6–S7 UR Hero Awakenings</span>
        <button class="btn btn-primary btn-sm" id="dlUrTimelineJpg">${ico.download} Download JPEG</button>
      </div>
    </div>
  `;

  const bar = container.querySelector('#seasonPills');
  bar.querySelectorAll('.season-chip-card').forEach((btn) => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.season-chip-card').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeId = btn.dataset.sid;
      renderSeason();
    });
  });

  const tlSvg = container.querySelector('#urTimelineSvg');
  container.querySelector('#dlUrTimelineJpg').addEventListener('click', () => {
    window.LW.exporter.downloadJpg(tlSvg, 's1821-s1-s7-roadmap', 'SEASONS 1-7 UR & AWAKENING ROADMAP', 'S1-S5 UR Promos • S6 Carry Awakenings • S7 Tank Awakenings');
  });

  renderSeason();
};
