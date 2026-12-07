window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.desertStorm = function (container) {
  const ds = window.LW.data.DESERT_STORM;
  const ico = window.LW.icons;
  let selectedId = 'C1';

  function renderInspector() {
    const b = ds.buildings.find((x) => x.id === selectedId) || ds.buildings[0];
    const box = container.querySelector('#dsBuildingDetail');
    box.innerHTML = `
      <div class="row-between">
        <div>
          <span class="badge ${b.zone === 'Center' ? 'badge-ur' : 'badge-muted'}">${b.id} • ${b.zone}</span>
          <h3 style="margin:5px 0 2px;font-family:var(--font-display);font-size:1.08rem;text-transform:uppercase;">${b.name}</h3>
        </div>
        <span class="badge ${b.priority.startsWith('CRITICAL') ? 'badge-danger' : b.priority.startsWith('HIGH') ? 'badge-warn' : 'badge-muted'}">${b.priority}</span>
      </div>
      <div class="grid-2 mt-8">
        <div class="card-subtle">
          <div class="tele-label">Shield Timer</div>
          <div class="tele-val" style="font-size:0.78rem;">${b.shield}</div>
        </div>
        <div class="card-subtle">
          <div class="tele-label">Point Rate</div>
          <div class="tele-val text-accent" style="font-size:0.78rem;">${b.points}</div>
        </div>
      </div>
      <p class="text-sm mt-8 mb-0"><strong>Effect:</strong> ${b.effect}</p>
      <div class="card-subtle mt-8" style="border-left:3px solid var(--gold);">
        <span class="text-xs"><strong>Tactical Tip:</strong> ${b.tip}</span>
      </div>
    `;

    container.querySelectorAll('.map-node').forEach((g) => {
      const active = g.dataset.bid === selectedId;
      const circle = g.querySelector('circle');
      if (circle) {
        circle.setAttribute('stroke-width', active ? '4' : '2');
        circle.setAttribute('filter', active ? 'drop-shadow(0 0 6px #f0b429)' : 'none');
      }
    });
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">ALLIANCE WARPLAY • SERVER #1821</span>
      <h1>Desert Storm Playbook</h1>
      <p>Interactive 11-building war map, minute-by-minute phase calls, 20+10 role templates &amp; the Final-60s Silo Steal.</p>
    </div>

    <div class="card-flat" style="border-left:3px solid var(--success);margin-bottom:14px;">
      <div class="row-wrap" style="gap:6px;margin-bottom:6px;">
        <span class="badge badge-success">ZERO PERMANENT TROOP LOSS</span>
        <span class="badge badge-ur mono">30 MIN MATCH</span>
        <span class="badge badge-muted mono">20 STARTERS + 10 SUBS</span>
      </div>
      <div class="text-xs text-muted">
        <strong>Win Rule:</strong> ${ds.overview.winCondition} Free Teleport recharges every 2 minutes (faster with Science Centers).
      </div>
    </div>

    <!-- Interactive SVG Battlefield Map -->
    <div class="card">
      <div class="row-between" style="margin-bottom:8px;">
        <strong style="font-family:var(--font-display);text-transform:uppercase;">Tactical War Map (Tap Any Node)</strong>
        <span class="text-xs text-accent mono">11 OBJECTIVES</span>
      </div>

      <div class="svg-frame">
        <svg id="dsMapSvg" viewBox="0 0 400 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Desert Storm Interactive Map">
          <rect x="0" y="0" width="400" height="245" rx="10" fill="#0d131f" />
          <rect x="8" y="88" width="26" height="68" rx="5" fill="rgba(56,189,248,0.16)" stroke="#38bdf8" stroke-dasharray="3 2" />
          <text x="21" y="125" fill="#38bdf8" font-size="8.5" font-weight="800" text-anchor="middle" transform="rotate(-90 21 125)">ALLY SPAWN</text>

          <rect x="366" y="88" width="26" height="68" rx="5" fill="rgba(244,63,94,0.16)" stroke="#f43f5e" stroke-dasharray="3 2" />
          <text x="379" y="125" fill="#fb7185" font-size="8.5" font-weight="800" text-anchor="middle" transform="rotate(90 379 125)">ENEMY SPAWN</text>

          <rect x="160" y="22" width="80" height="200" rx="12" fill="rgba(240,180,41,0.07)" stroke="#f0b429" stroke-dasharray="4 3" />
          <text x="200" y="15" fill="#f0b429" font-size="8.5" font-weight="800" text-anchor="middle">CENTER (OPENS 10:00)</text>

          <line x1="75" y1="70" x2="200" y2="55" stroke="#2a3950" stroke-width="1.5" />
          <line x1="110" y1="120" x2="200" y2="120" stroke="#2a3950" stroke-width="1.5" />
          <line x1="75" y1="170" x2="200" y2="185" stroke="#2a3950" stroke-width="1.5" />
          <line x1="325" y1="70" x2="200" y2="55" stroke="#2a3950" stroke-width="1.5" />
          <line x1="290" y1="120" x2="200" y2="120" stroke="#2a3950" stroke-width="1.5" />
          <line x1="325" y1="170" x2="200" y2="185" stroke="#2a3950" stroke-width="1.5" />

          ${ds.buildings.map((b) => {
            const isSilo = b.id === 'C1';
            const isCenter = b.zone === 'Center';
            const fill = isSilo ? '#78350f' : isCenter ? '#312e81' : b.name.includes('Hospital') ? '#064e3b' : b.name.includes('Refinery') ? '#1e293b' : '#172554';
            const stroke = isSilo ? '#f0b429' : isCenter ? '#a855f7' : b.name.includes('Hospital') ? '#22c55e' : '#38bdf8';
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

      <div class="dl-bar">
        <span class="text-xs text-muted">Share this map with Server #1821 alliance chat</span>
        <div class="row-wrap">
          <button class="btn btn-primary btn-sm" id="dlDsPng">${ico.download} Download PNG</button>
          <button class="btn btn-secondary btn-sm" id="dlDsSvg">SVG</button>
        </div>
      </div>

      <div id="dsBuildingDetail" class="mt-12"></div>
    </div>

    <h2 class="section-title"><span class="st-text">3-Phase Winning Playbook</span></h2>
    <div class="stack">
      ${ds.phases.map((p) => `
        <div class="card-flat" style="border-left:3px solid var(--${p.color === 'cyan' ? 'info' : p.color === 'amber' ? 'gold' : 'danger'});">
          <div class="row-between">
            <strong style="font-family:var(--font-display);text-transform:uppercase;">${p.title}</strong>
            <span class="badge badge-muted mono">${p.time}</span>
          </div>
          <ul class="text-sm text-muted" style="padding-left:18px;margin:8px 0 0;">
            ${p.steps.map((s) => `<li style="margin-bottom:5px;">${s}</li>`).join('')}
          </ul>
        </div>
      `).join('')}
    </div>

    <h2 class="section-title"><span class="st-text">20-Starter Alliance Role Assignments</span></h2>
    <div class="grid-2">
      ${ds.roles.map((r) => `
        <div class="card-flat">
          <strong class="text-sm text-accent" style="font-family:var(--font-display);text-transform:uppercase;">${r.role}</strong>
          <p class="text-xs text-muted mt-8 mb-0">${r.job}</p>
        </div>
      `).join('')}
    </div>

    <h2 class="section-title"><span class="st-text">Critical Mistakes to Avoid</span></h2>
    <div class="card">
      <div class="stack" style="gap:7px;">
        ${ds.mistakes.map((m, i) => `<div class="card-subtle text-xs"><strong class="text-danger mono">0${i + 1}</strong> — ${m}</div>`).join('')}
      </div>
    </div>
  `;

  container.querySelectorAll('.map-node').forEach((node) => {
    node.addEventListener('click', () => {
      selectedId = node.dataset.bid;
      renderInspector();
    });
  });

  const mapSvg = container.querySelector('#dsMapSvg');
  container.querySelector('#dlDsPng').addEventListener('click', () => {
    window.LW.exporter.downloadPng(mapSvg, 's1821-desert-storm-map', 'Desert Storm Tactical Map', '11 Objectives • Center Shields Drop at 10:00');
  });
  container.querySelector('#dlDsSvg').addEventListener('click', () => {
    window.LW.exporter.downloadSvg(mapSvg, 's1821-desert-storm-map', 'Desert Storm Tactical Map', '11 Objectives • Center Shields Drop at 10:00');
  });

  renderInspector();
};
