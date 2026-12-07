window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.seasons = function (container) {
  const seasons = window.LW.data.SEASONS;
  const ico = window.LW.icons;
  let activeId = 's1';

  function renderSeason() {
    const s = seasons.find((x) => x.id === activeId) || seasons[1];
    const body = container.querySelector('#seasonBody');

    body.innerHTML = `
      <article class="card" style="border-top:3px solid ${s.accent};">
        <div>
          <span class="badge badge-ur" style="background:${s.accent}22;color:${s.accent};border-color:${s.accent}55;">${s.num} • ${s.theme}</span>
          <h2 style="margin:6px 0 2px;font-family:var(--font-display);font-size:1.25rem;text-transform:uppercase;">${s.name}</h2>
        </div>

        <div class="grid-2 mt-12">
          <div class="card-subtle">
            <div class="tele-label">UR Promotion Spotlight</div>
            <div class="tele-val text-accent" style="font-size:0.78rem;">${s.urPromo}</div>
          </div>
          <div class="card-subtle">
            <div class="tele-label">Resistance Gate</div>
            <div class="tele-val" style="font-size:0.78rem;">${s.resistanceStat}</div>
          </div>
        </div>

        <p class="text-sm text-muted mt-12 mb-0"><strong>Core Mechanic:</strong> ${s.coreMechanic}</p>

        <h3 class="section-title" style="margin-top:16px;"><span class="st-text">Resource &amp; Progression Loop</span></h3>
        <div class="svg-frame">
          <svg id="seasonLoopSvg" viewBox="0 0 420 128" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${s.name} Progression Loop">
            ${s.loop.map((step, i) => {
              const x = 10 + i * 102;
              return `
                <rect x="${x}" y="20" width="90" height="84" rx="10" fill="#131c2c" stroke="${s.accent}" stroke-width="1.8" />
                <circle cx="${x + 16}" cy="36" r="10" fill="${s.accent}" />
                <text x="${x + 16}" y="40" fill="#080c12" font-size="10" font-weight="900" text-anchor="middle">${i + 1}</text>
                <text x="${x + 45}" y="66" fill="#f8fafc" font-size="9.5" font-weight="800" text-anchor="middle">${step.label}</text>
                <text x="${x + 45}" y="84" fill="#94a3b8" font-size="7.8" text-anchor="middle">${step.sub}</text>
                ${i < 3 ? `<path d="M ${x + 92} 62 L ${x + 100} 62" stroke="${s.accent}" stroke-width="2.2" /><polygon points="${x + 102},62 ${x + 97},58 ${x + 97},66" fill="${s.accent}" />` : ''}
              `;
            }).join('')}
          </svg>
        </div>

        <div class="dl-bar">
          <span class="text-xs text-muted">Export ${s.num} loop infographic for Server #1821</span>
          <div class="row-wrap">
            <button class="btn btn-primary btn-sm" id="dlSeasonPng">${ico.download} Download JPEG</button>
            <button class="btn btn-secondary btn-sm" id="dlSeasonSvg">PNG</button>
          </div>
        </div>

        <h3 class="section-title"><span class="st-text">Must-Upgrade Seasonal Buildings</span></h3>
        <div class="row-wrap">
          ${s.buildings.map((b) => `<span class="badge badge-muted">${b}</span>`).join('')}
        </div>

        <h3 class="section-title"><span class="st-text">Survival Checklist</span></h3>
        <div class="stack" style="gap:7px;">
          ${s.priorities.map((p, idx) => `
            <div class="card-subtle text-xs">
              <strong class="mono" style="color:${s.accent};">0${idx + 1}</strong> — ${p}
            </div>
          `).join('')}
        </div>

        <div class="card-subtle mt-12" style="border-left:3px solid ${s.accent};">
          <span class="text-xs"><strong>Season Pro Tip:</strong> ${s.proTip}</span>
        </div>
      </article>
    `;

    const loopSvg = body.querySelector('#seasonLoopSvg');
    body.querySelector('#dlSeasonPng').addEventListener('click', () => {
      window.LW.exporter.downloadJpg(loopSvg, `s1821-${s.id}-infographic`, s.name.toUpperCase(), `${s.theme} • ${s.urPromo}`);
    });
    body.querySelector('#dlSeasonSvg').addEventListener('click', () => {
      window.LW.exporter.downloadPng(loopSvg, `s1821-${s.id}-infographic`, s.name.toUpperCase(), `${s.theme} • ${s.urPromo}`);
    });
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">SEASONAL WARFARE BRIEFINGS</span>
      <h1>Season-Wise Infographics (S0–S5)</h1>
      <p>Switch between seasons for resource loops, resistance gates, UR promotions, and downloadable alliance cheat sheets.</p>
    </div>

    <div class="filter-bar" id="seasonPills" style="margin-bottom:14px;">
      ${seasons.map((s) => `<button class="chip ${s.id === activeId ? 'active' : ''}" data-sid="${s.id}">${s.num}: ${s.name.split(':')[1] ? s.name.split(':')[1].trim() : 'Pre-Season'}</button>`).join('')}
    </div>

    <div id="seasonBody"></div>

    <h2 class="section-title"><span class="st-text">Master SSR → UR Promotion Timeline</span></h2>
    <div class="card">
      <p class="text-xs text-muted mt-0">Hold 5★ SSR heroes &amp; Legendary Hero Badges for each season's spotlight UR promotion.</p>
      <div class="svg-frame">
        <svg id="urTimelineSvg" viewBox="0 0 420 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Seasons 1 to 5 UR Promotion Timeline">
          <line x1="34" y1="48" x2="386" y2="48" stroke="#2c3a52" stroke-width="4" />
          ${[
            { s: 'S1', name: 'Mason', type: 'Tank', col: '#ef4444' },
            { s: 'S2', name: 'Violet', type: 'Tank', col: '#38bdf8' },
            { s: 'S3', name: 'Scarlett', type: 'Tank', col: '#eab308' },
            { s: 'S4', name: 'Sarah', type: 'Air', col: '#a855f7' },
            { s: 'S5', name: 'Venom', type: 'Missile', col: '#f97316' }
          ].map((item, i) => {
            const x = 44 + i * 83;
            return `
              <circle cx="${x}" cy="48" r="16" fill="#0d131f" stroke="${item.col}" stroke-width="3" />
              <text x="${x}" y="52" fill="${item.col}" font-size="10" font-weight="900" text-anchor="middle">${item.s}</text>
              <text x="${x}" y="82" fill="#f8fafc" font-size="10.5" font-weight="800" text-anchor="middle">${item.name}</text>
              <text x="${x}" y="97" fill="#94a3b8" font-size="8.5" text-anchor="middle">${item.type} UR</text>
            `;
          }).join('')}
        </svg>
      </div>
      <div class="dl-bar">
        <span class="text-xs text-muted">Profession Rule: Start on Engineer, switch to War Leader for late PvP</span>
        <button class="btn btn-primary btn-sm" id="dlUrTimelinePng">${ico.download} Download JPEG</button>
      </div>
    </div>
  `;

  const bar = container.querySelector('#seasonPills');
  bar.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeId = btn.dataset.sid;
      renderSeason();
    });
  });

  const tlSvg = container.querySelector('#urTimelineSvg');
  container.querySelector('#dlUrTimelinePng').addEventListener('click', () => {
    window.LW.exporter.downloadJpg(tlSvg, 's1821-ur-promotion-timeline', 'SEASONS 1-5 UR PROMOTION ROADMAP', 'Mason (S1) • Violet (S2) • Scarlett (S3) • Sarah (S4) • Venom (S5)');
  });

  renderSeason();
};
