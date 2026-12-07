window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.desertStorm = function (container) {
  const ds = window.LW.data.DESERT_STORM;
  let selectedId = 'C1';

  function renderInspector() {
    const b = ds.buildings.find((x) => x.id === selectedId) || ds.buildings[0];
    const box = container.querySelector('#dsBuildingDetail');
    box.innerHTML = `
      <div class="row-between">
        <div>
          <span class="badge ${b.zone === 'Center' ? 'badge-ur' : 'badge-muted'}">${b.id} • ${b.zone}</span>
          <h3 style="margin:5px 0 2px;font-size:1.05rem;">${b.name}</h3>
        </div>
        <span class="badge ${b.priority.startsWith('CRITICAL') ? 'badge-danger' : b.priority.startsWith('HIGH') ? 'badge-warn' : 'badge-muted'}">${b.priority}</span>
      </div>
      <div class="grid-2 mt-8">
        <div class="card-subtle">
          <div class="text-xs text-muted">Shield Timer</div>
          <strong class="text-xs">${b.shield}</strong>
        </div>
        <div class="card-subtle">
          <div class="text-xs text-muted">Point Value</div>
          <strong class="text-xs text-accent">${b.points}</strong>
        </div>
      </div>
      <p class="text-sm mt-8 mb-0"><strong>Effect:</strong> ${b.effect}</p>
      <div class="card-subtle mt-8" style="border-left:3px solid var(--accent);">
        <span class="text-xs"><strong>Tactical Tip:</strong> ${b.tip}</span>
      </div>
    `;

    // Highlight active SVG ring
    container.querySelectorAll('.map-node').forEach((g) => {
      const active = g.dataset.bid === selectedId;
      const circle = g.querySelector('circle');
      if (circle) {
        circle.setAttribute('stroke-width', active ? '4' : '2');
        circle.setAttribute('filter', active ? 'drop-shadow(0 0 6px #f59e0b)' : 'none');
      }
    });
  }

  container.innerHTML = `
    <div class="page-head">
      <h1>Desert Storm Battlefield Playbook</h1>
      <p>Interactive 11-building tactical map, minute-by-minute timeline, role assignments & the Final-60s Nuclear Silo steal.</p>
    </div>

    <!-- Core Rules Banner -->
    <div class="card-flat" style="border-left:4px solid var(--success);margin-bottom:14px;">
      <div class="row-wrap" style="gap:6px;margin-bottom:6px;">
        <span class="badge badge-success">ZERO Permanent Troop Loss</span>
        <span class="badge badge-ur">30 Min Match</span>
        <span class="badge badge-muted">20 Starters + 10 Subs</span>
      </div>
      <div class="text-xs text-muted">
        <strong>Golden Rule:</strong> ${ds.overview.winCondition} Free Teleport every 2 min (faster with Science Centers).
      </div>
    </div>

    <!-- Interactive SVG Battlefield Map -->
    <div class="card">
      <div class="row-between" style="margin-bottom:8px;">
        <strong style="font-size:0.95rem;">🗺️ Interactive Tactical Map (Tap Any Building!)</strong>
        <span class="text-xs text-accent">11 Structures</span>
      </div>

      <div class="svg-frame">
        <svg viewBox="0 0 400 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Desert Storm Interactive Map">
          <!-- Desert Sand Background -->
          <rect x="0" y="0" width="400" height="245" rx="12" fill="#171923" />
          <!-- Spawn Zones -->
          <rect x="8" y="88" width="26" height="68" rx="6" fill="rgba(56,189,248,0.18)" stroke="#38bdf8" stroke-dasharray="3 2" />
          <text x="21" y="125" fill="#38bdf8" font-size="8.5" font-weight="800" text-anchor="middle" transform="rotate(-90 21 125)">ALLY SPAWN</text>

          <rect x="366" y="88" width="26" height="68" rx="6" fill="rgba(244,63,94,0.18)" stroke="#f43f5e" stroke-dasharray="3 2" />
          <text x="379" y="125" fill="#fb7185" font-size="8.5" font-weight="800" text-anchor="middle" transform="rotate(90 379 125)">ENEMY SPAWN</text>

          <!-- Center 10-Min Shield Zone -->
          <rect x="160" y="22" width="80" height="200" rx="14" fill="rgba(245,158,11,0.07)" stroke="#f59e0b" stroke-dasharray="4 3" />
          <text x="200" y="16" fill="#fbbf24" font-size="8.5" font-weight="800" text-anchor="middle">CENTER (OPENS 10:00)</text>

          <!-- Lanes -->
          <line x1="75" y1="70" x2="200" y2="55" stroke="#334155" stroke-width="1.5" />
          <line x1="110" y1="120" x2="200" y2="120" stroke="#334155" stroke-width="1.5" />
          <line x1="75" y1="170" x2="200" y2="185" stroke="#334155" stroke-width="1.5" />
          <line x1="325" y1="70" x2="200" y2="55" stroke="#334155" stroke-width="1.5" />
          <line x1="290" y1="120" x2="200" y2="120" stroke="#334155" stroke-width="1.5" />
          <line x1="325" y1="170" x2="200" y2="185" stroke="#334155" stroke-width="1.5" />

          <!-- Building Nodes -->
          ${ds.buildings.map((b) => {
            const isSilo = b.id === 'C1';
            const isCenter = b.zone === 'Center';
            const fill = isSilo ? '#78350f' : isCenter ? '#312e81' : b.name.includes('Hospital') ? '#064e3b' : b.name.includes('Refinery') ? '#1e293b' : '#172554';
            const stroke = isSilo ? '#f59e0b' : isCenter ? '#a855f7' : b.name.includes('Hospital') ? '#10b981' : '#38bdf8';
            const r = isSilo ? 21 : 16;
            return `
              <g class="map-node" data-bid="${b.id}">
                <circle cx="${b.x}" cy="${b.y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2" />
                <text x="${b.x}" y="${b.y + 3}" fill="#ffffff" font-size="${isSilo ? 10.5 : 9.5}" font-weight="900" text-anchor="middle">${b.id}</text>
                <text x="${b.x}" y="${b.y + r + 11}" fill="#cbd5e1" font-size="7.8" font-weight="600" text-anchor="middle">${b.name.replace('West ', '').replace('East ', '')}</text>
              </g>
            `;
          }).join('')}
        </svg>
      </div>

      <div id="dsBuildingDetail" class="mt-12"></div>
    </div>

    <!-- 3-Phase Match Playbook -->
    <h2 class="section-title">3-Phase Winning Playbook</h2>
    <div class="stack">
      ${ds.phases.map((p) => `
        <div class="card-flat" style="border-left:4px solid var(--${p.color === 'cyan' ? 'info' : p.color === 'amber' ? 'accent' : 'danger'});">
          <div class="row-between">
            <strong>${p.title}</strong>
            <span class="badge badge-muted">${p.time}</span>
          </div>
          <ul class="text-sm text-muted" style="padding-left:18px;margin:8px 0 0;">
            ${p.steps.map((s) => `<li style="margin-bottom:5px;">${s}</li>`).join('')}
          </ul>
        </div>
      `).join('')}
    </div>

    <!-- Team Roles -->
    <h2 class="section-title">20-Starter Alliance Role Assignments</h2>
    <div class="grid-2">
      ${ds.roles.map((r) => `
        <div class="card-flat">
          <strong class="text-sm text-accent">${r.role}</strong>
          <p class="text-xs text-muted mt-8 mb-0">${r.job}</p>
        </div>
      `).join('')}
    </div>

    <!-- Common Mistakes -->
    <h2 class="section-title">Top 5 Desert Storm Mistakes to Avoid</h2>
    <div class="card">
      <div class="stack" style="gap:7px;">
        ${ds.mistakes.map((m) => `<div class="card-subtle text-xs"><strong class="text-danger">✕</strong> ${m}</div>`).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('.map-node').forEach((node) => {
    node.addEventListener('click', () => {
      selectedId = node.dataset.bid;
      renderInspector();
    });
  });

  renderInspector();
};
