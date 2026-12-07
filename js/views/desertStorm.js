window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.desertStorm = function (container) {
  const ds = window.LW.data.DESERT_STORM;
  const ico = window.LW.icons;
  const STORAGE_KEY = 'lw_ds_planner_s1821_v2';

  const TEAM_COLORS = {
    gold: { label: 'Center Whales', bg: '#f59e0b', border: '#fef08a', text: '#0b0f17' },
    blue: { label: 'Left Flank', bg: '#0ea5e9', border: '#bae6fd', text: '#ffffff' },
    green: { label: 'Hospital / Support', bg: '#16a34a', border: '#bbf7d0', text: '#ffffff' },
    red: { label: 'Right Flank', bg: '#e11d48', border: '#fecdd3', text: '#ffffff' }
  };

  const MAP_THEMES = {
    canyon: { name: 'Golden Canyon', c0: '#e8aa6c', c1: '#cc7f43', c2: '#9a5225', c3: '#5a2b12', head: '#1c1f33', accent: '#f97316' },
    night: { name: 'Night Ops HUD', c0: '#1e2b45', c1: '#152036', c2: '#0f172a', c3: '#090e1a', head: '#0f1424', accent: '#38bdf8' },
    ember: { name: 'Ember War Room', c0: '#d97742', c1: '#a84423', c2: '#6e2314', c3: '#38100a', head: '#21131a', accent: '#fb923c' }
  };

  function makeTeamPlan(label) {
    const assignments = {};
    ds.buildings.forEach((b) => { assignments[b.id] = { names: '', team: b.defaultTeam }; });
    return {
      title: `SERVER #1821 — DESERT STORM ${label}`,
      matchTime: 'FRIDAY 14:00 ST',
      theme: 'canyon',
      showRoutes: true,
      rosterText: '',
      subs: '',
      callout: '0-10m: Lock Oil Refineries (+50/s) & Science Hub • 10m+: Whales take Silo (+80/s) & Arsenal',
      assignments
    };
  }

  let store;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    store = raw ? JSON.parse(raw) : { activeTeam: 'A', A: makeTeamPlan('TEAM A'), B: makeTeamPlan('TEAM B') };
    ['A', 'B'].forEach((k) => {
      if (!store[k]) store[k] = makeTeamPlan(`TEAM ${k}`);
      ds.buildings.forEach((b) => {
        if (!store[k].assignments[b.id]) store[k].assignments[b.id] = { names: '', team: b.defaultTeam };
      });
    });
  } catch (e) {
    store = { activeTeam: 'A', A: makeTeamPlan('TEAM A'), B: makeTeamPlan('TEAM B') };
  }

  let selectedId = 'C1';
  const getPlan = () => store[store.activeTeam];
  const saveStore = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) {} };

  // Preload all 7 real 3D transparent building sprites!
  const loadedSprites = {};
  Object.entries(ds.sprites).forEach(([kind, src]) => {
    const img = new Image();
    img.onload = () => {
      loadedSprites[kind] = img;
      const c = container.querySelector('#dsMapCanvas');
      if (c) drawMap(c);
    };
    img.src = src;
  });

  function parseNames(str) {
    return (str || '').split(/[,;\n]+/).map((s) => s.trim()).filter(Boolean);
  }

  function getAllAssignedMap() {
    const plan = getPlan();
    const map = {};
    ds.buildings.forEach((b) => {
      parseNames(plan.assignments[b.id]?.names).forEach((name) => {
        const key = name.toLowerCase();
        if (!map[key]) map[key] = [];
        map[key].push(b.code);
      });
    });
    return map;
  }

  // ---------- High-Res Decorated Desert Storm Battle Map Renderer (1200 x 1360) ----------
  function drawMap(canvas) {
    const plan = getPlan();
    const th = MAP_THEMES[plan.theme] || MAP_THEMES.canyon;
    const W = 1200;
    const H = 1360;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const mapTop = 128;
    const mapH = 1106;
    const mapBot = mapTop + mapH;

    // 1. Decorated Terrain Backdrop
    const bgGrad = ctx.createRadialGradient(W * 0.5, mapTop + mapH * 0.48, 70, W * 0.5, mapTop + mapH * 0.5, 840);
    bgGrad.addColorStop(0, th.c0);
    bgGrad.addColorStop(0.45, th.c1);
    bgGrad.addColorStop(0.85, th.c2);
    bgGrad.addColorStop(1, th.c3);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Topographic sand contour waves
    ctx.save();
    ctx.strokeStyle = plan.theme === 'night' ? 'rgba(56, 189, 248, 0.1)' : 'rgba(255, 236, 204, 0.15)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      const yy = mapTop + 85 + i * 136;
      ctx.moveTo(0, yy);
      ctx.bezierCurveTo(W * 0.28, yy - 46, W * 0.72, yy + 46, W, yy - 14);
      ctx.stroke();
    }
    ctx.restore();

    // Corner Canyon Ridges
    function drawCliff(pts, col) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      ctx.closePath();
      ctx.fillStyle = col;
      ctx.fill();
    }
    const cliffCol = plan.theme === 'night' ? 'rgba(7, 11, 22, 0.55)' : 'rgba(66, 28, 12, 0.48)';
    drawCliff([[0, mapTop], [235, mapTop], [150, mapTop + 110], [45, mapTop + 205], [0, mapTop + 255]], cliffCol);
    drawCliff([[W, mapTop], [W - 235, mapTop], [W - 145, mapTop + 115], [W - 45, mapTop + 205], [W, mapTop + 255]], cliffCol);
    drawCliff([[0, mapBot], [250, mapBot], [160, mapBot - 105], [40, mapBot - 195], [0, mapBot - 235]], cliffCol);
    drawCliff([[W, mapBot], [W - 250, mapBot], [W - 160, mapBot - 105], [W - 40, mapBot - 195], [W, mapBot - 235]], cliffCol);

    // Subtle Sector Grid
    ctx.strokeStyle = plan.theme === 'night' ? 'rgba(148, 163, 184, 0.08)' : 'rgba(30, 18, 10, 0.07)';
    ctx.lineWidth = 1.5;
    for (let gx = 100; gx < W; gx += 100) { ctx.beginPath(); ctx.moveTo(gx, mapTop); ctx.lineTo(gx, mapBot); ctx.stroke(); }
    for (let gy = mapTop + 100; gy < mapBot; gy += 100) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke(); }

    // Center 10-Min Shield Zone Frame
    ctx.save();
    ctx.strokeStyle = 'rgba(254, 240, 138, 0.55)';
    ctx.fillStyle = 'rgba(18, 16, 26, 0.18)';
    ctx.lineWidth = 3;
    ctx.setLineDash([12, 8]);
    roundRect(ctx, W * 0.365, mapTop + 92, W * 0.27, mapH - 184, 28);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#fef08a';
    ctx.font = '800 16.5px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('CENTER ZONE • +10m SHIELD DROP', W * 0.5, mapTop + 122);
    ctx.restore();

    // Ally Green/Blue Spawn Zone (Left Edge, like Image 5!)
    ctx.save();
    roundRect(ctx, 12, mapTop + mapH * 0.36, 42, 260, 14);
    ctx.fillStyle = 'rgba(22, 163, 74, 0.88)';
    ctx.fill();
    ctx.strokeStyle = '#bbf7d0';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.translate(33, mapTop + mapH * 0.36 + 130);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 16px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ALLY SPAWN', 0, 6);
    ctx.restore();

    // Enemy Red Spawn Zone (Right Edge)
    ctx.save();
    roundRect(ctx, W - 54, mapTop + mapH * 0.36, 42, 260, 14);
    ctx.fillStyle = 'rgba(225, 29, 72, 0.86)';
    ctx.fill();
    ctx.strokeStyle = '#fecdd3';
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.translate(W - 33, mapTop + mapH * 0.36 + 130);
    ctx.rotate(Math.PI / 2);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 16px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('ENEMY SPAWN', 0, 6);
    ctx.restore();

    const pos = (b) => ({ x: b.rx * W, y: mapTop + b.ry * mapH });
    const byId = {};
    ds.buildings.forEach((b) => { byId[b.id] = pos(b); });

    // Optional Phase 2 Silo Rush Tactical Arrows!
    if (plan.showRoutes) {
      const arrows = [
        ['W1', 'C2'], ['W1', 'C1'], ['W2', 'C1'], ['W2', 'C3'],
        ['E2', 'C1'], ['E1', 'C2'], ['SE1', 'C3']
      ];
      ctx.save();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.45)';
      ctx.lineWidth = 3.5;
      ctx.setLineDash([9, 7]);
      arrows.forEach(([from, to]) => {
        const a = byId[from];
        const b = byId[to];
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len = Math.hypot(dx, dy);
        const sx = a.x + (dx / len) * 62;
        const sy = a.y + (dy / len) * 62;
        const ex = b.x - (dx / len) * 76;
        const ey = b.y - (dy / len) * 76;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(ex, ey);
        ctx.stroke();
        // Arrowhead
        const ang = Math.atan2(ey - sy, ex - sx);
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(254, 240, 138, 0.78)';
        ctx.beginPath();
        ctx.moveTo(ex, ey);
        ctx.lineTo(ex - 13 * Math.cos(ang - 0.45), ey - 13 * Math.sin(ang - 0.45));
        ctx.lineTo(ex - 13 * Math.cos(ang + 0.45), ey - 13 * Math.sin(ang + 0.45));
        ctx.closePath();
        ctx.fill();
        ctx.setLineDash([9, 7]);
      });
      ctx.restore();
    }

    // 2. Draw ALL 11 Real 3D Building Sprites + Badges + Player Name Plates!
    ds.buildings.forEach((b) => {
      const p = byId[b.id];
      const assign = plan.assignments[b.id] || { names: '', team: b.defaultTeam };
      const tc = TEAM_COLORS[assign.team] || TEAM_COLORS.gold;
      const isSelected = b.id === selectedId;
      const isSilo = b.kind === 'silo';
      const sprW = isSilo ? 136 : b.kind === 'refinery' ? 108 : 96;
      const sprH = isSilo ? 96 : 86;

      // Ground glow & shadow under 3D sprite
      ctx.beginPath();
      ctx.ellipse(p.x, p.y + sprH * 0.34, sprW * 0.54, sprH * 0.28, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(18, 10, 4, 0.45)';
      ctx.fill();

      if (isSelected) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, sprW * 0.56, 0, Math.PI * 2);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.stroke();
      }

      // Draw Real Cropped 3D Building Sprite (or fallback badge while loading)
      const spr = loadedSprites[b.kind];
      if (spr) {
        ctx.drawImage(spr, p.x - sprW / 2, p.y - sprH / 2, sprW, sprH);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 38, 0, Math.PI * 2);
        ctx.fillStyle = '#1e2136';
        ctx.fill();
        ctx.strokeStyle = '#f59e0b';
        ctx.lineWidth = 3;
        ctx.stroke();
      }

      // +10m Yellow Shield Pill (top right of Center 3 buildings, just like Image 5!)
      if (b.zone === 'Center') {
        roundRect(ctx, p.x + sprW * 0.14, p.y - sprH * 0.56, 68, 25, 12);
        ctx.fillStyle = '#f59e0b';
        ctx.fill();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#181c30';
        ctx.font = '900 13.5px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('+10m', p.x + sprW * 0.14 + 34, p.y - sprH * 0.56 + 17);
      }

      // Building Name + Rate Pill directly underneath sprite
      const labelText = `${b.code}  ${b.rate}`;
      ctx.font = '800 14px "Plus Jakarta Sans", system-ui, sans-serif';
      const labelW = Math.max(150, ctx.measureText(labelText).width + 26);
      const labelY = p.y + sprH * 0.46;
      roundRect(ctx, p.x - labelW / 2, labelY, labelW, 28, 14);
      ctx.fillStyle = 'rgba(18, 20, 32, 0.94)';
      ctx.fill();
      ctx.strokeStyle = isSilo ? '#facc15' : 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.fillText(labelText, p.x, labelY + 19);

      // LIVE ASSIGNED PLAYER NAME PLATE
      const rawNames = (assign.names || '').trim();
      const plateY = labelY + 33;
      if (rawNames) {
        const lines = wrapNames(ctx, rawNames, 205);
        const plateH = 12 + lines.length * 22;
        const plateW = Math.min(230, Math.max(140, maxLineWidth(ctx, lines) + 28));
        roundRect(ctx, p.x - plateW / 2, plateY, plateW, plateH, 10);
        ctx.fillStyle = tc.bg;
        ctx.fill();
        ctx.strokeStyle = tc.border;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        ctx.fillStyle = tc.text;
        ctx.font = '800 15.5px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.textAlign = 'center';
        lines.forEach((ln, idx) => ctx.fillText(ln, p.x, plateY + 21 + idx * 22));
      } else {
        roundRect(ctx, p.x - 62, plateY, 124, 23, 11);
        ctx.fillStyle = 'rgba(20, 23, 38, 0.56)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '700 12px "Plus Jakarta Sans", system-ui, sans-serif';
        ctx.fillText('+ Tap to assign', p.x, plateY + 15.5);
      }
    });

    // 3. Decorated Top War Banner
    ctx.fillStyle = th.head;
    ctx.fillRect(0, 0, W, mapTop);
    ctx.fillStyle = th.accent;
    ctx.fillRect(0, mapTop - 5, W, 5);

    ctx.fillStyle = '#fdba74';
    ctx.font = '800 16.5px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(`WARZONE #1821  •  TEAM ${store.activeTeam}  •  ${(plan.matchTime || 'DESERT STORM').toUpperCase()}`, 34, 42);

    ctx.fillStyle = '#ffffff';
    ctx.font = '900 32px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText((plan.title || 'DESERT STORM BATTLE PLAN').toUpperCase(), 34, 88);

    // Legend Pills Top Right
    [
      { l: 'CENTER', c: '#f59e0b' },
      { l: 'LEFT', c: '#0ea5e9' },
      { l: 'HOSP', c: '#16a34a' },
      { l: 'RIGHT', c: '#e11d48' }
    ].forEach((item, idx) => {
      const lx = W - 360 + idx * 86;
      roundRect(ctx, lx, 38, 78, 30, 15);
      ctx.fillStyle = item.c;
      ctx.fill();
      ctx.fillStyle = item.c === '#f59e0b' ? '#181c30' : '#ffffff';
      ctx.font = '900 13px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(item.l, lx + 39, 58);
    });

    // 4. Decorated Bottom Tactical Bar
    ctx.fillStyle = th.head;
    ctx.fillRect(0, mapBot, W, H - mapBot);
    ctx.fillStyle = th.accent;
    ctx.fillRect(0, mapBot, W, 4);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#facc15';
    ctx.font = '800 16.5px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(`CALLOUT:  ${plan.callout || 'Hold Refineries (+50/s) & Hospitals • All-in Silo (+80/s) at 10:00'}`, 34, mapBot + 42);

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

  function wrapNames(ctx, text, maxW) {
    ctx.font = '800 15.5px "Plus Jakarta Sans", system-ui, sans-serif';
    const tokens = parseNames(text);
    const lines = [];
    let current = '';
    tokens.forEach((tok) => {
      const candidate = current ? `${current}, ${tok}` : tok;
      if (ctx.measureText(candidate).width <= maxW) current = candidate;
      else { if (current) lines.push(current); current = tok; }
    });
    if (current) lines.push(current);
    return lines.slice(0, 3);
  }

  function maxLineWidth(ctx, lines) {
    ctx.font = '800 15.5px "Plus Jakarta Sans", system-ui, sans-serif';
    return Math.max(...lines.map((l) => ctx.measureText(l).width), 80);
  }

  function redraw() {
    saveStore();
    const c = container.querySelector('#dsMapCanvas');
    if (c) drawMap(c);
    renderRosterBank();
  }

  // ---------- 20-Player Tap-to-Assign Roster Bank ----------
  function renderRosterBank() {
    const plan = getPlan();
    const bankBox = container.querySelector('#dsRosterChips');
    const statEl = container.querySelector('#dsAssignStat');
    if (!bankBox) return;

    const roster = parseNames(plan.rosterText);
    const assignedMap = getAllAssignedMap();
    const selB = ds.buildings.find((x) => x.id === selectedId) || ds.buildings[5];
    const selList = parseNames(plan.assignments[selB.id]?.names).map((n) => n.toLowerCase());

    const assignedCount = roster.filter((r) => assignedMap[r.toLowerCase()]).length;
    if (statEl) statEl.textContent = roster.length ? `${assignedCount} / ${roster.length} ASSIGNED` : 'PASTE 20 NAMES TO TAP-ASSIGN';

    if (!roster.length) {
      bankBox.innerHTML = `<span class="text-xs text-muted">Paste your alliance roster above (comma separated) to tap-assign players to <strong>${selB.name}</strong> in 1 tap!</span>`;
      return;
    }

    bankBox.innerHTML = roster.map((name) => {
      const key = name.toLowerCase();
      const inSelected = selList.includes(key);
      const elsewhere = assignedMap[key] && !inSelected;
      return `
        <button class="roster-chip ${inSelected ? 'in-sel' : elsewhere ? 'assigned' : ''}" data-rname="${name.replace(/"/g, '&quot;')}">
          <span>${inSelected ? '✓ ' : ''}${name}</span>
          ${elsewhere ? `<small>${assignedMap[key][0].split(' ')[0]}</small>` : ''}
        </button>
      `;
    }).join('');

    bankBox.querySelectorAll('.roster-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.rname;
        const curr = parseNames(plan.assignments[selB.id].names);
        const idx = curr.findIndex((n) => n.toLowerCase() === name.toLowerCase());
        if (idx >= 0) curr.splice(idx, 1);
        else curr.push(name);
        const nextVal = curr.join(', ');
        plan.assignments[selB.id].names = nextVal;
        const selInp = container.querySelector('#selNamesInput');
        if (selInp) selInp.value = nextVal;
        const qInp = container.querySelector(`[data-quick-name="${selB.id}"]`);
        if (qInp) qInp.value = nextVal;
        redraw();
      });
    });
  }

  function renderSelectedEditor() {
    const plan = getPlan();
    const b = ds.buildings.find((x) => x.id === selectedId) || ds.buildings[5];
    const assign = plan.assignments[b.id];
    const box = container.querySelector('#dsSelectedEditor');

    box.innerHTML = `
      <div class="row-between">
        <div class="row-wrap" style="gap:10px;">
          <img src="${ds.sprites[b.kind]}" alt="${b.name}" style="width:42px;height:42px;object-fit:contain;background:#2b1a10;border-radius:10px;padding:3px;" />
          <div>
            <span class="badge ${b.zone === 'Center' ? 'badge-ur' : 'badge-muted'}">${b.code} • ${b.rate} • ${b.shield}</span>
            <h3 style="margin:4px 0 0;font-size:1.05rem;">${b.name}</h3>
          </div>
        </div>
        <span class="badge ${b.priority.startsWith('CRITICAL') ? 'badge-danger' : 'badge-warn'}">${b.priority}</span>
      </div>
      <p class="text-xs text-muted mt-8 mb-0">${b.effect} <strong>Tip:</strong> ${b.tip}</p>

      <div class="grid-2 mt-12" style="gap:9px;">
        <div class="form-group">
          <label for="selNamesInput">Players Assigned to ${b.name}</label>
          <input id="selNamesInput" type="text" class="input" placeholder="Tap chips below or type names..." value="${(assign.names || '').replace(/"/g, '&quot;')}" />
        </div>
        <div class="form-group">
          <label for="selTeamSelect">Squad Color Plate</label>
          <select id="selTeamSelect" class="select">
            ${Object.entries(TEAM_COLORS).map(([k, v]) => `<option value="${k}" ${assign.team === k ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="mt-12">
        <div class="row-between" style="margin-bottom:6px;">
          <span class="eyebrow">TAP ROSTER CHIPS TO ASSIGN TO ${b.code}</span>
          <span class="text-xs text-muted mono" id="dsAssignStat"></span>
        </div>
        <div class="row-wrap" id="dsRosterChips" style="gap:6px;"></div>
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
    renderRosterBank();
  }

  function buildCopyText() {
    const plan = getPlan();
    const lines = [
      `=== ${plan.title} ===`,
      `Time: ${plan.matchTime}`,
      ''
    ];
    ds.buildings.forEach((b) => {
      const n = (plan.assignments[b.id]?.names || '').trim();
      if (n) lines.push(`• ${b.name} (${b.rate}): ${n}`);
    });
    if (plan.subs && plan.subs.trim()) lines.push('', `Substitutes: ${plan.subs.trim()}`);
    if (plan.callout && plan.callout.trim()) lines.push(`Strategy: ${plan.callout.trim()}`);
    return lines.join('\n');
  }

  function renderWholeView() {
    const plan = getPlan();

    container.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">WARZONE #1821 ALLIANCE WAR ROOM</span>
        <h1>Desert Storm Pro Planner</h1>
        <p>Uses real 3D in-game buildings! Switch Team A/B, paste your 20-player roster for 1-tap assignment, toggle 10:00 Silo rush arrows &amp; download HD JPEG.</p>
      </div>

      <!-- Team A / Team B Switcher -->
      <div class="seg-tabs" id="dsTeamTabs" style="margin-bottom:12px;">
        <button class="seg-tab ${store.activeTeam === 'A' ? 'active' : ''}" data-t="A">Team A Roster</button>
        <button class="seg-tab ${store.activeTeam === 'B' ? 'active' : ''}" data-t="B">Team B Roster</button>
      </div>

      <!-- Map Live Canvas + Controls -->
      <div class="card">
        <div class="grid-2" style="gap:9px;margin-bottom:10px;">
          <div class="form-group">
            <label for="dsTitle">Alliance / Team Title</label>
            <input id="dsTitle" class="input" value="${plan.title.replace(/"/g, '&quot;')}" />
          </div>
          <div class="form-group">
            <label for="dsTime">Match Time (ST)</label>
            <input id="dsTime" class="input" value="${plan.matchTime.replace(/"/g, '&quot;')}" />
          </div>
        </div>

        <!-- Theme & Rotation Arrow Controls -->
        <div class="row-between" style="margin-bottom:10px;flex-wrap:wrap;gap:8px;">
          <div class="filter-bar" style="padding:0;">
            ${Object.entries(MAP_THEMES).map(([k, v]) => `<button class="chip ${plan.theme === k ? 'active' : ''}" data-theme-k="${k}">${v.name}</button>`).join('')}
          </div>
          <label class="text-xs" style="display:flex;align-items:center;gap:6px;font-weight:700;cursor:pointer;">
            <input type="checkbox" id="dsShowRoutes" ${plan.showRoutes ? 'checked' : ''} />
            <span>10:00 Silo Arrows</span>
          </label>
        </div>

        <div class="ds-canvas-wrap">
          <canvas id="dsMapCanvas" aria-label="Interactive Decorated Desert Storm Battle Map"></canvas>
        </div>

        <div class="dl-bar">
          <div class="row-wrap" style="width:100%;">
            <button class="btn btn-primary" id="dlDsMapJpg" style="flex:1;">${ico.download} Download Map (HD JPEG)</button>
            <button class="btn btn-secondary btn-sm" id="copyPlanBtn">Copy Chat Text</button>
            <button class="btn btn-secondary btn-sm" id="sampleNamesBtn">Sample 20</button>
            <button class="btn btn-secondary btn-sm" id="clearNamesBtn">Clear</button>
          </div>
        </div>

        <!-- 20-Player Roster Bank Input -->
        <div class="form-group mt-12">
          <label for="dsRosterInput">20-Player Starter Roster Bank (paste once, then tap chips below!)</label>
          <input id="dsRosterInput" class="input" placeholder="e.g. Mustafa, Zeus, Titan, Viper, Ghost, Blade, Nova, Ace, Shadow..." value="${(plan.rosterText || '').replace(/"/g, '&quot;')}" />
        </div>

        <!-- Selected Building Editor + Roster Chips -->
        <div id="dsSelectedEditor" class="card-subtle mt-12"></div>

        <!-- Subs & Strategy Callout -->
        <div class="grid-2 mt-12" style="gap:9px;">
          <div class="form-group">
            <label for="dsSubs">Substitutes / Reserves (Footer)</label>
            <input id="dsSubs" class="input" placeholder="e.g. Kai, Orion, Wolf, Frost" value="${(plan.subs || '').replace(/"/g, '&quot;')}" />
          </div>
          <div class="form-group">
            <label for="dsCallout">Strategy Callout Banner</label>
            <input id="dsCallout" class="input" value="${(plan.callout || '').replace(/"/g, '&quot;')}" />
          </div>
        </div>
      </div>

      <!-- Quick Assign All 11 Buildings -->
      <h2 class="section-title"><span class="st-text">All 11 Buildings Quick Editor</span> <small>TEAM ${store.activeTeam}</small></h2>
      <div class="card">
        <div class="stack" style="gap:8px;">
          ${ds.buildings.map((b) => `
            <div class="card-subtle" style="padding:9px 11px;">
              <div class="row-between" style="margin-bottom:5px;">
                <div class="row-wrap" style="gap:7px;">
                  <img src="${ds.sprites[b.kind]}" alt="" style="width:24px;height:24px;object-fit:contain;" />
                  <strong class="text-sm">${b.name}</strong>
                  <span class="badge badge-ur mono">${b.rate}</span>
                </div>
                <span class="text-xs text-muted">${b.shield}</span>
              </div>
              <input type="text" class="input" data-quick-name="${b.id}" placeholder="Assign players to ${b.code}..." value="${(plan.assignments[b.id].names || '').replace(/"/g, '&quot;')}" />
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

    // Team A/B switcher
    container.querySelectorAll('#dsTeamTabs .seg-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        store.activeTeam = btn.dataset.t;
        saveStore();
        renderWholeView();
      });
    });

    // Theme switcher
    container.querySelectorAll('[data-theme-k]').forEach((btn) => {
      btn.addEventListener('click', () => {
        plan.theme = btn.dataset.themeK;
        container.querySelectorAll('[data-theme-k]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        redraw();
      });
    });

    container.querySelector('#dsShowRoutes').addEventListener('change', (e) => { plan.showRoutes = e.target.checked; redraw(); });

    // Canvas click -> select building
    const canvas = container.querySelector('#dsMapCanvas');
    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * 1200;
      const cy = ((e.clientY - rect.top) / rect.height) * 1360;
      const mapTop = 128;
      const mapH = 1106;
      let closest = null;
      let bestDist = 115;
      ds.buildings.forEach((b) => {
        const d = Math.hypot(cx - b.rx * 1200, cy - (mapTop + b.ry * mapH));
        if (d < bestDist) { bestDist = d; closest = b; }
      });
      if (closest) {
        selectedId = closest.id;
        renderSelectedEditor();
        redraw();
        container.querySelector('#dsSelectedEditor').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    container.querySelector('#dsTitle').addEventListener('input', (e) => { plan.title = e.target.value; redraw(); });
    container.querySelector('#dsTime').addEventListener('input', (e) => { plan.matchTime = e.target.value; redraw(); });
    container.querySelector('#dsSubs').addEventListener('input', (e) => { plan.subs = e.target.value; redraw(); });
    container.querySelector('#dsCallout').addEventListener('input', (e) => { plan.callout = e.target.value; redraw(); });
    container.querySelector('#dsRosterInput').addEventListener('input', (e) => { plan.rosterText = e.target.value; saveStore(); renderRosterBank(); });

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

    container.querySelector('#copyPlanBtn').addEventListener('click', () => {
      const txt = buildCopyText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => window.LW.toast('Copied Battle Plan for Alliance Chat!')).catch(() => window.LW.toast('Copy failed — use JPEG download'));
      } else {
        window.LW.toast('Ready to share via HD JPEG Download');
      }
    });

    container.querySelector('#sampleNamesBtn').addEventListener('click', () => {
      plan.rosterText = 'Mustafa, Zeus, Titan, Viper, Raven, Kratos, Fury, Ghost, Blade, Nova, Ace, Pulse, Hawk, Scout, Shadow, Storm, Echo, Rex, Blaze, Spark';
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
      container.querySelector('#dsRosterInput').value = plan.rosterText;
      container.querySelector('#dsSubs').value = plan.subs;
      renderSelectedEditor();
      redraw();
      window.LW.toast('Loaded 20-player S1821 sample — tap any chip to customize!');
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
      window.LW.toast('Cleared Team ' + store.activeTeam + ' assignments');
    });

    container.querySelector('#dlDsMapJpg').addEventListener('click', () => {
      const prevSel = selectedId;
      selectedId = null;
      drawMap(canvas);
      canvas.toBlob((blob) => {
        selectedId = prevSel;
        drawMap(canvas);
        if (!blob) return;
        const slug = (plan.title || 's1821-desert-storm').toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 42);
        window.LW.exporter.triggerBlobDownload(blob, `${slug}.jpg`);
        window.LW.toast('Saved HD Desert Storm Battle Map (.jpg)!');
      }, 'image/jpeg', 0.96);
    });

    renderSelectedEditor();
    redraw();
  }

  renderWholeView();
};
