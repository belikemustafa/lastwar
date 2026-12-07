window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.droneTactics = function (container) {
  const ico = window.LW.icons;
  let cls = 'Tank';

  const CLASS_DATA = {
    Tank: {
      color: '#2ecc71',
      label: 'TANK SQUAD DRONE SETUP',
      squadHeroes: ['murphy', 'williams', 'kimberly', 'stetmann', 'marshall'],
      top: { slot: 'ATTACK (TOP)', name: 'Lethal Firestorm (Tank)', star: '★5 → ★8 FIRST', desc: 'Adds extra drone bomb strikes & buffs Tank Hero Attack for Kimberly + Stetmann nukes.' },
      center: { slot: 'INITIAL MOVE (CENTER)', name: 'Absolute Quantum Field (Tank)', star: '★5 SECOND', desc: 'Deploys opening battle shield & mitigation so Murphy/Williams survive Air openers.' },
      left: { slot: 'INTERFERENCE (BOT-LEFT)', name: 'Memory Ultra Fission (Tank)', star: '★2 → ★5 THIRD', desc: 'Cuts incoming enemy Tactics skill burst (counters DVA & Tesla).' },
      right: { slot: 'DEFENSE (BOT-RIGHT)', name: 'Gravitational Resonance Armor (Tank)', star: '★2 → ★5 FOURTH', desc: 'Sustained full-battle Tank defense & damage reduction.' },
      gearRows: [
        { id: 'kimberly', gears: [5, 2, 4, 2], mythic: [true, false, true, false] },
        { id: 'stetmann', gears: [4, 2, 4, 2], mythic: [false, false, false, false] },
        { id: 'murphy', gears: [0, 5, 2, 5], mythic: [false, true, false, true] },
        { id: 'williams', gears: [0, 4, 2, 5], mythic: [false, false, false, true] },
        { id: 'marshall', gears: [0, 2, 2, 4], mythic: [false, false, false, false] }
      ]
    },
    Aircraft: {
      color: '#38bdf8',
      label: 'AIRCRAFT SQUAD DRONE SETUP',
      squadHeroes: ['lucius', 'carlie', 'dva', 'schuyler', 'morrison'],
      top: { slot: 'ATTACK (TOP)', name: 'Lethal Firestorm (Air)', star: '★5 → ★8 FIRST', desc: 'Supercharges DVA Steel Barrage & Morrison physical shred during early burst windows.' },
      center: { slot: 'INITIAL MOVE (CENTER)', name: 'Absolute Quantum Field (Air)', star: '★5 SECOND', desc: 'Stacks opening barrier with Lucius Silver Armor to completely shut down Tank teams.' },
      left: { slot: 'INTERFERENCE (BOT-LEFT)', name: 'Memory Ultra Fission (Air)', star: '★5 THIRD', desc: 'Combined with Schuyler backline stun, locks down enemy carries before they cast.' },
      right: { slot: 'DEFENSE (BOT-RIGHT)', name: 'Gravitational Resonance Armor (Air)', star: '★2 → ★5 FOURTH', desc: 'Helps Lucius & Carlie endure Missile counter-attacks.' },
      gearRows: [
        { id: 'dva', gears: [5, 2, 4, 2], mythic: [true, false, true, false] },
        { id: 'schuyler', gears: [4, 2, 4, 2], mythic: [false, false, false, false] },
        { id: 'morrison', gears: [4, 2, 4, 2], mythic: [false, false, false, false] },
        { id: 'lucius', gears: [0, 5, 2, 5], mythic: [false, true, false, true] },
        { id: 'carlie', gears: [0, 4, 2, 5], mythic: [false, false, false, true] }
      ]
    },
    Missile: {
      color: '#f43f5e',
      label: 'MISSILE SQUAD DRONE SETUP',
      squadHeroes: ['adam', 'mcgregor', 'tesla', 'fiona', 'swift'],
      top: { slot: 'ATTACK (TOP)', name: 'Lethal Firestorm (Missile)', star: '★5 → ★8 FIRST', desc: 'Amplifies Tesla chain lightning & Fiona Atomic Blast to shred Aircraft backlines.' },
      center: { slot: 'INITIAL MOVE (CENTER)', name: 'Absolute Quantum Field (Missile)', star: '★5 SECOND', desc: 'Protects Adam & McGregor during opening Air volley while Counter Defense activates.' },
      left: { slot: 'INTERFERENCE (BOT-LEFT)', name: 'Memory Ultra Fission (Missile)', star: '★2 → ★5 THIRD', desc: 'Reduces DVA/Schuyler skill bursts so Swift executes weakened Aircraft heroes.' },
      right: { slot: 'DEFENSE (BOT-RIGHT)', name: 'Gravitational Resonance Armor (Missile)', star: '★2 → ★5 FOURTH', desc: 'Boosts frontline sustain for Adam Counter-Defense setups.' },
      gearRows: [
        { id: 'tesla', gears: [5, 2, 4, 2], mythic: [true, false, true, false] },
        { id: 'swift', gears: [5, 2, 4, 2], mythic: [true, false, false, false] },
        { id: 'fiona', gears: [4, 2, 4, 2], mythic: [false, false, false, false] },
        { id: 'adam', gears: [2, 5, 2, 5], mythic: [false, true, false, true] },
        { id: 'mcgregor', gears: [0, 5, 2, 5], mythic: [false, true, false, true] }
      ]
    }
  };

  function renderCircuit() {
    const d = CLASS_DATA[cls];
    const body = container.querySelector('#droneBody');
    const GEAR = window.LW.data.GEAR_ART;
    const gearOrder = ['railgun', 'armor', 'chip', 'radar'];

    body.innerHTML = `
      <!-- Glowing Tactical Drone Diamond Circuit (Modeled on User's Uploaded Image 5!) -->
      <div class="card" style="background:radial-gradient(circle at 50% 45%, #12284e 0%, #091326 100%);color:#ffffff;border:1px solid rgba(56,189,248,0.4);">
        <div class="row-between" style="margin-bottom:10px;">
          <div>
            <span class="badge" style="background:${d.color}28;color:${d.color};border:1px solid ${d.color};">${cls.toUpperCase()} CIRCUIT</span>
            <h2 style="margin:5px 0 0;font-size:1.12rem;color:#ffffff;">${d.label}</h2>
          </div>
          <span class="badge badge-ur mono">4 GOLD CHIPS</span>
        </div>

        <div class="svg-frame" style="background:transparent;box-shadow:none;padding:2px;">
          <svg id="droneCircuitSvg" viewBox="0 0 440 310" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <linearGradient id="cyberBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#0a1936"/>
                <stop offset="100%" stop-color="#061024"/>
              </linearGradient>
            </defs>
            <rect width="440" height="310" rx="14" fill="url(#cyberBg)" stroke="#1e3a6e" stroke-width="1.5"/>
            <!-- Glowing Circuit Traces (Exact T-Diamond Layout!) -->
            <path d="M220 90 V130" stroke="#38bdf8" stroke-width="4"/>
            <path d="M168 164 H92 V202" stroke="#38bdf8" stroke-width="4" fill="none"/>
            <path d="M272 164 H348 V202" stroke="#38bdf8" stroke-width="4" fill="none"/>
            <circle cx="220" cy="110" r="3" fill="#7dd3fc"/>
            <circle cx="130" cy="164" r="3" fill="#7dd3fc"/>
            <circle cx="310" cy="164" r="3" fill="#7dd3fc"/>

            <!-- TOP: ATTACK CHIP -->
            <rect x="135" y="14" width="170" height="76" rx="10" fill="#10254a" stroke="${d.color}" stroke-width="2.4"/>
            <text x="220" y="33" fill="${d.color}" font-size="9.5" font-weight="900" text-anchor="middle">#1 ${d.top.slot}</text>
            <text x="220" y="53" fill="#ffffff" font-size="11.5" font-weight="900" text-anchor="middle">${d.top.name}</text>
            <text x="220" y="72" fill="#facc15" font-size="10" font-weight="900" text-anchor="middle">★★★★★  ${d.top.star}</text>

            <!-- CENTER: INITIAL MOVE CHIP -->
            <rect x="125" y="128" width="190" height="76" rx="10" fill="#133363" stroke="#38bdf8" stroke-width="2.8"/>
            <text x="220" y="147" fill="#7dd3fc" font-size="9.5" font-weight="900" text-anchor="middle">#2 ${d.center.slot}</text>
            <text x="220" y="167" fill="#ffffff" font-size="11" font-weight="900" text-anchor="middle">${d.center.name}</text>
            <text x="220" y="186" fill="#facc15" font-size="10" font-weight="900" text-anchor="middle">★★★★★  ${d.center.star}</text>

            <!-- BOTTOM LEFT: INTERFERENCE CHIP -->
            <rect x="14" y="210" width="190" height="80" rx="10" fill="#10254a" stroke="#a855f7" stroke-width="2.2"/>
            <text x="109" y="230" fill="#d8b4fe" font-size="9" font-weight="900" text-anchor="middle">#3 ${d.left.slot}</text>
            <text x="109" y="250" fill="#ffffff" font-size="10.5" font-weight="900" text-anchor="middle">${d.left.name}</text>
            <text x="109" y="270" fill="#facc15" font-size="9.5" font-weight="900" text-anchor="middle">★★★☆☆  ${d.left.star}</text>

            <!-- BOTTOM RIGHT: DEFENSE CHIP -->
            <rect x="236" y="210" width="190" height="80" rx="10" fill="#10254a" stroke="#2ecc71" stroke-width="2.2"/>
            <text x="331" y="230" fill="#4ade80" font-size="9" font-weight="900" text-anchor="middle">#4 ${d.right.slot}</text>
            <text x="331" y="250" fill="#ffffff" font-size="10" font-weight="900" text-anchor="middle">${d.right.name}</text>
            <text x="331" y="270" fill="#facc15" font-size="9.5" font-weight="900" text-anchor="middle">★★★☆☆  ${d.right.star}</text>
          </svg>
        </div>

        <div class="dl-bar" style="border-top-color:rgba(255,255,255,0.14);">
          <span class="text-xs" style="color:#93c5fd;">Match all 4 chips strictly to ${cls} • Keep stars even for resonance</span>
          <button class="btn btn-primary btn-sm" id="dlDroneJpg">${ico.download} Download ${cls} Drone JPEG</button>
        </div>
      </div>

      <!-- Chip Role Breakdown -->
      <div class="grid-2 mt-12">
        ${[d.top, d.center, d.left, d.right].map((c, idx) => `
          <div class="card-flat">
            <span class="badge badge-ur mono">#${idx + 1} ${c.slot}</span>
            <strong style="display:block;margin-top:6px;font-size:0.94rem;">${c.name}</strong>
            <div class="text-xs text-accent mono mt-8">Target: ${c.star}</div>
            <p class="text-xs text-muted mt-8 mb-0">${c.desc}</p>
          </div>
        `).join('')}
      </div>

      <!-- 5-Hero Squad Mythic & Gold Gear Star-Pip Upgrade Board (Exact Style of Uploaded Image 1!) -->
      <h2 class="section-title"><span class="st-text">${cls} Squad Gear &amp; Blueprint Pip Priority</span> <small>RED = MYTHIC FIRST</small></h2>
      <div class="card">
        <p class="text-xs text-muted mt-0">Exact Lv.40 Gold vs <strong>Mythic (Red)</strong> Blueprint star-pip order for your 5 ${cls} heroes (columns: Railgun • Armor • Chip • Radar):</p>
        <div class="stack" style="gap:9px;">
          ${d.gearRows.map((row) => {
            const h = window.LW.data.getHeroById(row.id);
            return `
              <div class="gear-board-row">
                <div class="gbr-hero">
                  <img src="${h.portrait}" alt="${h.name}" />
                  <span class="gbr-lv mono">Lv.175</span>
                  <div class="gbr-name">${h.name}</div>
                </div>
                <div class="gbr-slots">
                  ${gearOrder.map((gk, idx) => {
                    const pips = row.gears[idx];
                    const isRed = row.mythic[idx];
                    return `
                      <div class="gbr-card ${isRed ? 'is-mythic' : 'is-gold'}">
                        <span class="gbr-card-lv">Lv.40</span>
                        <img src="${GEAR[gk].img}" alt="${GEAR[gk].short}" />
                        <div class="gbr-pips">
                          ${[1, 2, 3, 4, 5].map((p) => `<span class="pip ${p <= pips ? 'on' : ''}"></span>`).join('')}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    const svgEl = body.querySelector('#droneCircuitSvg');
    body.querySelector('#dlDroneJpg').addEventListener('click', () => {
      window.LW.exporter.downloadJpg(svgEl, `s1821-drone-${cls.toLowerCase()}`, `${cls.toUpperCase()} TACTICAL DRONE CHIPS`, 'Attack → Initial Move → Interference → Defense (★2 / ★5 / ★8)');
    });
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">TACTICAL DRONE &amp; MYTHIC GEAR PIP BOARDS</span>
      <h1>Drone Tactics &amp; Squad Gear</h1>
      <p>Switch between Tank, Aircraft, and Missile to view the exact 4-Chip Drone Circuit Board &amp; 5-Hero Mythic Gear star-pip upgrade order.</p>
    </div>

    <div class="seg-tabs" id="droneClassTabs" style="margin-bottom:14px;">
      <button class="seg-tab active" data-cls="Tank">Tank Setup</button>
      <button class="seg-tab" data-cls="Aircraft">Aircraft Setup</button>
      <button class="seg-tab" data-cls="Missile">Missile Setup</button>
    </div>

    <div id="droneBody"></div>
  `;

  container.querySelectorAll('#droneClassTabs .seg-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('#droneClassTabs .seg-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      cls = btn.dataset.cls;
      renderCircuit();
    });
  });

  renderCircuit();
};
