window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.infographics = function (container) {
  const ico = window.LW.icons;
  let activeCat = 'all';

  const GRAPHICS = [
    {
      id: 'counter-triangle',
      cat: 'basic',
      badge: 'BASIC',
      file: 's1821-counter-triangle',
      title: 'Troop Counter Triangle & Squad Aura',
      subtitle: '±20% Counter Damage • +20% Mono-Type HP/ATK/DEF Bonus',
      desc: 'Countering enemy troop type grants +20% damage dealt and -20% damage taken. Matching 5 heroes of one type grants another +20% all stats.',
      svg: `
        <svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f0b429" />
            </marker>
          </defs>
          <path d="M 178 65 L 118 150" stroke="#f0b429" stroke-width="3" fill="none" marker-end="url(#arrGold)" />
          <path d="M 142 182 L 272 182" stroke="#f0b429" stroke-width="3" fill="none" marker-end="url(#arrGold)" />
          <path d="M 302 150 L 242 65" stroke="#f0b429" stroke-width="3" fill="none" marker-end="url(#arrGold)" />
          <text x="116" y="102" fill="#ffd166" font-size="10.5" font-weight="800" text-anchor="middle">+20% DMG</text>
          <text x="210" y="204" fill="#ffd166" font-size="10.5" font-weight="800" text-anchor="middle">BEATS (+20% DMG)</text>
          <text x="304" y="102" fill="#ffd166" font-size="10.5" font-weight="800" text-anchor="middle">+20% DMG</text>
          <rect x="148" y="14" width="124" height="52" rx="8" fill="#102a1d" stroke="#2ecc71" stroke-width="2" />
          <text x="210" y="37" fill="#2ecc71" font-size="13.5" font-weight="800" text-anchor="middle">TANK SQUAD</text>
          <text x="210" y="54" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Early &amp; All-Round King</text>
          <rect x="22" y="152" width="124" height="52" rx="8" fill="#2b0c16" stroke="#f43f5e" stroke-width="2" />
          <text x="84" y="175" fill="#fb7185" font-size="13.5" font-weight="800" text-anchor="middle">MISSILE</text>
          <text x="84" y="192" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Endgame Air Killer</text>
          <rect x="274" y="152" width="124" height="52" rx="8" fill="#0b2538" stroke="#38bdf8" stroke-width="2" />
          <text x="336" y="175" fill="#38bdf8" font-size="13.5" font-weight="800" text-anchor="middle">AIRCRAFT</text>
          <text x="336" y="192" fill="#cbd5e1" font-size="9.5" text-anchor="middle">Mid/Late PvP Meta</text>
        </svg>`
    },
    {
      id: 'squad-positioning',
      cat: 'basic',
      badge: 'BASIC',
      file: 's1821-squad-positioning',
      title: '2-Front / 3-Back Squad Positioning',
      subtitle: 'Front Row Absorbs 80% Fire • Protect Your Main Carry in Back Row',
      desc: 'Place 2 Defense heroes in the Front Row to shield your 3 Back-Row carries and supports. Align your #1 carry away from enemy Schuyler stun lanes.',
      svg: `
        <svg viewBox="0 0 420 212" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="14" width="166" height="184" rx="9" fill="rgba(56,189,248,0.07)" stroke="#38bdf8" stroke-dasharray="5 4" />
          <text x="97" y="32" fill="#38bdf8" font-size="10.5" font-weight="800" text-anchor="middle">BACK ROW (3 UNITS)</text>
          <rect x="28" y="42" width="138" height="40" rx="6" fill="#151f31" stroke="#f0b429" />
          <text x="97" y="60" fill="#ffd166" font-size="10.5" font-weight="800" text-anchor="middle">B1: MAIN CARRY</text>
          <text x="97" y="74" fill="#94a3b8" font-size="9" text-anchor="middle">Kim / DVA / Tesla (Mythic Gun)</text>
          <rect x="28" y="92" width="138" height="40" rx="6" fill="#151f31" stroke="#b06bf9" />
          <text x="97" y="110" fill="#d8b4fe" font-size="10.5" font-weight="800" text-anchor="middle">B2: SUPPORT / STUN</text>
          <text x="97" y="124" fill="#94a3b8" font-size="9" text-anchor="middle">Marshall / Schuyler / Swift</text>
          <rect x="28" y="142" width="138" height="40" rx="6" fill="#151f31" stroke="#38bdf8" />
          <text x="97" y="160" fill="#38bdf8" font-size="10.5" font-weight="800" text-anchor="middle">B3: SUB DPS</text>
          <text x="97" y="174" fill="#94a3b8" font-size="9" text-anchor="middle">Stetmann / Morrison / Fiona</text>

          <rect x="200" y="28" width="142" height="156" rx="9" fill="rgba(46,204,113,0.07)" stroke="#2ecc71" stroke-dasharray="5 4" />
          <text x="271" y="46" fill="#2ecc71" font-size="10.5" font-weight="800" text-anchor="middle">FRONT ROW (2 TANKS)</text>
          <rect x="212" y="60" width="118" height="48" rx="6" fill="#102a1d" stroke="#2ecc71" />
          <text x="271" y="80" fill="#ffffff" font-size="10.5" font-weight="800" text-anchor="middle">F1: MAIN SHIELD</text>
          <text x="271" y="96" fill="#a7f3d0" font-size="9" text-anchor="middle">Murphy / Lucius / Adam</text>
          <rect x="212" y="120" width="118" height="48" rx="6" fill="#102a1d" stroke="#2ecc71" />
          <text x="271" y="140" fill="#ffffff" font-size="10.5" font-weight="800" text-anchor="middle">F2: OFF TANK</text>
          <text x="271" y="156" fill="#a7f3d0" font-size="9" text-anchor="middle">Williams / Carlie / McG</text>

          <text x="380" y="96" fill="#fb7185" font-size="10" font-weight="800" text-anchor="middle">ENEMY</text>
          <text x="380" y="110" fill="#fb7185" font-size="10" font-weight="800" text-anchor="middle">FIRE</text>
          <path d="M 405 122 L 348 122" stroke="#fb7185" stroke-width="3" />
          <polygon points="344,122 354,116 354,128" fill="#fb7185" />
        </svg>`
    },
    {
      id: 'gear-blueprint',
      cat: 'basic',
      badge: 'BASIC',
      file: 's1821-gear-priority',
      title: 'Hero Gear & Mythic Upgrade Order',
      subtitle: 'Gold Lv 40 → 2★/4★ Blueprints → Mythic (Red) Priority by Role',
      desc: 'Never level all 4 slots evenly. Carries rush Railgun + Data Chip; Defenders rush Radar (Energy Reduction) + Armor.',
      svg: `
        <svg viewBox="0 0 420 182" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="12" width="190" height="158" rx="9" fill="#141c2b" stroke="#f43f5e" stroke-width="1.6" />
          <text x="107" y="34" fill="#fb7185" font-size="11" font-weight="800" text-anchor="middle">ATTACKERS (KIM / DVA / TESLA)</text>
          <rect x="24" y="46" width="166" height="24" rx="5" fill="#2b0c16" stroke="#f43f5e" />
          <text x="107" y="62" fill="#ffffff" font-size="9.5" font-weight="700" text-anchor="middle">1. RAILGUN — MYTHIC #1</text>
          <rect x="24" y="76" width="166" height="24" rx="5" fill="#192436" stroke="#475569" />
          <text x="107" y="92" fill="#e2e8f0" font-size="9.5" font-weight="700" text-anchor="middle">2. DATA CHIP — LV 40 → 4★</text>
          <rect x="24" y="106" width="166" height="24" rx="5" fill="#192436" stroke="#334155" />
          <text x="107" y="122" fill="#94a3b8" font-size="9.5" text-anchor="middle">3. RADAR — LV 20-40</text>
          <rect x="24" y="136" width="166" height="24" rx="5" fill="#192436" stroke="#334155" />
          <text x="107" y="152" fill="#64748b" font-size="9.5" text-anchor="middle">4. ARMOR — LAST</text>

          <rect x="218" y="12" width="190" height="158" rx="9" fill="#141c2b" stroke="#2ecc71" stroke-width="1.6" />
          <text x="313" y="34" fill="#2ecc71" font-size="11" font-weight="800" text-anchor="middle">DEFENDERS (MURPHY / LUCIUS)</text>
          <rect x="230" y="46" width="166" height="24" rx="5" fill="#102a1d" stroke="#2ecc71" />
          <text x="313" y="62" fill="#ffffff" font-size="9.5" font-weight="700" text-anchor="middle">1. RADAR — MYTHIC #1 (ENERGY)</text>
          <rect x="230" y="76" width="166" height="24" rx="5" fill="#192436" stroke="#475569" />
          <text x="313" y="92" fill="#e2e8f0" font-size="9.5" font-weight="700" text-anchor="middle">2. ARMOR — LV 40 → 4★</text>
          <rect x="230" y="106" width="166" height="24" rx="5" fill="#192436" stroke="#334155" />
          <text x="313" y="122" fill="#94a3b8" font-size="9.5" text-anchor="middle">3. DATA CHIP — LV 20</text>
          <rect x="230" y="136" width="166" height="24" rx="5" fill="#192436" stroke="#334155" />
          <text x="313" y="152" fill="#64748b" font-size="9.5" text-anchor="middle">4. RAILGUN — LAST</text>
        </svg>`
    },
    {
      id: 'damage-formula',
      cat: 'advanced',
      badge: 'ADVANCED',
      file: 's1821-combat-damage-formula',
      title: 'Hidden Combat Multipliers & Morale Formula',
      subtitle: 'Why a Lower-Power Counter Squad Beats a Higher-Power Tank March',
      desc: 'Paper power over-weights troop count and HP while under-counting Morale (+25%), Troop Counter (±20%), and Energy Damage Reduction.',
      svg: `
        <svg viewBox="0 0 420 202" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="118" height="54" rx="8" fill="#151f31" stroke="#38bdf8" stroke-width="1.5" />
          <text x="71" y="36" fill="#38bdf8" font-size="10.5" font-weight="800" text-anchor="middle">BASE HERO ATK</text>
          <text x="71" y="53" fill="#94a3b8" font-size="9" text-anchor="middle">Stars + Gear + Tech</text>
          <text x="142" y="45" fill="#f0b429" font-size="16" font-weight="900" text-anchor="middle">×</text>
          <rect x="154" y="14" width="118" height="54" rx="8" fill="#151f31" stroke="#2ecc71" stroke-width="1.5" />
          <text x="213" y="36" fill="#2ecc71" font-size="10.5" font-weight="800" text-anchor="middle">AURA &amp; COUNTER</text>
          <text x="213" y="53" fill="#94a3b8" font-size="9" text-anchor="middle">+20% Mono × ±20%</text>
          <text x="284" y="45" fill="#f0b429" font-size="16" font-weight="900" text-anchor="middle">×</text>
          <rect x="296" y="14" width="112" height="54" rx="8" fill="#151f31" stroke="#f0b429" stroke-width="1.5" />
          <text x="352" y="36" fill="#ffd166" font-size="10.5" font-weight="800" text-anchor="middle">MORALE GAP</text>
          <text x="352" y="53" fill="#94a3b8" font-size="9" text-anchor="middle">Up to +25% Dmg</text>
          <path d="M 210 74 L 210 98" stroke="#f0b429" stroke-width="2.5" />
          <polygon points="210,104 204,94 216,94" fill="#f0b429" />
          <rect x="22" y="110" width="376" height="80" rx="9" fill="rgba(244,63,94,0.1)" stroke="#f43f5e" stroke-width="1.5" />
          <text x="210" y="132" fill="#fb7185" font-size="11" font-weight="800" text-anchor="middle">ENEMY MITIGATION LAYERS</text>
          <text x="210" y="152" fill="#e2e8f0" font-size="10" text-anchor="middle">1. Energy vs Physical Resistance (Mythic Radar / Lucius / Carlie)</text>
          <text x="210" y="168" fill="#e2e8f0" font-size="10" text-anchor="middle">2. Flat Damage Reduction (Murphy / Williams / Drone Defense Chip)</text>
          <text x="210" y="183" fill="#ffd166" font-size="9.5" font-weight="700" text-anchor="middle">Result: 28M Mono-Air regularly beats 33M Mono-Tank!</text>
        </svg>`
    },
    {
      id: 'ew-ladder',
      cat: 'advanced',
      badge: 'ADVANCED',
      file: 's1821-exclusive-weapon-spikes',
      title: 'Exclusive Weapon (EW) Spike Ladder',
      subtitle: 'Lv 1 Unlock • Lv 10 Tactics+ • Lv 20 (+7.5% Type Buff) • Lv 30 Max',
      desc: 'Never stop at awkward levels like Lv 17. Lv 20 is the golden breakpoint because it buffs ALL heroes of that vehicle type by +7.5% HP, ATK & DEF.',
      svg: `
        <svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg">
          <line x1="35" y1="68" x2="385" y2="68" stroke="#2c3a52" stroke-width="5" stroke-linecap="round" />
          <line x1="35" y1="68" x2="290" y2="68" stroke="#f0b429" stroke-width="5" stroke-linecap="round" />
          <circle cx="55" cy="68" r="16" fill="#0d131f" stroke="#38bdf8" stroke-width="3" />
          <text x="55" y="72" fill="#38bdf8" font-size="10" font-weight="800" text-anchor="middle">LV 1</text>
          <text x="55" y="34" fill="#e2e8f0" font-size="10" font-weight="700" text-anchor="middle">Unlock</text>
          <text x="55" y="104" fill="#94a3b8" font-size="9" text-anchor="middle">New Tactics</text>
          <text x="55" y="117" fill="#94a3b8" font-size="9" text-anchor="middle">+450k Power</text>

          <circle cx="155" cy="68" r="16" fill="#0d131f" stroke="#b06bf9" stroke-width="3" />
          <text x="155" y="72" fill="#d8b4fe" font-size="10" font-weight="800" text-anchor="middle">LV 10</text>
          <text x="155" y="34" fill="#e2e8f0" font-size="10" font-weight="700" text-anchor="middle">Tactics+</text>
          <text x="155" y="104" fill="#94a3b8" font-size="9" text-anchor="middle">Core Upgrade</text>
          <text x="155" y="117" fill="#94a3b8" font-size="9" text-anchor="middle">High PvP ROI</text>

          <circle cx="265" cy="68" r="21" fill="#f0b429" stroke="#fef08a" stroke-width="3" />
          <text x="265" y="72" fill="#080c12" font-size="11" font-weight="900" text-anchor="middle">LV 20</text>
          <text x="265" y="29" fill="#ffd166" font-size="10" font-weight="900" text-anchor="middle">GOLDEN RULE</text>
          <text x="265" y="108" fill="#2ecc71" font-size="9.5" font-weight="800" text-anchor="middle">+7.5% ALL STATS</text>
          <text x="265" y="121" fill="#cbd5e1" font-size="8.6" text-anchor="middle">Whole Troop Type</text>

          <circle cx="365" cy="68" r="16" fill="#0d131f" stroke="#f43f5e" stroke-width="3" />
          <text x="365" y="72" fill="#fb7185" font-size="10" font-weight="800" text-anchor="middle">LV 30</text>
          <text x="365" y="34" fill="#fb7185" font-size="10" font-weight="700" text-anchor="middle">Endgame</text>
          <text x="365" y="104" fill="#94a3b8" font-size="9" text-anchor="middle">Max Awakening</text>
          <text x="365" y="117" fill="#94a3b8" font-size="9" text-anchor="middle">Top 1% PvP</text>
        </svg>`
    },
    {
      id: 'drone-chips',
      cat: 'advanced',
      badge: 'ADVANCED',
      file: 's1821-drone-skill-chips',
      title: 'Tactical Drone Skill Chip Breakpoints',
      subtitle: 'Strict Type Matching • ★2 / ★5 / ★8 Gold Chip Power Spikes',
      desc: 'Never mix Air chips on a Tank squad. Keep your 4 Gold Skill Chips balanced in stars and aim for ★2, ★5, and ★8 breakpoints.',
      svg: `
        <svg viewBox="0 0 420 156" xmlns="http://www.w3.org/2000/svg">
          <rect x="12" y="14" width="92" height="72" rx="8" fill="#151f31" stroke="#f43f5e" />
          <text x="58" y="38" fill="#fb7185" font-size="9.5" font-weight="800" text-anchor="middle">1. ATTACK</text>
          <text x="58" y="56" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Priority #1</text>
          <text x="58" y="72" fill="#94a3b8" font-size="8" text-anchor="middle">Direct Burst</text>

          <rect x="113" y="14" width="92" height="72" rx="8" fill="#151f31" stroke="#f0b429" />
          <text x="159" y="38" fill="#ffd166" font-size="9.5" font-weight="800" text-anchor="middle">2. INITIAL</text>
          <text x="159" y="56" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Priority #2</text>
          <text x="159" y="72" fill="#94a3b8" font-size="8" text-anchor="middle">Opening Tempo</text>

          <rect x="214" y="14" width="92" height="72" rx="8" fill="#151f31" stroke="#2ecc71" />
          <text x="260" y="38" fill="#2ecc71" font-size="9.5" font-weight="800" text-anchor="middle">3. DEFENSE</text>
          <text x="260" y="56" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Priority #3</text>
          <text x="260" y="72" fill="#94a3b8" font-size="8" text-anchor="middle">Shield / Mitig.</text>

          <rect x="315" y="14" width="92" height="72" rx="8" fill="#151f31" stroke="#38bdf8" />
          <text x="361" y="38" fill="#38bdf8" font-size="9.5" font-weight="800" text-anchor="middle">4. INTERFERE</text>
          <text x="361" y="56" fill="#cbd5e1" font-size="8.5" text-anchor="middle">Priority #4</text>
          <text x="361" y="72" fill="#94a3b8" font-size="8" text-anchor="middle">Enemy Debuff</text>

          <rect x="12" y="100" width="395" height="44" rx="8" fill="#101724" stroke="#f0b429" stroke-dasharray="4 3" />
          <text x="210" y="119" fill="#ffd166" font-size="10" font-weight="800" text-anchor="middle">MAJOR STAR BREAKPOINTS: ★2 → ★5 → ★8 (GOLD CHIPS)</text>
          <text x="210" y="135" fill="#94a3b8" font-size="8.8" text-anchor="middle">Push Chip Lab to Lv 20 asap • Only equip chips matching Squad 1 Troop Type</text>
        </svg>`
    },
    {
      id: 'vs-duel-cheatsheet',
      cat: 'events',
      badge: 'ALLIANCE VS',
      file: 's1821-vs-duel-schedule',
      title: 'VS Alliance Duel 6-Day Spend Matrix',
      subtitle: 'Server #1821 Save & Release Calendar (Resets 00:00 UTC-2)',
      desc: 'Never burn speedups or shards on the wrong day. Follow this cheat sheet to hit 7.2M daily VS chests effortlessly.',
      svg: `
        <svg viewBox="0 0 420 198" xmlns="http://www.w3.org/2000/svg">
          ${[
            { d: 'MON (1VP)', t: 'Radar Training', s: 'Stacked Radar • Stamina • Drone Data', col: '#38bdf8', x: 10, y: 10 },
            { d: 'TUE (2VP)', t: 'Base Expansion', s: 'Pop Buildings • Build Speedups • UR Trucks', col: '#2ecc71', x: 215, y: 10 },
            { d: 'WED (2VP)', t: 'Age of Science', s: 'Research • Valor Badges • Drone Chests', col: '#b06bf9', x: 10, y: 72 },
            { d: 'THU (2VP)', t: 'Train Heroes', s: 'Hero Shards • EXP • Skill Medals • Tavern', col: '#f0b429', x: 215, y: 72 },
            { d: 'FRI (2VP)', t: 'Total Mobilization', s: 'Troop Promo Waterfall • Any Speedups', col: '#f97316', x: 10, y: 134 },
            { d: 'SAT (4VP)', t: 'Enemy Buster', s: 'PvP Kills • Small Batch Heal • 24h SHIELD!', col: '#f43f5e', x: 215, y: 134 }
          ].map((c) => `
            <rect x="${c.x}" y="${c.y}" width="195" height="54" rx="7" fill="#141c2b" stroke="${c.col}" stroke-width="1.5" />
            <text x="${c.x + 10}" y="${c.y + 18}" fill="${c.col}" font-size="9.5" font-weight="900">${c.d} — ${c.t.toUpperCase()}</text>
            <text x="${c.x + 10}" y="${c.y + 38}" fill="#cbd5e1" font-size="8.6">${c.s}</text>
          `).join('')}
        </svg>`
    },
    {
      id: 'desert-storm-dl',
      cat: 'events',
      badge: 'DESERT STORM',
      file: 's1821-desert-storm-map',
      title: 'Desert Storm 11-Building Tactical Map',
      subtitle: 'Phase 1 Flanks (0-10m) • Phase 2 Silo & Arsenal (10m+) • Final 60s Steal',
      desc: 'Ready-to-post alliance briefing map showing Hospitals, Refineries, Science Centers, and Center 10-minute Shield structures.',
      svg: `
        <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="400" height="240" rx="8" fill="#0d131f" />
          <rect x="160" y="20" width="80" height="200" rx="10" fill="rgba(240,180,41,0.08)" stroke="#f0b429" stroke-dasharray="4 3" />
          <text x="200" y="14" fill="#f0b429" font-size="8.5" font-weight="800" text-anchor="middle">CENTER OPENS 10:00</text>
          ${window.LW.data.DESERT_STORM.buildings.map((b) => {
            const isSilo = b.id === 'C1';
            const stroke = isSilo ? '#f0b429' : b.zone === 'Center' ? '#b06bf9' : b.name.includes('Hospital') ? '#2ecc71' : '#38bdf8';
            const r = isSilo ? 20 : 15;
            return `
              <circle cx="${b.x}" cy="${b.y - 2}" r="${r}" fill="#151f31" stroke="${stroke}" stroke-width="2" />
              <text x="${b.x}" y="${b.y + 1}" fill="#ffffff" font-size="9" font-weight="900" text-anchor="middle">${b.id}</text>
              <text x="${b.x}" y="${b.y + r + 9}" fill="#cbd5e1" font-size="7.5" text-anchor="middle">${b.name.replace('West ', '').replace('East ', '')}</text>
            `;
          }).join('')}
        </svg>`
    },
    {
      id: 'ur-promo-timeline',
      cat: 'seasons',
      badge: 'SEASONS 1–5',
      file: 's1821-ur-promotion-roadmap',
      title: 'Seasons 1–5 UR Hero Promotion Roadmap',
      subtitle: 'Mason (S1) → Violet (S2) → Scarlett (S3) → Sarah (S4) → Venom (S5)',
      desc: 'Plan your SSR 5-star shards and Legendary Hero Badges across all 5 seasons without wasting resources.',
      svg: `
        <svg viewBox="0 0 420 120" xmlns="http://www.w3.org/2000/svg">
          <line x1="34" y1="50" x2="386" y2="50" stroke="#2c3a52" stroke-width="4" />
          ${[
            { s: 'S1', name: 'Mason', type: 'Tank UR', col: '#ef4444' },
            { s: 'S2', name: 'Violet', type: 'Tank UR', col: '#38bdf8' },
            { s: 'S3', name: 'Scarlett', type: 'Tank UR', col: '#eab308' },
            { s: 'S4', name: 'Sarah', type: 'Air UR', col: '#b06bf9' },
            { s: 'S5', name: 'Venom', type: 'Missile UR', col: '#f97316' }
          ].map((item, i) => {
            const x = 44 + i * 83;
            return `
              <circle cx="${x}" cy="50" r="16" fill="#0d131f" stroke="${item.col}" stroke-width="3" />
              <text x="${x}" y="54" fill="${item.col}" font-size="10" font-weight="900" text-anchor="middle">${item.s}</text>
              <text x="${x}" y="84" fill="#f8fafc" font-size="10.5" font-weight="800" text-anchor="middle">${item.name}</text>
              <text x="${x}" y="99" fill="#94a3b8" font-size="8.5" text-anchor="middle">${item.type}</text>
            `;
          }).join('')}
        </svg>`
    }
  ];

  // Also add individual Season 1-5 Resource Loop Infographics directly to the Download Vault!
  window.LW.data.SEASONS.filter((s) => s.id !== 'pre').forEach((s) => {
    GRAPHICS.push({
      id: `season-${s.id}`,
      cat: 'seasons',
      badge: s.num,
      file: `s1821-${s.id}-loop`,
      title: s.name,
      subtitle: `${s.theme} • ${s.urPromo}`,
      desc: `Resistance Gate: ${s.resistanceStat}. ${s.proTip}`,
      svg: `
        <svg viewBox="0 0 420 124" xmlns="http://www.w3.org/2000/svg">
          ${s.loop.map((step, i) => {
            const x = 10 + i * 102;
            return `
              <rect x="${x}" y="18" width="90" height="84" rx="9" fill="#131c2c" stroke="${s.accent}" stroke-width="1.8" />
              <circle cx="${x + 16}" cy="34" r="10" fill="${s.accent}" />
              <text x="${x + 16}" y="38" fill="#080c12" font-size="10" font-weight="900" text-anchor="middle">${i + 1}</text>
              <text x="${x + 45}" y="64" fill="#f8fafc" font-size="9.5" font-weight="800" text-anchor="middle">${step.label}</text>
              <text x="${x + 45}" y="82" fill="#94a3b8" font-size="7.8" text-anchor="middle">${step.sub}</text>
              ${i < 3 ? `<path d="M ${x + 92} 60 L ${x + 100} 60" stroke="${s.accent}" stroke-width="2.2" /><polygon points="${x + 102},60 ${x + 97},56 ${x + 97},64" fill="${s.accent}" />` : ''}
            `;
          }).join('')}
        </svg>`
    });
  });

  function renderGrid() {
    const out = container.querySelector('#infographicGrid');
    const items = activeCat === 'all' ? GRAPHICS : GRAPHICS.filter((g) => g.cat === activeCat);

    out.innerHTML = items.map((g) => `
      <article class="card" data-graphic-id="${g.id}">
        <div class="row-between" style="align-items:flex-start;">
          <div>
            <span class="badge ${g.cat === 'basic' ? 'badge-success' : g.cat === 'advanced' ? 'badge-ur' : 'badge-muted'}">${g.badge}</span>
            <h3 style="margin:6px 0 3px;font-family:var(--font-display);font-size:1.05rem;text-transform:uppercase;">${g.title}</h3>
          </div>
        </div>
        <p class="text-xs text-muted mt-0">${g.desc}</p>
        <div class="svg-frame mt-8" data-svg-wrap="${g.id}">${g.svg}</div>
        <div class="dl-bar">
          <span class="text-xs text-dim mono">HD PNG (3x) • SERVER #1821 STAMPED</span>
          <div class="row-wrap">
            <button class="btn btn-primary btn-sm" data-dl-png="${g.id}">${ico.download} Download PNG</button>
            <button class="btn btn-secondary btn-sm" data-dl-svg="${g.id}">SVG</button>
          </div>
        </div>
      </article>
    `).join('');

    out.querySelectorAll('[data-dl-png]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = GRAPHICS.find((x) => x.id === btn.dataset.dlPng);
        const svgEl = out.querySelector(`[data-svg-wrap="${g.id}"] svg`);
        if (g && svgEl) window.LW.exporter.downloadPng(svgEl, g.file, g.title, g.subtitle);
      });
    });

    out.querySelectorAll('[data-dl-svg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = GRAPHICS.find((x) => x.id === btn.dataset.dlSvg);
        const svgEl = out.querySelector(`[data-svg-wrap="${g.id}"] svg`);
        if (g && svgEl) window.LW.exporter.downloadSvg(svgEl, g.file, g.title, g.subtitle);
      });
    });
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">WARZONE #1821 MEDIA VAULT • ${GRAPHICS.length} GRAPHICS</span>
      <h1>Infographics &amp; Download Center</h1>
      <p>Every basic, advanced, Desert Storm, VS Duel, and Season 1–5 infographic — tap <strong>Download PNG</strong> to save crisp HD images stamped for Server #1821 alliance chat.</p>
    </div>

    <div class="filter-bar" id="infoFilterBar" style="margin-bottom:14px;">
      <button class="chip active" data-cat="all">All (${GRAPHICS.length})</button>
      <button class="chip" data-cat="basic">Basic Guides</button>
      <button class="chip" data-cat="advanced">Advanced &amp; Formulas</button>
      <button class="chip" data-cat="events">VS &amp; Desert Storm</button>
      <button class="chip" data-cat="seasons">Seasons 1–5</button>
    </div>

    <div class="stack" id="infographicGrid"></div>
  `;

  const bar = container.querySelector('#infoFilterBar');
  bar.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.cat;
      renderGrid();
    });
  });

  renderGrid();
};
