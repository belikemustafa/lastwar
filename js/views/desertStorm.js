window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.desertStorm = function (container) {
  const ds = window.LW.data.DESERT_STORM;
  const ico = window.LW.icons;
  const STORAGE_KEY = 'lw_ds_planner_s1821_v3';

  const TEAM_COLORS = {
    gold: { label: 'Center Whales', bg: '#f59e0b', border: '#fef08a', text: '#0b0f17' },
    blue: { label: 'Left Lane', bg: '#0ea5e9', border: '#bae6fd', text: '#ffffff' },
    green: { label: 'Hospital / Support', bg: '#16a34a', border: '#bbf7d0', text: '#ffffff' },
    red: { label: 'Right Lane', bg: '#e11d48', border: '#fecdd3', text: '#ffffff' },
    purple: { label: 'Flex / Runners', bg: '#9333ea', border: '#e9d5ff', text: '#ffffff' }
  };

  const MAP_THEMES = {
    canyon: { name: 'Golden Canyon', c0: '#e8aa6c', c1: '#cc7f43', c2: '#9a5225', c3: '#5a2b12', head: '#1c1f33', accent: '#f97316' },
    night: { name: 'Night Ops HUD', c0: '#1e2b45', c1: '#152036', c2: '#0f172a', c3: '#090e1a', head: '#0f1424', accent: '#38bdf8' },
    ember: { name: 'Ember War Room', c0: '#d97742', c1: '#a84423', c2: '#6e2314', c3: '#38100a', head: '#21131a', accent: '#fb923c' }
  };

  function makeTeamPlan(label) {
    const assignments = {};
    ds.buildings.forEach((b) => {
      assignments[b.id] = {
        label: b.code,
        rate: b.rate,
        shield: b.shield,
        names: '',
        team: b.defaultTeam
      };
    });
    return {
      title: `SERVER #1821 — DESERT STORM ${label}`,
      matchTime: 'FRIDAY 14:00 ST',
      leftPawn: 'PAWN 1',
      rightPawn: 'PAWN 2',
      leftLaneLabel: 'LEFT LANE',
      rightLaneLabel: 'RIGHT LANE',
      centerBanner: 'LOCKED AT START • OPENS 10:00',
      theme: 'canyon',
      showRoutes: true,
      rosterText: '',
      subs: '',
      callout: '0-10m: Lock Oil Refinery I & II (+50/s), Hospitals I-IV & Science Hub • 10m+: Whales take Nuclear Silo (+80/s)',
      tactics: structuredClone(ds.defaultTactics),
      assignments
    };
  }

  let store;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    store = raw ? JSON.parse(raw) : { activeTeam: 'A', A: makeTeamPlan('TEAM A'), B: makeTeamPlan('TEAM B') };
    ['A', 'B'].forEach((k) => {
      if (!store[k]) store[k] = makeTeamPlan(`TEAM ${k}`);
      if (!store[k].tactics || store[k].tactics.length !== 3) store[k].tactics = structuredClone(ds.defaultTactics);
      ds.buildings.forEach((b) => {
        if (!store[k].assignments[b.id]) {
          store[k].assignments[b.id] = { label: b.code, rate: b.rate, shield: b.shield, names: '', team: b.defaultTeam };
        }
      });
    });
  } catch (e) {
    store = { activeTeam: 'A', A: makeTeamPlan('TEAM A'), B: makeTeamPlan('TEAM B') };
  }

  let selectedId = 'C1';
  const getPlan = () => store[store.activeTeam];
  const saveStore = () => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(store)); } catch (e) {} };

  // Preload all 7 real 3D building sprites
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
      const a = plan.assignments[b.id];
      parseNames(a?.names).forEach((name) => {
        const key = name.toLowerCase();
        if (!map[key]) map[key] = [];
        map[key].push(a.label || b.code);
      });
    });
    return map;
  }

  // ---------- High-Res 100% Editable Desert Storm Canvas Map (1200 x 1360) ----------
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

    // 1. Desert Canyon Backdrop
    const bgGrad = ctx.createRadialGradient(W * 0.5, mapTop + mapH * 0.48, 70, W * 0.5, mapTop + mapH * 0.5, 840);
    bgGrad.addColorStop(0, th.c0);
    bgGrad.addColorStop(0.45, th.c1);
    bgGrad.addColorStop(0.85, th.c2);
    bgGrad.addColorStop(1, th.c3);
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle Left / Right Lane shading (like Image 6!)
    ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
    ctx.fillRect(0, mapTop, W * 0.30, mapH);
    ctx.fillRect(W * 0.70, mapTop, W * 0.30, mapH);

    // Lane Headers (Editable!)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.72)';
    ctx.font = '800 16px "JetBrains Mono", monospace';
    ctx.textAlign = 'left';
    if (plan.leftLaneLabel) ctx.fillText(plan.leftLaneLabel.toUpperCase(), 26, mapTop + 34);
    ctx.textAlign = 'right';
    if (plan.rightLaneLabel) ctx.fillText(plan.rightLaneLabel.toUpperCase(), W - 26, mapTop + 34);

    // Topographic sand contour waves
    ctx.save();
    ctx.strokeStyle = plan.theme === 'night' ? 'rgba(56, 189, 248, 0.1)' : 'rgba(255, 236, 204, 0.14)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      const yy = mapTop + 85 + i * 136;
      ctx.moveTo(0, yy);
      ctx.bezierCurveTo(W * 0.28, yy - 46, W * 0.72, yy + 46, W, yy - 14);
      ctx.stroke();
    }
    ctx.restore();

    // Center Locked-at-Start Zone Box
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
    ctx.font = '800 15.5px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.textAlign = 'center';
    if (plan.centerBanner) ctx.fillText(plan.centerBanner.toUpperCase(), W * 0.5, mapTop + 122);
    ctx.restore();

    // Editable Pawn Points ONLY (No hardcoded Ally / Enemy spawn labels!)
    if (plan.leftPawn && plan.leftPawn.trim()) {
      ctx.save();
      roundRect(ctx, 12, mapTop + mapH * 0.38, 42, 220, 14);
      ctx.fillStyle = 'rgba(30, 33, 54, 0.88)';
      ctx.fill();
      ctx.strokeStyle = '#fdba74';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.translate(33, mapTop + mapH * 0.38 + 110);
      ctx.rotate(-Math.PI / 2);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 15.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(plan.leftPawn.trim().toUpperCase(), 0, 6);
      ctx.restore();
    }

    if (plan.rightPawn && plan.rightPawn.trim()) {
      ctx.save();
      roundRect(ctx, W - 54, mapTop + mapH * 0.38, 42, 220, 14);
      ctx.fillStyle = 'rgba(30, 33, 54, 0.88)';
      ctx.fill();
      ctx.strokeStyle = '#fdba74';
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.translate(W - 33, mapTop + mapH * 0.38 + 110);
      ctx.rotate(Math.PI / 2);
      ctx.fillStyle = '#ffffff';
      ctx.font = '900 15.5px "Plus Jakarta Sans", system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(plan.rightPawn.trim().toUpperCase(), 0, 6);
      ctx.restore();
    }

    const pos = (b) => ({ x: b.rx * W, y: mapTop + b.ry * mapH });
    const byId = {};
    ds.buildings.forEach((b) => { byId[b.id] = pos(b); });

    // Optional Phase 2 Rotation Arrows
    if (plan.showRoutes) {
      const arrows = [['W1', 'C2'], ['W1', 'C1'], ['W2', 'C1'], ['W2', 'C3'], ['E2', 'C1'], ['E1', 'C2'], ['SE1', 'C3']];
      ctx.save();
      ctx.strokeStyle = 'rgba(254, 240, 138, 0.44)';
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
        const ang = Math.atan2(ey - sy, ex - sx);
        ctx.setLineDash([]);
        ctx.fillStyle = 'rgba(254, 240, 138, 0.8)';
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

    // 2. Draw ALL 11 Buildings (100% Editable Name, Rate, Shield, Players & Color!)
    ds.buildings.forEach((b) => {
      const p = byId[b.id];
      const assign = plan.assignments[b.id];
      const tc = TEAM_COLORS[assign.team] || TEAM_COLORS.gold;
      const isSelected = b.id === selectedId;
      const isSilo = b.kind === 'silo';
      const sprW = isSilo ? 136 : b.kind === 'refinery' ? 108 : 96;
      const sprH = isSilo ? 96 : 86;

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

      const spr = loadedSprites[b.kind];
      if (spr) {
        ctx.drawImage(spr, p.x - sprW / 2, p.y - sprH / 2, sprW, sprH);
      } else {
        ctx.beginPath(); ctx.arc(p.x, p.y, 38, 0, Math.PI * 2); ctx.fillStyle = '#1e2136'; ctx.fill();
      }

      // Editable Shield Pill (e.g. +10m)
      if (assign.shield && assign.shield.trim()) {
        roundRect(ctx, p.x + sprW * 0.14, p.y - sprH * 0.56, 70, 25, 12);
        ctx.fillStyle = '#f59e0b';
        ctx.fill();
        ctx.strokeStyle = '#fef08a';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#181c30';
        ctx.font = '900 13px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText(assign.shield.trim(), p.x + sprW * 0.14 + 35, p.y - sprH * 0.56 + 17);
      }

      // Editable Building Name + Editable Rate Pill
      const displayLabel = `${(assign.label || b.code).trim()}${assign.rate && assign.rate.trim() ? '  ' + assign.rate.trim() : ''}`;
      ctx.font = '800 14px "Plus Jakarta Sans", system-ui, sans-serif';
      const labelW = Math.max(154, ctx.measureText(displayLabel).width + 26);
      const labelY = p.y + sprH * 0.46;
      roundRect(ctx, p.x - labelW / 2, labelY, labelW, 28, 14);
      ctx.fillStyle = 'rgba(18, 20, 32, 0.94)';
      ctx.fill();
      ctx.strokeStyle = isSilo ? '#facc15' : 'rgba(255,255,255,0.28)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.fillText(displayLabel, p.x, labelY + 19);

      // Assigned Player Name Plate
      const rawNames = (assign.names || '').trim();
      const plateY = labelY + 33;
      if (rawNames) {
        const lines = wrapNames(ctx, rawNames, 210);
        const plateH = 12 + lines.length * 22;
        const plateW = Math.min(234, Math.max(142, maxLineWidth(ctx, lines) + 28));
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
        ctx.fillText('+ Tap to edit', p.x, plateY + 15.5);
      }
    });

    // 3. Top Header Banner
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

    // Legend Pills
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

    // 4. Bottom Editable Strategy & Subs Bar
    ctx.fillStyle = th.head;
    ctx.fillRect(0, mapBot, W, H - mapBot);
    ctx.fillStyle = th.accent;
    ctx.fillRect(0, mapBot, W, 4);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#facc15';
    ctx.font = '800 16px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText(`TACTICS:  ${plan.callout || ''}`, 34, mapBot + 42);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '700 15.5px "Plus Jakarta Sans", system-ui, sans-serif';
    const subsText = plan.subs && plan.subs.trim() ? `SUBSTITUTES:  ${plan.subs.trim()}` : 'SERVER #1821 COMMAND HQ  •  LAST WAR: SURVIVAL';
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

  function renderRosterBank() {
    const plan = getPlan();
    const bankBox = container.querySelector('#dsRosterChips');
    const statEl = container.querySelector('#dsAssignStat');
    if (!bankBox) return;

    const roster = parseNames(plan.rosterText);
    const assignedMap = getAllAssignedMap();
    const selB = ds.buildings.find((x) => x.id === selectedId) || ds.buildings[5];
    const selAssign = plan.assignments[selB.id];
    const selList = parseNames(selAssign.names).map((n) => n.toLowerCase());

    const assignedCount = roster.filter((r) => assignedMap[r.toLowerCase()]).length;
    if (statEl) statEl.textContent = roster.length ? `${assignedCount} / ${roster.length} ASSIGNED` : 'PASTE 20 NAMES ABOVE';

    if (!roster.length) {
      bankBox.innerHTML = `<span class="text-xs text-muted">Paste your alliance roster above to tap-assign players to <strong>${selAssign.label}</strong> in 1 tap!</span>`;
      return;
    }

    bankBox.innerHTML = roster.map((name) => {
      const key = name.toLowerCase();
      const inSelected = selList.includes(key);
      const elsewhere = assignedMap[key] && !inSelected;
      return `
        <button class="roster-chip ${inSelected ? 'in-sel' : elsewhere ? 'assigned' : ''}" data-rname="${name.replace(/"/g, '&quot;')}">
          <span>${inSelected ? '✓ ' : ''}${name}</span>
          ${elsewhere ? `<small>${assignedMap[key][0].split(' ').slice(0, 2).join(' ')}</small>` : ''}
        </button>
      `;
    }).join('');

    bankBox.querySelectorAll('.roster-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const name = btn.dataset.rname;
        const curr = parseNames(selAssign.names);
        const idx = curr.findIndex((n) => n.toLowerCase() === name.toLowerCase());
        if (idx >= 0) curr.splice(idx, 1);
        else curr.push(name);
        selAssign.names = curr.join(', ');
        const selInp = container.querySelector('#selNamesInput');
        if (selInp) selInp.value = selAssign.names;
        const qInp = container.querySelector(`[data-quick-name="${selB.id}"]`);
        if (qInp) qInp.value = selAssign.names;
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
          <img src="${ds.sprites[b.kind]}" alt="${assign.label}" style="width:42px;height:42px;object-fit:contain;background:#2b1a10;border-radius:10px;padding:3px;" />
          <div>
            <span class="badge ${b.zone === 'Center' ? 'badge-ur' : 'badge-muted'}">EDITING NODE • ${b.zone}</span>
            <h3 style="margin:4px 0 0;font-size:1.05rem;">${assign.label}</h3>
          </div>
        </div>
        <span class="badge ${b.priority.startsWith('CRITICAL') ? 'badge-danger' : 'badge-warn'}">${b.priority}</span>
      </div>

      <!-- Fully Editable Building Name, Rate, Shield & Color -->
      <div class="grid-3 mt-12" style="grid-template-columns:1.5fr 0.75fr 0.75fr;gap:7px;">
        <div class="form-group">
          <label for="selLabelInput">Building Name (Editable)</label>
          <input id="selLabelInput" class="input" value="${(assign.label || '').replace(/"/g, '&quot;')}" />
        </div>
        <div class="form-group">
          <label for="selRateInput">Rate</label>
          <input id="selRateInput" class="input mono" value="${(assign.rate || '').replace(/"/g, '&quot;')}" placeholder="+30/s" />
        </div>
        <div class="form-group">
          <label for="selShieldInput">Badge</label>
          <input id="selShieldInput" class="input mono" value="${(assign.shield || '').replace(/"/g, '&quot;')}" placeholder="+10m" />
        </div>
      </div>

      <div class="grid-2 mt-8" style="gap:8px;">
        <div class="form-group">
          <label for="selNamesInput">Assigned Players (comma separated)</label>
          <input id="selNamesInput" class="input" placeholder="Tap chips below or type names..." value="${(assign.names || '').replace(/"/g, '&quot;')}" />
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
          <span class="eyebrow">TAP ROSTER CHIPS TO ASSIGN TO ${(assign.label || b.code).toUpperCase()}</span>
          <span class="text-xs text-muted mono" id="dsAssignStat"></span>
        </div>
        <div class="row-wrap" id="dsRosterChips" style="gap:6px;"></div>
      </div>
    `;

    box.querySelector('#selLabelInput').addEventListener('input', (e) => {
      assign.label = e.target.value;
      const lbl = container.querySelector(`[data-quick-label="${b.id}"]`);
      if (lbl) lbl.textContent = e.target.value || b.code;
      redraw();
    });
    box.querySelector('#selRateInput').addEventListener('input', (e) => { assign.rate = e.target.value; redraw(); });
    box.querySelector('#selShieldInput').addEventListener('input', (e) => { assign.shield = e.target.value; redraw(); });
    box.querySelector('#selNamesInput').addEventListener('input', (e) => {
      assign.names = e.target.value;
      const listInput = container.querySelector(`[data-quick-name="${b.id}"]`);
      if (listInput) listInput.value = e.target.value;
      redraw();
    });
    box.querySelector('#selTeamSelect').addEventListener('change', (e) => { assign.team = e.target.value; redraw(); });
    renderRosterBank();
  }

  function buildCopyText() {
    const plan = getPlan();
    const lines = [`=== ${plan.title} ===`, `Time: ${plan.matchTime}`];
    if (plan.leftPawn || plan.rightPawn) lines.push(`Pawns: ${plan.leftPawn || '-'} | ${plan.rightPawn || '-'}`);
    lines.push('');
    ds.buildings.forEach((b) => {
      const a = plan.assignments[b.id];
      const n = (a.names || '').trim();
      if (n) lines.push(`• ${a.label} (${a.rate}): ${n}`);
    });
    if (plan.subs && plan.subs.trim()) lines.push('', `Substitutes: ${plan.subs.trim()}`);
    if (plan.callout && plan.callout.trim()) lines.push(`Callout: ${plan.callout.trim()}`);
    lines.push('', '--- TACTICS ---');
    plan.tactics.forEach((t) => lines.push(`[${t.time}] ${t.title}: ${t.notes}`));
    return lines.join('\n');
  }

  function renderWholeView() {
    const plan = getPlan();

    container.innerHTML = `
      <div class="page-head">
        <span class="eyebrow">100% EDITABLE WARZONE #1821 BATTLE MAP</span>
        <h1>Desert Storm Pro Planner</h1>
        <p>Every building name (Field Hospital I–IV, Oil Refinery I–II), rate, badge, pawn point, player roster &amp; tactic is fully editable — then download as HD JPEG!</p>
      </div>

      <div class="seg-tabs" id="dsTeamTabs" style="margin-bottom:12px;">
        <button class="seg-tab ${store.activeTeam === 'A' ? 'active' : ''}" data-t="A">Team A Roster</button>
        <button class="seg-tab ${store.activeTeam === 'B' ? 'active' : ''}" data-t="B">Team B Roster</button>
      </div>

      <div class="card">
        <div class="grid-2" style="gap:8px;margin-bottom:10px;">
          <div class="form-group">
            <label for="dsTitle">Map Header Title</label>
            <input id="dsTitle" class="input" value="${plan.title.replace(/"/g, '&quot;')}" />
          </div>
          <div class="form-group">
            <label for="dsTime">Match Time (ST)</label>
            <input id="dsTime" class="input" value="${plan.matchTime.replace(/"/g, '&quot;')}" />
          </div>
          <div class="form-group">
            <label for="dsLeftPawn">Left Pawn Point (blank = hide)</label>
            <input id="dsLeftPawn" class="input" placeholder="e.g. PAWN 1" value="${(plan.leftPawn || '').replace(/"/g, '&quot;')}" />
          </div>
          <div class="form-group">
            <label for="dsRightPawn">Right Pawn Point (blank = hide)</label>
            <input id="dsRightPawn" class="input" placeholder="e.g. PAWN 2" value="${(plan.rightPawn || '').replace(/"/g, '&quot;')}" />
          </div>
        </div>

        <details class="accordion" style="margin-bottom:10px;">
          <summary>Edit Lane Labels &amp; Center Banner</summary>
          <div class="accordion-body grid-3" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
            <div class="form-group">
              <label for="dsLeftLane">Left Lane</label>
              <input id="dsLeftLane" class="input" value="${(plan.leftLaneLabel || '').replace(/"/g, '&quot;')}" />
            </div>
            <div class="form-group">
              <label for="dsCenterBanner">Center Box Text</label>
              <input id="dsCenterBanner" class="input" value="${(plan.centerBanner || '').replace(/"/g, '&quot;')}" />
            </div>
            <div class="form-group">
              <label for="dsRightLane">Right Lane</label>
              <input id="dsRightLane" class="input" value="${(plan.rightLaneLabel || '').replace(/"/g, '&quot;')}" />
            </div>
          </div>
        </details>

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
          <canvas id="dsMapCanvas" aria-label="Interactive Editable Desert Storm Battle Map"></canvas>
        </div>

        <div class="dl-bar">
          <div class="row-wrap" style="width:100%;">
            <button class="btn btn-primary" id="dlDsMapJpg" style="flex:1;">${ico.download} Download Map (HD JPEG)</button>
            <button class="btn btn-secondary btn-sm" id="copyPlanBtn">Copy Chat</button>
            <button class="btn btn-secondary btn-sm" id="sampleNamesBtn">Sample 20</button>
            <button class="btn btn-secondary btn-sm" id="clearNamesBtn">Reset</button>
          </div>
        </div>

        <div class="form-group mt-12">
          <label for="dsRosterInput">20-Player Roster Bank (paste once, then tap chips below!)</label>
          <input id="dsRosterInput" class="input" placeholder="Mustafa, Zeus, Titan, Viper, Ghost, Blade, Nova, Ace..." value="${(plan.rosterText || '').replace(/"/g, '&quot;')}" />
        </div>

        <div id="dsSelectedEditor" class="card-subtle mt-12"></div>

        <div class="grid-2 mt-12" style="gap:9px;">
          <div class="form-group">
            <label for="dsSubs">Substitutes / Reserves (Footer)</label>
            <input id="dsSubs" class="input" placeholder="e.g. Kai, Orion, Wolf, Frost" value="${(plan.subs || '').replace(/"/g, '&quot;')}" />
          </div>
          <div class="form-group">
            <label for="dsCallout">Map Bottom Callout Banner</label>
            <input id="dsCallout" class="input" value="${(plan.callout || '').replace(/"/g, '&quot;')}" />
          </div>
        </div>
      </div>

      <!-- Quick Assign All 11 Buildings -->
      <h2 class="section-title"><span class="st-text">All 11 Buildings (Field Hospital I–IV &amp; Oil Refinery I–II)</span></h2>
      <div class="card">
        <div class="stack" style="gap:8px;">
          ${ds.buildings.map((b) => {
            const a = plan.assignments[b.id];
            return `
              <div class="card-subtle" style="padding:9px 11px;">
                <div class="row-between" style="margin-bottom:5px;">
                  <div class="row-wrap" style="gap:7px;">
                    <img src="${ds.sprites[b.kind]}" alt="" style="width:24px;height:24px;object-fit:contain;" />
                    <strong class="text-sm" data-quick-label="${b.id}">${a.label}</strong>
                    <span class="badge badge-ur mono">${a.rate}</span>
                  </div>
                  <span class="text-xs text-muted">${b.zone}</span>
                </div>
                <input type="text" class="input" data-quick-name="${b.id}" placeholder="Assign players to ${a.label}..." value="${(a.names || '').replace(/"/g, '&quot;')}" />
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Editable 3-Phase Battle Tactics -->
      <h2 class="section-title">
        <span class="st-text">Editable Battle Tactics (Keep Default or Customize)</span>
        <button class="btn btn-secondary btn-sm" id="resetTacticsBtn">Reset Defaults</button>
      </h2>
      <div class="stack">
        ${plan.tactics.map((t, idx) => `
          <div class="card-flat" style="border-left:4px solid ${idx === 0 ? 'var(--info)' : idx === 1 ? 'var(--accent)' : 'var(--danger)'};">
            <div class="grid-2" style="gap:8px;margin-bottom:8px;">
              <div class="form-group">
                <label>Phase ${idx + 1} Time Window</label>
                <input class="input mono tac-time" data-tidx="${idx}" value="${t.time.replace(/"/g, '&quot;')}" />
              </div>
              <div class="form-group">
                <label>Phase ${idx + 1} Heading</label>
                <input class="input tac-title" data-tidx="${idx}" value="${t.title.replace(/"/g, '&quot;')}" />
              </div>
            </div>
            <div class="form-group">
              <label>Tactics Instructions</label>
              <textarea class="input tac-notes" data-tidx="${idx}" rows="2" style="min-height:66px;resize:vertical;">${t.notes}</textarea>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Wire team tabs
    container.querySelectorAll('#dsTeamTabs .seg-tab').forEach((btn) => {
      btn.addEventListener('click', () => { store.activeTeam = btn.dataset.t; saveStore(); renderWholeView(); });
    });

    // Wire themes & routes
    container.querySelectorAll('[data-theme-k]').forEach((btn) => {
      btn.addEventListener('click', () => {
        plan.theme = btn.dataset.themeK;
        container.querySelectorAll('[data-theme-k]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        redraw();
      });
    });
    container.querySelector('#dsShowRoutes').addEventListener('change', (e) => { plan.showRoutes = e.target.checked; redraw(); });

    // Canvas tap-to-select building
    const canvas = container.querySelector('#dsMapCanvas');
    canvas.addEventListener('click', (e) => {
      const rect = canvas.getBoundingClientRect();
      const cx = ((e.clientX - rect.left) / rect.width) * 1200;
      const cy = ((e.clientY - rect.top) / rect.height) * 1360;
      let closest = null;
      let bestDist = 115;
      ds.buildings.forEach((b) => {
        const d = Math.hypot(cx - b.rx * 1200, cy - (128 + b.ry * 1106));
        if (d < bestDist) { bestDist = d; closest = b; }
      });
      if (closest) {
        selectedId = closest.id;
        renderSelectedEditor();
        redraw();
        container.querySelector('#dsSelectedEditor').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });

    // Editable map metadata
    const bindField = (sel, key) => container.querySelector(sel).addEventListener('input', (e) => { plan[key] = e.target.value; redraw(); });
    bindField('#dsTitle', 'title');
    bindField('#dsTime', 'matchTime');
    bindField('#dsLeftPawn', 'leftPawn');
    bindField('#dsRightPawn', 'rightPawn');
    bindField('#dsLeftLane', 'leftLaneLabel');
    bindField('#dsRightLane', 'rightLaneLabel');
    bindField('#dsCenterBanner', 'centerBanner');
    bindField('#dsSubs', 'subs');
    bindField('#dsCallout', 'callout');
    container.querySelector('#dsRosterInput').addEventListener('input', (e) => { plan.rosterText = e.target.value; saveStore(); renderRosterBank(); });

    // Editable Tactics
    container.querySelectorAll('.tac-time').forEach((el) => el.addEventListener('input', (e) => { plan.tactics[Number(e.target.dataset.tidx)].time = e.target.value; saveStore(); }));
    container.querySelectorAll('.tac-title').forEach((el) => el.addEventListener('input', (e) => { plan.tactics[Number(e.target.dataset.tidx)].title = e.target.value; saveStore(); }));
    container.querySelectorAll('.tac-notes').forEach((el) => el.addEventListener('input', (e) => { plan.tactics[Number(e.target.dataset.tidx)].notes = e.target.value; saveStore(); }));
    container.querySelector('#resetTacticsBtn').addEventListener('click', () => {
      plan.tactics = structuredClone(ds.defaultTactics);
      saveStore();
      renderWholeView();
      window.LW.toast('Restored default 3-phase tactics');
    });

    // Quick 11-building inputs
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

    // Actions
    container.querySelector('#copyPlanBtn').addEventListener('click', () => {
      const txt = buildCopyText();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(() => window.LW.toast('Copied Battle Plan & Tactics for Chat!'));
      }
    });

    container.querySelector('#sampleNamesBtn').addEventListener('click', () => {
      plan.rosterText = 'Mustafa, Zeus, Titan, Viper, Raven, Kratos, Fury, Ghost, Blade, Nova, Ace, Pulse, Hawk, Scout, Shadow, Storm, Echo, Rex, Blaze, Spark';
      const demo = {
        C1: 'Mustafa, Zeus, Titan', C2: 'Viper, Raven', C3: 'Kratos, Fury',
        W1: 'Ghost, Blade', W2: 'Nova, Ace', SW1: 'Pulse, Hawk', NW1: 'Scout',
        E2: 'Shadow, Storm', E1: 'Echo, Rex', NE1: 'Blaze', SE1: 'Spark'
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
      window.LW.toast('Sample 20 players loaded!');
    });

    container.querySelector('#clearNamesBtn').addEventListener('click', () => {
      store[store.activeTeam] = makeTeamPlan(`TEAM ${store.activeTeam}`);
      saveStore();
      renderWholeView();
      window.LW.toast('Reset map to clean defaults');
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
