window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.desertStorm = function (container) {
  const ds = window.LW.data.DESERT_STORM;
  const ico = window.LW.icons;
  const STORAGE_KEY = 'lw_ds_map_s1821_v1';

  const TEAM_COLORS = {
    gold: { label: 'Center Whales', bg: '#f59e0b', border: '#fef08a', text: '#0b0f17' },
    blue: { label: 'Left Squad', bg: '#0ea5e9', border: '#bae6fd', text: '#ffffff' },
    green: { label: 'Hospital / Support', bg: '#16a34a', border: '#bbf7d0', text: '#ffffff' },
    red: { label: 'Right Squad', bg: '#e11d48', border: '#fecdd3', text: '#ffffff' }
  };

  function makeDefaultPlan() {
    const assignments = {};
    ds.buildings.forEach((b) => {
      assignments[b.id] = { names: '', team: b.defaultTeam };
    });
    return {
      title: 'SERVER #1821 — DESERT STORM TEAM A',
      matchTime: 'FRIDAY 14:00 ST',
      subs: '',
      callout: '0-10m: Lock Oil Refineries (+50/s) & Hospitals • 10m+: Whales take Silo (+80/s)',
      assignments
    };
  }

  let plan;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    plan = raw ? JSON.parse(raw) : makeDefaultPlan();
    ds.buildings.forEach((b) => {
      if (!plan.assignments[b.id]) plan.assignments[b.id] = { names: '', team: b.defaultTeam };
    });
  } catch (e) {
    plan = makeDefaultPlan();
  }

  let selectedId = 'C1';

  function savePlan() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(plan)); } catch (e) {}
  }

  // ---------- High-Resolution Decorated Desert Storm Canyon Map Renderer ----------
  function drawMap(canvas) {
    const W = 1200;
    const H = 1340;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const mapTop = 126;
    const mapH = 1090;
    const mapBot = mapTop + mapH;

    // 1. Rich Warm Desert Canyon Terrain Background (faithful to real Desert Storm map)
    const sandGrad = ctx.createRadialGradient(W * 0.5, mapTop + mapH * 0.48, 80, W * 0.5, mapTop + mapH * 0.5, 820);
    sandGrad.addColorStop(0, '#e5a96f');
    sandGrad.addColorStop(0.45, '#cf884d');
    sandGrad.addColorStop(0.85, '#9d5b2d');
    sandGrad.addColorStop(1, '#613317');
    ctx.fillStyle = sandGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle canyon dune waves & tactical contour curves
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 232, 198, 0.14)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      const yy = mapTop + 90 + i * 135;
      ctx.moveTo(0, yy);
      ctx.bezierCurveTo(W * 0.3, yy - 45, W * 0.7, yy + 45, W, yy - 15);
      ctx.stroke();
    }
    ctx.restore();

    // Rocky Canyon Ridges on Top & Bottom Corners (like original screenshot!)
    function drawCliff(points, fill) {
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    drawCliff([[0, mapTop], [240, mapTop], [160, mapTop + 120], [50, mapTop + 210], [0, mapTop + 260]], 'rgba(72, 32, 14, 0.55)');
    drawCliff([[W, mapTop], [W - 240, mapTop], [W - 150, mapTop + 130], [W - 45, mapTop + 220], [W, mapTop + 260]], 'rgba(72, 32, 14, 0.55)');
    drawCliff([[0, mapBot], [260, mapBot], [170, mapBot - 110], [40, mapBot - 200], [0, mapBot - 240]], 'rgba(65, 28, 12, 0.55)');
    drawCliff([[W, mapBot], [W - 260, mapBot], [W - 165, mapBot - 110], [W - 45, mapBot - 190], [W, mapBot - 240]], 'rgba(65, 28, 12, 0.55)');

    // Tactical subtle grid overlay
    ctx.strokeStyle = 'rgba(30, 20, 12, 0.08)';
    ctx.lineWidth = 1.5;
    for (let gx = 100; gx < W; gx += 100) {
      ctx.beginPath(); ctx.moveTo(gx, mapTop); ctx.lineTo(gx, mapBot); ctx.stroke();
    }
    for (let gy = mapTop + 100; gy < mapBot; gy += 100) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
    }

    // Center 10-Minute Shield Zone Halo
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 224, 130, 0.5)';
    ctx.fillStyle = 'rgba(30, 22, 15, 0.16)';
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 8]);
    roundRect(ctx, W * 0.365, mapTop + 110, W * 0.27, mapH - 220, 28);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#fef08a';
    ctx.font = '800 18px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CENTER ZONE • SHIELDS DROP AT 10:00', W * 0.5, mapTop + 140);
    ctx.restore();

    // Ally Blue Spawn Zone (Left Edge, like uploaded map!)
    ctx.save();
    roundRect(ctx, 14, mapTop + mapH * 0.38, 42, 230, 14);
    ctx.fillStyle = 'rgba(14, 165, 233, 0.88)';
    ctx.fill();
    ctx.strokeStyle = '#e0f2fe';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.translate(35, mapTop + mapH * 0.38 + 115);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 17px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ALLY SPAWN', 0, 6);
    ctx.restore();

    // Enemy Red Spawn Zone (Right Edge)
    ctx.save();
    roundRect(ctx, W - 56, mapTop + mapH * 0.38, 42, 230, 14);
    ctx.fillStyle = 'rgba(225, 29, 72, 0.85)';
    ctx.fill();
    ctx.strokeStyle = '#fecdd3';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.translate(W - 35, mapTop + mapH * 0.38 + 115);
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 17px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ENEMY SPAWN', 0, 6);
    ctx.restore();

    // Faint tactical connecting roads between buildings
    const pos = (b) => ({ x: b.rx * W, y: mapTop + b.ry * mapH });
    const byId = {};
    ds.buildings.forEach((b) => { byId[b.id] = pos(b); });
    const links = [
      ['NW1', 'C2'], ['W1', 'C2'], ['W1', 'C1'], ['W2', 'C1'], ['SW1', 'C3'],
      ['NE1', 'C2'], ['E1', 'C2'], ['E1', 'C1'], ['E2', 'C1'], ['SE1', 'C3'],
      ['C2', 'C1'], ['C1', 'C3']
    ];
    ctx.strokeStyle = 'rgba(58, 30, 14, 0.25)';
    ctx.lineWidth = 4;
    links.forEach(([a, b]) => {
      ctx.beginPath();
      ctx.moveTo(byId[a].x, byId[a].y);
      ctx.lineTo(byId[b].x, byId[b].y);
      ctx.stroke();
    });

    // 2. Draw ALL 11 Decorated Buildings + Rates + Live Assigned Player Names!
    ds.buildings.forEach((b) => {
      const p = byId[b.id];
      const assign = plan.assignments[b.id] || { names: '', team: b.defaultTeam };
      const tc = TEAM_COLORS[assign.team] || TEAM_COLORS.gold;
      const isSelected = b.id === selectedId;
      const isSilo = b.kind === 'silo';
      const r = isSilo ? 56 : b.kind === 'refinery' ? 44 : 40;

      // Ground drop shadow
      ctx.beginPath();
      ctx.ellipse(p.x, p.y + r * 0.52, r * 1.15, r * 0.55, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(32, 16, 6, 0.42)';
      ctx.fill();

      // Selection pulse ring
      if (isSelected) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, r + 12, 0, Math.PI * 2);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.stroke();
      }

      // Metallic Fortress Base Plate
      const bGrad = ctx.createLinearGradient(p.x - r, p.y - r, p.x + r, p.y + r);
      if (isSilo) {
        bGrad.addColorStop(0, '#fef08a');
        bGrad.addColorStop(0.5, '#d97706');
        bGrad.addColorStop(1, '#78350f');
      } else if (b.kind === 'refinery') {
        bGrad.addColorStop(0, '#6ee7b7');
        bGrad.addColorStop(0.5, '#059669');
        bGrad.addColorStop(1, '#064e3b');
      } else if (b.kind === 'hospital') {
        bGrad.addColorStop(0, '#fde68a');
        bGrad.addColorStop(0.5, '#ca8a04');
        bGrad.addColorStop(1, '#451a03');
      } else if (b.kind === 'tech' || b.kind === 'arsenal') {
        bGrad.addColorStop(0, '#c4b5fd');
        bGrad.addColorStop(0.5, '#6d28d9');
        bGrad.addColorStop(1, '#2e1065');
      } else {
        bGrad.addColorStop(0, '#7dd3fc');
        bGrad.addColorStop(0.5, '#0284c7');
        bGrad.addColorStop(1, '#0c4a6e');
      }

      // Draw Octagonal Base
      drawOctagon(ctx, p.x, p.y, r);
      ctx.fillStyle = bGrad;
      ctx.fill();
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = '#1e1b18';
      ctx.stroke();

      // Inner dark metallic core
      drawOctagon(ctx, p.x, p.y, r * 0.72);
      ctx.fillStyle = '#1d2233';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.35)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Building Type Vector Glyph inside
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 3;
      if (isSilo) {
        // Nuclear Silo Dome & Ring
        ctx.beginPath(); ctx.arc(p.x, p.y, 18, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, Math.PI * 2); ctx.fillStyle = '#facc15'; ctx.fill();
      } else if (b.kind === 'refinery') {
        // Twin Oil Silos
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(p.x - 16, p.y - 12, 13, 24);
        ctx.fillRect(p.x + 3, p.y - 16, 13, 28);
      } else if (b.kind === 'hospital') {
        // Medical Cross
        ctx.fillStyle = '#4ade80';
        ctx.fillRect(p.x - 5, p.y - 15, 10, 30);
        ctx.fillRect(p.x - 15, p.y - 5, 30, 10);
      } else if (b.kind === 'tech') {
        // Radar Dish
        ctx.beginPath(); ctx.arc(p.x, p.y, 14, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(p.x, p.y + 12); ctx.lineTo(p.x, p.y - 10); ctx.stroke();
      } else if (b.kind === 'arsenal') {
        // Factory Blocks
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(p.x - 16, p.y - 6, 32, 18);
        ctx.fillRect(p.x - 12, p.y - 16, 8, 12);
        ctx.fillRect(p.x + 4, p.y - 16, 8, 12);
      } else {
        // Info Tower
        ctx.beginPath();
        ctx.moveTo(p.x, p.y - 16);
        ctx.lineTo(p.x + 12, p.y + 12);
        ctx.lineTo(p.x - 12, p.y + 12);
        ctx.closePath();
        ctx.fillStyle = '#38bdf8';
        ctx.fill();
      }

      // Building Label + Rate Pill above/below icon
      const labelW = isSilo ? 196 : 162;
      const labelY = p.y + r + 8;
      roundRect(ctx, p.x - labelW / 2, labelY, labelW, 30, 8);
      ctx.fillStyle = 'rgba(20, 23, 38, 0.92)';
      ctx.fill();
      ctx.strokeStyle = isSilo ? '#facc15' : 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = '800 14.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${b.code}  ${b.rate}`, p.x, labelY + 20);

      // Shield tag for Center 3 buildings
      if (b.zone === 'Center') {
        roundRect(ctx, p.x - 62, p.y - r - 28, 124, 22, 11);
        ctx.fillStyle = '#f59e0b';
        ctx.fill();
        ctx.fillStyle = '#181c30';
        ctx.font = '900 12px "JetBrains Mono", monospace';
        ctx.fillText('10:00 SHIELD', p.x, p.y - r - 13);
      }

      // LIVE ASSIGNED PLAYER NAME PLATE!
      const rawNames = (assign.names || '').trim();
      const plateY = labelY + 35;
      if (rawNames) {
        const lines = wrapNames(ctx, rawNames, 195);
        const plateH = 14 + lines.length * 22;
        const plateW = Math.min(220, Math.max(144, maxLineWidth(ctx, lines) + 28));
        roundRect(ctx, p.x - plateW / 2, plateY, plateW, plateH, 10);
        ctx.fillStyle = tc.bg;
        ctx.fill();
        ctx.strokeStyle = tc.border;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = tc.text;
        ctx.font = '800 16px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.textAlign = 'center';
        lines.forEach((ln, idx) => {
          ctx.fillText(ln, p.x, plateY + 22 + idx * 22);
        });
      } else {
        roundRect(ctx, p.x - 66, plateY, 132, 24, 12);
        ctx.fillStyle = 'rgba(24, 28, 48, 0.56)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '700 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('+ Tap to assign', p.x, plateY + 16);
      }
    });

    // 3. Decorated Top Header Banner (Indigo + Gold War Header)
    const headGrad = ctx.createLinearGradient(0, 0, W, 0);
    headGrad.addColorStop(0, '#1b1e32');
    headGrad.addColorStop(0.5, '#272c4a');
    headGrad.addColorStop(1, '#1b1e32');
    ctx.fillStyle = headGrad;
    ctx.fillRect(0, 0, W, mapTop);

    ctx.fillStyle = '#f97316';
    ctx.fillRect(0, mapTop - 5, W, 5);

    ctx.fillStyle = '#fdba74';
    ctx.font = '800 17px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`WARZONE #1821  •  ${(plan.matchTime || 'DESERT STORM').toUpperCase()}`, 34, 42);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 34px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText((plan.title || 'DESERT STORM BATTLE PLAN').toUpperCase(), 34, 88);

    // Legend Pills Top Right
    const leg = [
      { l: 'CENTER', c: '#f59e0b' },
      { l: 'LEFT', c: '#0ea5e9' },
      { l: 'HOSP', c: '#16a34a' },
      { l: 'RIGHT', c: '#e11d48' }
    ];
    leg.forEach((item, idx) => {
      const lx = W - 360 + idx * 86;
      roundRect(ctx, lx, 36, 78, 30, 15);
      ctx.fillStyle = item.c;
      ctx.fill();
      ctx.fillStyle = item.c === '#f59e0b' ? '#181c30' : '#ffffff';
      ctx.font = '900 13px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(item.l, lx + 39, 56);
    });

    // 4. Decorated Bottom Tactical Bar (Subs & Strategy Callout)
    ctx.fillStyle = '#1b1e32';
    ctx.fillRect(0, mapBot, W, H - mapBot);
    ctx.fillStyle = '#f97316';
    ctx.fillRect(0, mapBot, W, 4);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#facc15';
    ctx.font = '800 17px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(`CALLOUT:  ${plan.callout || 'Hold Refineries (+50/s) & Hospitals • Swarm Silo (+80/s) at 10:00'}`, 34, mapBot + 42);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 16px "Plus Jakarta Sans", system-ui, sans-serif';
    const subsText = plan.subs && plan.subs.trim() ? `SUBSTITUTES / RESERVES:  ${plan.subs.trim()}` : 'SERVER #1821 COMMAND HQ  •  LAST WAR: SURVIVAL';
    ctx.fillText(subsText, 34, mapBot + 82);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#fdba74';
    ctx.font = '800 15px "JetBrains Mono", monospace';
    ctx.fillText('WARZONE #1821', W - 34, mapBot + 82);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function drawOctagon(ctx, cx, cy, r) {
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const ang = (Math.PI / 4) * i + Math.PI / 8;
      const x = cx + r * Math.cos(ang);
      const y = cy + r * Math.sin(ang);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
  }

  function wrapNames(ctx, text, maxW) {
    ctx.font = '800 16px "Plus Jakarta Sans", system-ui, sans-serif';
    const tokens = text.split(/[,/\n]+/).map((s) => s.trim()).filter(Boolean);
    const lines = [];
    let current = '';
    tokens.forEach((tok) => {
      const candidate = current ? `${current}, ${tok}` : tok;
      if (ctx.measureText(candidate).width <= maxW) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = tok;
      }
    });
    if (current) lines.push(current);
    return lines.slice(0, 3);
  }

  function maxLineWidth(ctx, lines) {
    ctx.font = '800 16px "Plus Jakarta Sans", system-ui, sans-serif';
    return Math.max(...lines.map((l) => ctx.measureText(l).width), 80);
  }

  function redraw() {
    savePlan();
    const canvas = container.querySelector('#dsMapCanvas');
    if (canvas) drawMap(canvas);
  }

  function renderSelectedEditor() {
    const b = ds.buildings.find((x) => x.id === selectedId) || ds.buildings[5];
    const assign = plan.assignments[b.id];
    const box = container.querySelector('#dsSelectedEditor');

    box.innerHTML = `
      <div class="row-between">
        <div>
          <span class="badge ${b.zone === 'Center' ? 'badge-ur' : 'badge-muted'}">${b.code} • ${b.rate} • ${b.shield}</span>
          <h3 style="margin:5px 0 2px;font-size:1.06rem;">${b.name}</h3>
        </div>
        <span class="badge ${b.priority.startsWith('CRITICAL') ? 'badge-danger' : 'badge-warn'}">${b.priority}</span>
      </div>
      <p class="text-xs text-muted mt-8 mb-0">${b.effect} <strong>Tip:</strong> ${b.tip}</p>

      <div class="grid-2 mt-12" style="gap:9px;">
        <div class="form-group">
          <label for="selNamesInput">Assigned Players (comma separated)</label>
          <input id="selNamesInput" type="text" class="input" placeholder="e.g. Mustafa, Titan, Zeus" value="${(assign.names || '').replace(/"/g, '&quot;')}" />
        </div>
        <div class="form-group">
          <label for="selTeamSelect">Squad Color Tag</label>
          <select id="selTeamSelect" class="select">
            ${Object.entries(TEAM_COLORS).map(([k, v]) => `<option value="${k}" ${assign.team === k ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>
        </div>
      </div>
    `;

    box.querySelector('#selNamesInput').addEventListener('input', (e) => {
      plan.assignments[b.id].names = e.target.value;
      const listInput = container.querySelector(`[data-quick-name="${b.id}"]`);
      if (listInput) listInput.value = e.target.value;
      redraw();
    });
    box.querySelector('#selTeamSelect').addEventListener('change', (e) => {
      plan.assignments[b.id].team = e.target.value;
      redraw();
    });
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">WARZONE #1821 BATTLE PLANNER</span>
      <h1>Desert Storm Map Designer</h1>
      <p>Tap any building on the decorated 11-node canyon map to assign player names, customize your alliance title, and download as an HD JPEG!</p>
    </div>

    <!-- Map Live Canvas + Download -->
    <div class="card">
      <div class="grid-2" style="gap:9px;margin-bottom:12px;">
        <div class="form-group">
          <label for="dsTitle">Alliance / Team Title</label>
          <input id="dsTitle" class="input" value="${plan.title.replace(/"/g, '&quot;')}" />
        </div>
        <div class="form-group">
          <label for="dsTime">Match Time (Server Time)</label>
          <input id="dsTime" class="input" value="${plan.matchTime.replace(/"/g, '&quot;')}" />
        </div>
      </div>

      <div class="ds-canvas-wrap">
        <canvas id="dsMapCanvas" aria-label="Interactive Decorated Desert Storm Battle Map"></canvas>
      </div>

      <div class="dl-bar">
        <div class="row-wrap" style="width:100%;">
          <button class="btn btn-primary" id="dlDsMapJpg" style="flex:1;">${ico.download} Download Battle Map (HD JPEG)</button>
          <button class="btn btn-secondary btn-sm" id="sampleNamesBtn">Auto-Fill Sample</button>
          <button class="btn btn-secondary btn-sm" id="clearNamesBtn">Clear</button>
        </div>
      </div>

      <!-- Focused Building Editor -->
      <div id="dsSelectedEditor" class="card-subtle mt-12"></div>

      <!-- Subs & Strategy Note -->
      <div class="grid-2 mt-12" style="gap:9px;">
        <div class="form-group">
          <label for="dsSubs">Substitutes / Reserves (Shown on Map Footer)</label>
          <input id="dsSubs" class="input" placeholder="e.g. Nova, Rex, Shadow, Blaze" value="${(plan.subs || '').replace(/"/g, '&quot;')}" />
        </div>
        <div class="form-group">
          <label for="dsCallout">Strategy Callout Banner</label>
          <input id="dsCallout" class="input" value="${(plan.callout || '').replace(/"/g, '&quot;')}" />
        </div>
      </div>
    </div>

    <!-- Quick Mobile List to Assign All 11 Buildings Fast -->
    <h2 class="section-title"><span class="st-text">Quick Assign All 11 Buildings</span> <small>AUTO-SAVED</small></h2>
    <div class="card">
      <div class="stack" style="gap:8px;">
        ${ds.buildings.map((b) => `
          <div class="card-subtle" style="padding:9px 11px;">
            <div class="row-between" style="margin-bottom:5px;">
              <strong class="text-sm">${b.name} <span class="badge badge-ur mono" style="margin-left:4px;">${b.rate}</span></strong>
              <span class="text-xs text-muted">${b.shield}</span>
            </div>
            <input type="text" class="input" data-quick-name="${b.id}" placeholder="Enter player names for ${b.code}..." value="${(plan.assignments[b.id].names || '').replace(/"/g, '&quot;')}" />
          </div>
        `).join('')}
      </div>
    </div>

    <!-- 3-Phase Winning Playbook -->
    <h2 class="section-title"><span class="st-text">3-Phase Winning Playbook</span></h2>
    <div class="stack">
      ${ds.phases.map((p) => `
        <div class="card-flat" style="border-left:4px solid var(--${p.color === 'cyan' ? 'info' : p.color === 'amber' ? 'accent' : 'danger'});">
          <div class="row-between">
            <strong>${p.title}</strong>
            <span class="badge badge-muted mono">${p.time}</span>
          </div>
          <ul class="text-sm text-muted" style="padding-left:18px;margin:8px 0 0;">
            ${p.steps.map((s) => `<li style="margin-bottom:4px;">${s}</li>`).join('')}
          </ul>
        </div>
      `).join('')}
    </div>
  `;

  // Wire canvas tap-to-select building
  const canvas = container.querySelector('#dsMapCanvas');
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const cx = ((e.clientX - rect.left) / rect.width) * 1200;
    const cy = ((e.clientY - rect.top) / rect.height) * 1340;
    const mapTop = 126;
    const mapH = 1090;

    let closest = null;
    let bestDist = 110;
    ds.buildings.forEach((b) => {
      const bx = b.rx * 1200;
      const by = mapTop + b.ry * mapH;
      const d = Math.hypot(cx - bx, cy - by);
      if (d < bestDist) { bestDist = d; closest = b; }
    });

    if (closest) {
      selectedId = closest.id;
      renderSelectedEditor();
      redraw();
      container.querySelector('#dsSelectedEditor').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });

  // Wire global header/footer fields
  container.querySelector('#dsTitle').addEventListener('input', (e) => { plan.title = e.target.value; redraw(); });
  container.querySelector('#dsTime').addEventListener('input', (e) => { plan.matchTime = e.target.value; redraw(); });
  container.querySelector('#dsSubs').addEventListener('input', (e) => { plan.subs = e.target.value; redraw(); });
  container.querySelector('#dsCallout').addEventListener('input', (e) => { plan.callout = e.target.value; redraw(); });

  // Wire quick list inputs
  container.querySelectorAll('[data-quick-name]').forEach((inp) => {
    inp.addEventListener('input', (e) => {
      const id = e.target.dataset.quickName;
      plan.assignments[id].names = e.target.value;
      if (id === selectedId) {
        const selInp = container.querySelector('#selNamesInput');
        if (selInp) selInp.value = e.target.value;
      }
      redraw();
    });
  });

  // Sample & Clear buttons
  container.querySelector('#sampleNamesBtn').addEventListener('click', () => {
    const demo = {
      C1: 'Mustafa, Zeus, Titan',
      C2: 'Viper, Raven',
      C3: 'Kratos, Fury',
      W1: 'Ghost, Blade',
      W2: 'Nova, Ace',
      SW1: 'Pulse, Hawk',
      NW1: 'Scout',
      E2: 'Shadow, Storm',
      E1: 'Echo, Rex',
      NE1: 'Blaze',
      SE1: 'Spark'
    };
    Object.entries(demo).forEach(([k, v]) => {
      plan.assignments[k].names = v;
      const el = container.querySelector(`[data-quick-name="${k}"]`);
      if (el) el.value = v;
    });
    plan.subs = 'Kai, Orion, Wolf, Frost, Vega';
    container.querySelector('#dsSubs').value = plan.subs;
    renderSelectedEditor();
    redraw();
    window.LW.toast('Sample S1821 roster filled — edit any names!');
  });

  container.querySelector('#clearNamesBtn').addEventListener('click', () => {
    ds.buildings.forEach((b) => {
      plan.assignments[b.id].names = '';
      const el = container.querySelector(`[data-quick-name="${b.id}"]`);
      if (el) el.value = '';
    });
    plan.subs = '';
    container.querySelector('#dsSubs').value = '';
    renderSelectedEditor();
    redraw();
    window.LW.toast('Cleared all map names');
  });

  // Download HD JPEG directly from canvas (with selection ring temporarily hidden!)
  container.querySelector('#dlDsMapJpg').addEventListener('click', () => {
    const prevSel = selectedId;
    selectedId = null;
    drawMap(canvas);
    canvas.toBlob((blob) => {
      selectedId = prevSel;
      drawMap(canvas);
      if (!blob) return;
      const slug = (plan.title || 's1821-desert-storm').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40);
      window.LW.exporter.triggerBlobDownload(blob, `${slug}-map.jpg`);
      window.LW.toast('Downloaded decorated Desert Storm Map (HD JPEG)!');
    }, 'image/jpeg', 0.96);
  });

  renderSelectedEditor();
  redraw();
};
