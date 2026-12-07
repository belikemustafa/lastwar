window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.infographics = function (container) {
  const ico = window.LW.icons;
  let activeCat = 'all';

  // High-detail visual infographics with minimal, crisp, simple text — downloadable as HD JPEG (.jpg)!
  const GRAPHICS = [
    {
      id: 'counter-triangle',
      cat: 'basic',
      badge: 'BASIC',
      file: 's1821-counters-aura',
      title: 'TROOP COUNTERS & AURA',
      subtitle: '±20% Counter • +20% 5-Same Squad',
      svg: `
        <svg viewBox="0 0 440 238" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="ag" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f0b429" />
            </marker>
          </defs>
          <!-- Counter Triangle Left -->
          <path d="M 118 66 L 68 152" stroke="#f0b429" stroke-width="3" fill="none" marker-end="url(#ag)" />
          <path d="M 96 184 L 196 184" stroke="#f0b429" stroke-width="3" fill="none" marker-end="url(#ag)" />
          <path d="M 222 152 L 172 66" stroke="#f0b429" stroke-width="3" fill="none" marker-end="url(#ag)" />

          <rect x="86" y="14" width="118" height="50" rx="8" fill="#102a1d" stroke="#2ecc71" stroke-width="2.2" />
          <text x="145" y="36" fill="#2ecc71" font-size="13" font-weight="900" text-anchor="middle">TANK</text>
          <text x="145" y="52" fill="#cbd5e1" font-size="9" font-weight="700" text-anchor="middle">Beats Missile</text>

          <rect x="10" y="156" width="106" height="50" rx="8" fill="#2b0c16" stroke="#f43f5e" stroke-width="2.2" />
          <text x="63" y="178" fill="#fb7185" font-size="12.5" font-weight="900" text-anchor="middle">MISSILE</text>
          <text x="63" y="194" fill="#cbd5e1" font-size="9" font-weight="700" text-anchor="middle">Beats Air</text>

          <rect x="176" y="156" width="106" height="50" rx="8" fill="#0b2538" stroke="#38bdf8" stroke-width="2.2" />
          <text x="229" y="178" fill="#38bdf8" font-size="12.5" font-weight="900" text-anchor="middle">AIRCRAFT</text>
          <text x="229" y="194" fill="#cbd5e1" font-size="9" font-weight="700" text-anchor="middle">Beats Tank</text>

          <rect x="102" y="106" width="86" height="24" rx="5" fill="#1b2434" stroke="#f0b429" />
          <text x="145" y="122" fill="#ffd166" font-size="10" font-weight="900" text-anchor="middle">±20% DMG</text>

          <!-- Aura Meter Right -->
          <rect x="298" y="14" width="132" height="206" rx="9" fill="#111927" stroke="#2a3950" stroke-width="1.5" />
          <text x="364" y="35" fill="#ffd166" font-size="10.5" font-weight="900" text-anchor="middle">SQUAD AURA</text>
          ${[
            { l: '5 SAME', v: '+20%', w: 108, col: '#2ecc71', y: 50 },
            { l: '4 SAME', v: '+15%', w: 82, col: '#f0b429', y: 90 },
            { l: '3 + 2', v: '+15%', w: 82, col: '#f0b429', y: 130 },
            { l: '3 SAME', v: '+10%', w: 56, col: '#38bdf8', y: 170 }
          ].map((a) => `
            <text x="310" y="${a.y + 11}" fill="#e2e8f0" font-size="9" font-weight="800">${a.l}</text>
            <text x="418" y="${a.y + 11}" fill="${a.col}" font-size="9.5" font-weight="900" text-anchor="end">${a.v}</text>
            <rect x="310" y="${a.y + 16}" width="108" height="8" rx="3" fill="#080c12" />
            <rect x="310" y="${a.y + 16}" width="${a.w}" height="8" rx="3" fill="${a.col}" />
          `).join('')}
        </svg>`
    },
    {
      id: 'hero-upgrade-gear',
      cat: 'basic',
      badge: 'HEROES & GEAR',
      file: 's1821-hero-gear-priority',
      title: 'HERO & GEAR UPGRADE PRIORITY',
      subtitle: 'Top Carries First • Mythic Gear Order by Role',
      svg: `
        <svg viewBox="0 0 440 226" xmlns="http://www.w3.org/2000/svg">
          <!-- Left: Top Squad Priorities -->
          <rect x="10" y="10" width="204" height="206" rx="9" fill="#111927" stroke="#f0b429" stroke-width="1.6" />
          <text x="112" y="30" fill="#ffd166" font-size="10.5" font-weight="900" text-anchor="middle">MAX TO 5★ + EW 20 FIRST</text>
          ${[
            { t: 'TANK', h: 'Kimberly → Murphy → Stetmann', col: '#2ecc71', y: 44 },
            { t: 'AIRCRAFT', h: 'DVA → Lucius → Schuyler', col: '#38bdf8', y: 98 },
            { t: 'MISSILE', h: 'Tesla → Adam → Swift', col: '#f43f5e', y: 152 }
          ].map((r) => `
            <rect x="20" y="${r.y}" width="184" height="44" rx="6" fill="#0b1019" stroke="${r.col}" />
            <text x="30" y="${r.y + 17}" fill="${r.col}" font-size="9.5" font-weight="900">${r.t} SQUAD</text>
            <text x="30" y="${r.y + 34}" fill="#f8fafc" font-size="9.5" font-weight="700">${r.h}</text>
          `).join('')}

          <!-- Right: Gear Visual Grid -->
          <rect x="226" y="10" width="204" height="98" rx="9" fill="#111927" stroke="#f43f5e" stroke-width="1.6" />
          <text x="328" y="29" fill="#fb7185" font-size="10" font-weight="900" text-anchor="middle">DPS GEAR ORDER (1 → 4)</text>
          ${['1. RAILGUN', '2. CHIP', '3. RADAR', '4. ARMOR'].map((g, i) => `
            <rect x="${236 + (i % 2) * 94}" y="${38 + Math.floor(i / 2) * 32}" width="88" height="25" rx="5" fill="${i === 0 ? '#3b0714' : '#0b1019'}" stroke="${i === 0 ? '#f43f5e' : '#334155'}" />
            <text x="${280 + (i % 2) * 94}" y="${54 + Math.floor(i / 2) * 32}" fill="${i === 0 ? '#ffd166' : '#cbd5e1'}" font-size="8.8" font-weight="800" text-anchor="middle">${g}</text>
          `).join('')}

          <rect x="226" y="118" width="204" height="98" rx="9" fill="#111927" stroke="#2ecc71" stroke-width="1.6" />
          <text x="328" y="137" fill="#2ecc71" font-size="10" font-weight="900" text-anchor="middle">TANK GEAR ORDER (1 → 4)</text>
          ${['1. RADAR', '2. ARMOR', '3. CHIP', '4. RAILGUN'].map((g, i) => `
            <rect x="${236 + (i % 2) * 94}" y="${146 + Math.floor(i / 2) * 32}" width="88" height="25" rx="5" fill="${i === 0 ? '#102a1d' : '#0b1019'}" stroke="${i === 0 ? '#2ecc71' : '#334155'}" />
            <text x="${280 + (i % 2) * 94}" y="${162 + Math.floor(i / 2) * 32}" fill="${i === 0 ? '#ffd166' : '#cbd5e1'}" font-size="8.8" font-weight="800" text-anchor="middle">${g}</text>
          `).join('')}
        </svg>`
    },
    {
      id: 'gorilla-blueprint',
      cat: 'powerups',
      badge: 'OVERLORD GORILLA',
      file: 's1821-overlord-gorilla',
      title: 'OVERLORD GORILLA PRIORITY',
      subtitle: 'Rookie Partner I Deploy • Strict Skill Badge Order',
      svg: `
        <svg viewBox="0 0 440 232" xmlns="http://www.w3.org/2000/svg">
          <!-- Training Gate Top -->
          <rect x="10" y="10" width="420" height="72" rx="9" fill="#111927" stroke="#f0b429" stroke-width="1.6" />
          <text x="220" y="28" fill="#ffd166" font-size="10" font-weight="900" text-anchor="middle">UNLOCK DEPLOYMENT: ROOKIE PARTNER I (ALL 3 LINES LV 100)</text>
          <rect x="22" y="38" width="124" height="34" rx="6" fill="#0b1019" stroke="#38bdf8" />
          <text x="84" y="53" fill="#38bdf8" font-size="10" font-weight="900" text-anchor="middle">300K</text>
          <text x="84" y="65" fill="#94a3b8" font-size="8" text-anchor="middle">GUIDEBOOKS</text>

          <rect x="158" y="38" width="124" height="34" rx="6" fill="#0b1019" stroke="#2ecc71" />
          <text x="220" y="53" fill="#2ecc71" font-size="10" font-weight="900" text-anchor="middle">1,800</text>
          <text x="220" y="65" fill="#94a3b8" font-size="8" text-anchor="middle">CERTIFICATES</text>

          <rect x="294" y="38" width="124" height="34" rx="6" fill="#0b1019" stroke="#f43f5e" />
          <text x="356" y="53" fill="#fb7185" font-size="10" font-weight="900" text-anchor="middle">24 BADGES</text>
          <text x="356" y="65" fill="#ffd166" font-size="8" font-weight="700" text-anchor="middle">BUY IN ALL SHOPS!</text>

          <!-- Skill Order Bottom -->
          <text x="220" y="104" fill="#f8fafc" font-size="10.5" font-weight="900" text-anchor="middle">SKILL BADGE PRIORITY (1 → 4)</text>
          ${[
            { n: '#1', name: 'BRUTAL ROAR', sub: 'Enemy Debuff', col: '#f0b429', x: 10 },
            { n: '#2', name: "OVERLORD ARMOR", sub: 'Dmg Reduction', col: '#2ecc71', x: 118 },
            { n: '#3', name: 'FURIOUS HUNT', sub: 'Attack Boost', col: '#38bdf8', x: 226 },
            { n: '#4', name: 'RIOT SHOT', sub: 'Upgrade Last', col: '#64748b', x: 334 }
          ].map((sk, i) => `
            <rect x="${sk.x}" y="114" width="96" height="72" rx="8" fill="#111927" stroke="${sk.col}" stroke-width="1.8" />
            <circle cx="${sk.x + 18}" cy="132" r="10" fill="${sk.col}" />
            <text x="${sk.x + 18}" y="136" fill="#080c12" font-size="8.5" font-weight="900" text-anchor="middle">${sk.n}</text>
            <text x="${sk.x + 48}" y="158" fill="#ffffff" font-size="8.5" font-weight="900" text-anchor="middle">${sk.name}</text>
            <text x="${sk.x + 48}" y="174" fill="#94a3b8" font-size="8" text-anchor="middle">${sk.sub}</text>
            ${i < 3 ? `<polygon points="${sk.x + 106},150 ${sk.x + 99},145 ${sk.x + 99},155" fill="#f0b429" />` : ''}
          `).join('')}

          <rect x="10" y="196" width="420" height="26" rx="6" fill="#102a1d" stroke="#2ecc71" />
          <text x="220" y="213" fill="#a7f3d0" font-size="9" font-weight="800" text-anchor="middle">AUTO SKILL: EXPERT OVERLORD (LV 51) • TRAIN ALL 3 TRACKS EVENLY</text>
        </svg>`
    },
    {
      id: 'decorations-tier',
      cat: 'powerups',
      badge: 'DECORATIONS',
      file: 's1821-decorations-priority',
      title: 'UR DECORATIONS TIER LIST',
      subtitle: 'Golden Rule: Push ALL S+ & A Decos to LV 3 Before LV 4+',
      svg: `
        <svg viewBox="0 0 440 226" xmlns="http://www.w3.org/2000/svg">
          ${[
            { tier: 'S+', stat: 'DAMAGE REDUCTION', ex: 'Win 2025/2026 • Torch Relay • Rock The End • Joyful Bunny', act: 'LV 3 FIRST', col: '#f0b429', y: 10 },
            { tier: 'A', stat: 'SKILL DAMAGE', ex: 'Tower of Victory • Eternal Pyramid • Skill UR Decos', act: 'LV 3 SECOND', col: '#2ecc71', y: 66 },
            { tier: 'B', stat: 'CRITICAL DAMAGE', ex: 'Holiday / Cheese Crit UR Decos', act: 'LV 3 THIRD', col: '#38bdf8', y: 122 },
            { tier: 'C', stat: 'PURPLE / BLUE', ex: 'SSR & SR Flat Stat Decos', act: 'NO UNIVERSAL', col: '#ef4444', y: 178 }
          ].map((r) => `
            <rect x="10" y="${r.y}" width="420" height="46" rx="8" fill="#111927" stroke="${r.col}" stroke-width="1.6" />
            <rect x="18" y="${r.y + 8}" width="38" height="30" rx="5" fill="${r.col}" />
            <text x="37" y="${r.y + 28}" fill="#080c12" font-size="13" font-weight="900" text-anchor="middle">${r.tier}</text>
            <text x="66" y="${r.y + 20}" fill="#ffffff" font-size="10.5" font-weight="900">${r.stat}</text>
            <text x="66" y="${r.y + 36}" fill="#94a3b8" font-size="8.4">${r.ex}</text>
            <rect x="334" y="${r.y + 11}" width="88" height="24" rx="5" fill="#0b1019" stroke="${r.col}" />
            <text x="378" y="${r.y + 26}" fill="${r.col}" font-size="8.5" font-weight="900" text-anchor="middle">${r.act}</text>
          `).join('')}
        </svg>`
    },
    {
      id: 'tactics-cards-guide',
      cat: 'powerups',
      badge: 'TACTICS CARDS',
      file: 's1821-tactics-cards',
      title: 'SEASON 4 TACTICS CARDS GUIDE',
      subtitle: 'Always Equip FULL Matching Sets • Never Mix Half-Sets',
      svg: `
        <svg viewBox="0 0 440 212" xmlns="http://www.w3.org/2000/svg">
          <!-- Weeks 1-2 -->
          <rect x="10" y="10" width="204" height="122" rx="9" fill="#111927" stroke="#2ecc71" stroke-width="1.8" />
          <text x="112" y="30" fill="#2ecc71" font-size="10.5" font-weight="900" text-anchor="middle">WEEKS 1–2: PVE FIRST</text>
          <rect x="22" y="42" width="180" height="34" rx="6" fill="#102a1d" stroke="#2ecc71" />
          <text x="112" y="63" fill="#ffffff" font-size="10" font-weight="800" text-anchor="middle">PURGATORY / RAID SET</text>
          <text x="112" y="96" fill="#cbd5e1" font-size="8.8" text-anchor="middle">Clear Season Mobs &amp; Bosses</text>
          <text x="112" y="114" fill="#94a3b8" font-size="8.5" text-anchor="middle">Unlock Higher Card Drops Faster</text>

          <!-- Mid-Late PvP -->
          <rect x="226" y="10" width="204" height="122" rx="9" fill="#111927" stroke="#f0b429" stroke-width="1.8" />
          <text x="328" y="30" fill="#ffd166" font-size="10.5" font-weight="900" text-anchor="middle">WAR PHASE: FULL PVP SET</text>
          <rect x="238" y="42" width="180" height="34" rx="6" fill="#0b2538" stroke="#38bdf8" />
          <text x="328" y="57" fill="#38bdf8" font-size="9.5" font-weight="900" text-anchor="middle">QUICK MARCH ("BOOT")</text>
          <text x="328" y="70" fill="#cbd5e1" font-size="8" text-anchor="middle">Active Fighters • KD • Desert Storm</text>

          <rect x="238" y="84" width="180" height="36" rx="6" fill="#2b0c16" stroke="#f43f5e" />
          <text x="328" y="100" fill="#fb7185" font-size="9.5" font-weight="900" text-anchor="middle">BLOODY RECOVERY</text>
          <text x="328" y="113" fill="#cbd5e1" font-size="8" text-anchor="middle">Whales • Rally Leads • Garrisons</text>

          <!-- Bottom Sub-Stat Bar -->
          <rect x="10" y="144" width="420" height="56" rx="8" fill="#0b1019" stroke="#b06bf9" stroke-width="1.5" />
          <text x="220" y="166" fill="#d8b4fe" font-size="10" font-weight="900" text-anchor="middle">KEEP: MAIN TROOP ATK% • DEF% • CASUALTY REDUCTION</text>
          <text x="220" y="185" fill="#94a3b8" font-size="8.8" text-anchor="middle">DISMANTLE: Blue/Green Clutter &amp; Iron/Food Resource Cards • Core UR Cards Stay Forever</text>
        </svg>`
    },
    {
      id: 'squad-positioning',
      cat: 'basic',
      badge: 'BASIC',
      file: 's1821-positioning',
      title: '2-FRONT / 3-BACK PLACEMENT',
      subtitle: 'Shields Front • Main Carry Protected Back',
      svg: `
        <svg viewBox="0 0 440 206" xmlns="http://www.w3.org/2000/svg">
          <rect x="14" y="12" width="174" height="182" rx="9" fill="#0d1726" stroke="#38bdf8" stroke-dasharray="5 4" />
          <text x="101" y="30" fill="#38bdf8" font-size="10.5" font-weight="900" text-anchor="middle">BACK ROW (3 DPS/BUFF)</text>
          <rect x="28" y="42" width="146" height="40" rx="6" fill="#151f31" stroke="#f0b429" stroke-width="1.8" />
          <text x="101" y="60" fill="#ffd166" font-size="10.5" font-weight="900" text-anchor="middle">B1: MAIN CARRY</text>
          <text x="101" y="74" fill="#cbd5e1" font-size="8.8" text-anchor="middle">Kim / DVA / Tesla</text>
          <rect x="28" y="92" width="146" height="40" rx="6" fill="#151f31" stroke="#b06bf9" />
          <text x="101" y="110" fill="#d8b4fe" font-size="10.5" font-weight="900" text-anchor="middle">B2: BUFF / STUN</text>
          <text x="101" y="124" fill="#cbd5e1" font-size="8.8" text-anchor="middle">Marshall / Schuyler / Swift</text>
          <rect x="28" y="142" width="146" height="40" rx="6" fill="#151f31" stroke="#38bdf8" />
          <text x="101" y="160" fill="#38bdf8" font-size="10.5" font-weight="900" text-anchor="middle">B3: SUB DPS</text>
          <text x="101" y="174" fill="#cbd5e1" font-size="8.8" text-anchor="middle">Stetmann / Morrison / Fiona</text>

          <rect x="208" y="24" width="148" height="158" rx="9" fill="#0d1f17" stroke="#2ecc71" stroke-dasharray="5 4" />
          <text x="282" y="42" fill="#2ecc71" font-size="10.5" font-weight="900" text-anchor="middle">FRONT ROW (2 TANKS)</text>
          <rect x="220" y="56" width="124" height="50" rx="6" fill="#102a1d" stroke="#2ecc71" stroke-width="1.8" />
          <text x="282" y="77" fill="#ffffff" font-size="10.5" font-weight="900" text-anchor="middle">F1: MAIN SHIELD</text>
          <text x="282" y="93" fill="#a7f3d0" font-size="8.8" text-anchor="middle">Murphy / Lucius / Adam</text>
          <rect x="220" y="118" width="124" height="50" rx="6" fill="#102a1d" stroke="#2ecc71" />
          <text x="282" y="139" fill="#ffffff" font-size="10.5" font-weight="900" text-anchor="middle">F2: OFF TANK</text>
          <text x="282" y="155" fill="#a7f3d0" font-size="8.8" text-anchor="middle">Williams / Carlie / McG</text>

          <text x="396" y="94" fill="#fb7185" font-size="10.5" font-weight="900" text-anchor="middle">ENEMY</text>
          <text x="396" y="108" fill="#fb7185" font-size="10.5" font-weight="900" text-anchor="middle">FIRE</text>
          <path d="M 424 120 L 364 120" stroke="#fb7185" stroke-width="3.5" />
          <polygon points="358,120 370,113 370,127" fill="#fb7185" />
        </svg>`
    },
    {
      id: 'ew-ladder',
      cat: 'advanced',
      badge: 'EXCLUSIVE WEAPONS',
      file: 's1821-ew-breakpoints',
      title: 'EXCLUSIVE WEAPON SPIKE MAP',
      subtitle: 'Target Lv 1 → Lv 10 → Lv 20 (+7.5% Whole Class)',
      svg: `
        <svg viewBox="0 0 440 154" xmlns="http://www.w3.org/2000/svg">
          <line x1="40" y1="70" x2="400" y2="70" stroke="#2c3a52" stroke-width="6" stroke-linecap="round" />
          <line x1="40" y1="70" x2="296" y2="70" stroke="#f0b429" stroke-width="6" stroke-linecap="round" />
          <circle cx="62" cy="70" r="18" fill="#0d131f" stroke="#38bdf8" stroke-width="3" />
          <text x="62" y="74" fill="#38bdf8" font-size="10.5" font-weight="900" text-anchor="middle">LV 1</text>
          <text x="62" y="34" fill="#e2e8f0" font-size="10" font-weight="800" text-anchor="middle">UNLOCK</text>
          <text x="62" y="108" fill="#94a3b8" font-size="9" text-anchor="middle">New Tactics</text>

          <circle cx="166" cy="70" r="18" fill="#0d131f" stroke="#b06bf9" stroke-width="3" />
          <text x="166" y="74" fill="#d8b4fe" font-size="10.5" font-weight="900" text-anchor="middle">LV 10</text>
          <text x="166" y="34" fill="#e2e8f0" font-size="10" font-weight="800" text-anchor="middle">UPGRADE</text>
          <text x="166" y="108" fill="#94a3b8" font-size="9" text-anchor="middle">Tactics+</text>

          <circle cx="278" cy="70" r="23" fill="#f0b429" stroke="#fef08a" stroke-width="3" />
          <text x="278" y="74" fill="#080c12" font-size="11.5" font-weight="900" text-anchor="middle">LV 20</text>
          <text x="278" y="28" fill="#ffd166" font-size="10.5" font-weight="900" text-anchor="middle">GOLDEN GOAL</text>
          <text x="278" y="112" fill="#2ecc71" font-size="10" font-weight="900" text-anchor="middle">+7.5% ALL CLASS</text>
          <text x="278" y="126" fill="#cbd5e1" font-size="8.5" text-anchor="middle">HP • ATK • DEF</text>

          <circle cx="382" cy="70" r="18" fill="#0d131f" stroke="#f43f5e" stroke-width="3" />
          <text x="382" y="74" fill="#fb7185" font-size="10.5" font-weight="900" text-anchor="middle">LV 30</text>
          <text x="382" y="34" fill="#fb7185" font-size="10" font-weight="800" text-anchor="middle">ENDGAME</text>
          <text x="382" y="108" fill="#94a3b8" font-size="9" text-anchor="middle">Max Spike</text>
        </svg>`
    },
    {
      id: 'drone-chips',
      cat: 'advanced',
      badge: 'TACTICAL DRONE',
      file: 's1821-drone-chips',
      title: 'DRONE SKILL CHIPS & STARS',
      subtitle: 'Match Squad Class • ★2 → ★5 → ★8 Spikes',
      svg: `
        <svg viewBox="0 0 440 160" xmlns="http://www.w3.org/2000/svg">
          ${[
            { n: '1. ATTACK', sub: 'Max First', col: '#f43f5e', x: 12 },
            { n: '2. INITIAL', sub: 'Fast Start', col: '#f0b429', x: 118 },
            { n: '3. DEFENSE', sub: 'Shields', col: '#2ecc71', x: 224 },
            { n: '4. INTERFERE', sub: 'Debuff', col: '#38bdf8', x: 330 }
          ].map((c) => `
            <rect x="${c.x}" y="14" width="98" height="72" rx="8" fill="#111927" stroke="${c.col}" stroke-width="1.8" />
            <text x="${c.x + 49}" y="44" fill="${c.col}" font-size="10" font-weight="900" text-anchor="middle">${c.n}</text>
            <text x="${c.x + 49}" y="66" fill="#cbd5e1" font-size="8.8" text-anchor="middle">${c.sub}</text>
          `).join('')}
          <rect x="12" y="102" width="416" height="44" rx="8" fill="#0b1019" stroke="#f0b429" stroke-dasharray="4 3" />
          <text x="220" y="121" fill="#ffd166" font-size="10.5" font-weight="900" text-anchor="middle">GOLD CHIP SPIKES: ★2  →  ★5  →  ★8</text>
          <text x="220" y="137" fill="#94a3b8" font-size="8.8" text-anchor="middle">Chip Lab Lv 20 First • Never Mix Air Chips on Tank Squad</text>
        </svg>`
    },
    {
      id: 'vs-duel-cheatsheet',
      cat: 'events',
      badge: 'VS ALLIANCE DUEL',
      file: 's1821-vs-calendar',
      title: 'VS DUEL 6-DAY SPEND MATRIX',
      subtitle: 'Server #1821 Save & Release (Resets 00:00 UTC-2)',
      svg: `
        <svg viewBox="0 0 440 198" xmlns="http://www.w3.org/2000/svg">
          ${[
            { d: 'MON • 1VP', t: 'RADAR', s: 'Stacked Radar • Stamina • Drone', col: '#38bdf8', x: 10, y: 10 },
            { d: 'TUE • 2VP', t: 'BASE', s: 'Pop Builds • Speedups • UR Trucks', col: '#2ecc71', x: 225, y: 10 },
            { d: 'WED • 2VP', t: 'SCIENCE', s: 'Research • Valor • Drone Chests', col: '#b06bf9', x: 10, y: 72 },
            { d: 'THU • 2VP', t: 'HEROES', s: 'Shards • EXP • Medals • Tavern', col: '#f0b429', x: 225, y: 72 },
            { d: 'FRI • 2VP', t: 'TROOPS', s: 'Barracks Waterfall • Speedups', col: '#f97316', x: 10, y: 134 },
            { d: 'SAT • 4VP', t: 'KILL DAY', s: 'PvP Kills • Small Heals • SHIELD!', col: '#f43f5e', x: 225, y: 134 }
          ].map((c) => `
            <rect x="${c.x}" y="${c.y}" width="205" height="54" rx="7" fill="#111927" stroke="${c.col}" stroke-width="1.6" />
            <text x="${c.x + 10}" y="${c.y + 19}" fill="${c.col}" font-size="9.5" font-weight="900">${c.d} — ${c.t}</text>
            <text x="${c.x + 10}" y="${c.y + 39}" fill="#e2e8f0" font-size="8.8" font-weight="600">${c.s}</text>
          `).join('')}
        </svg>`
    },
    {
      id: 'desert-storm-dl',
      cat: 'events',
      badge: 'DESERT STORM',
      file: 's1821-desert-storm-map',
      title: 'DESERT STORM WAR MAP',
      subtitle: '0-10m Flanks & Hospitals • 10m+ Silo & Arsenal • 60s Steal',
      svg: `
        <svg viewBox="0 0 400 240" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="400" height="240" rx="8" fill="#3a2212" />
          <rect x="150" y="20" width="100" height="200" rx="10" fill="rgba(240,180,41,0.12)" stroke="#f0b429" stroke-dasharray="4 3" />
          <text x="200" y="14" fill="#f0b429" font-size="8.5" font-weight="900" text-anchor="middle">CENTER SHIELDS DROP 10:00</text>
          ${window.LW.data.DESERT_STORM.buildings.map((b) => {
            const bx = Math.round(b.rx * 400);
            const by = Math.round(24 + b.ry * 195);
            const isSilo = b.kind === 'silo';
            const stroke = isSilo ? '#f0b429' : b.kind === 'refinery' ? '#2ecc71' : b.zone === 'Center' ? '#b06bf9' : '#38bdf8';
            const r = isSilo ? 19 : 14;
            return `
              <circle cx="${bx}" cy="${by}" r="${r}" fill="#181c30" stroke="${stroke}" stroke-width="2" />
              <text x="${bx}" y="${by + 3}" fill="#ffffff" font-size="8.5" font-weight="900" text-anchor="middle">${b.rate}</text>
              <text x="${bx}" y="${by + r + 9}" fill="#fef3c7" font-size="7.2" font-weight="700" text-anchor="middle">${b.code}</text>
            `;
          }).join('')}
        </svg>`
    },
    {
      id: 'ur-promo-timeline',
      cat: 'seasons',
      badge: 'SEASONS 1–5',
      file: 's1821-ur-promotions',
      title: 'SSR → UR PROMOTION ROADMAP',
      subtitle: '5★ SSR + Legendary Badge per Season',
      svg: `
        <svg viewBox="0 0 440 124" xmlns="http://www.w3.org/2000/svg">
          <line x1="36" y1="50" x2="404" y2="50" stroke="#2c3a52" stroke-width="5" />
          ${[
            { s: 'S1', name: 'MASON', type: 'Tank UR', col: '#ef4444' },
            { s: 'S2', name: 'VIOLET', type: 'Tank UR', col: '#38bdf8' },
            { s: 'S3', name: 'SCARLETT', type: 'Tank UR', col: '#eab308' },
            { s: 'S4', name: 'SARAH', type: 'Air UR', col: '#b06bf9' },
            { s: 'S5', name: 'VENOM', type: 'Missile UR', col: '#f97316' }
          ].map((item, i) => {
            const x = 48 + i * 86;
            return `
              <circle cx="${x}" cy="50" r="17" fill="#0d131f" stroke="${item.col}" stroke-width="3.2" />
              <text x="${x}" y="54" fill="${item.col}" font-size="10.5" font-weight="900" text-anchor="middle">${item.s}</text>
              <text x="${x}" y="86" fill="#ffffff" font-size="10.5" font-weight="900" text-anchor="middle">${item.name}</text>
              <text x="${x}" y="102" fill="#94a3b8" font-size="8.5" text-anchor="middle">${item.type}</text>
            `;
          }).join('')}
        </svg>`
    }
  ];

  // Add all 5 Season Resource Loops as clean low-text JPEG infographics
  window.LW.data.SEASONS.filter((s) => s.id !== 'pre').forEach((s) => {
    GRAPHICS.push({
      id: `season-${s.id}`,
      cat: 'seasons',
      badge: s.num,
      file: `s1821-${s.id}-loop`,
      title: s.name.toUpperCase(),
      subtitle: `${s.theme} • ${s.urPromo}`,
      svg: `
        <svg viewBox="0 0 440 130" xmlns="http://www.w3.org/2000/svg">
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
        </svg>`
    });
  });

  function renderGrid() {
    const out = container.querySelector('#infographicGrid');
    const items = activeCat === 'all' ? GRAPHICS : GRAPHICS.filter((g) => g.cat === activeCat);

    out.innerHTML = items.map((g) => `
      <article class="card" data-graphic-id="${g.id}">
        <div class="row-between" style="margin-bottom:8px;">
          <div>
            <span class="badge ${g.cat === 'basic' ? 'badge-success' : g.cat === 'powerups' ? 'badge-ur' : 'badge-muted'}">${g.badge}</span>
            <h3 style="margin:5px 0 2px;font-family:var(--font-display);font-size:1.04rem;">${g.title}</h3>
            <div class="text-xs text-muted">${g.subtitle}</div>
          </div>
        </div>
        <div class="svg-frame" data-svg-wrap="${g.id}">${g.svg}</div>
        <div class="dl-bar">
          <span class="text-xs text-dim mono">HD JPEG (4X) • SERVER #1821</span>
          <div class="row-wrap">
            <button class="btn btn-primary btn-sm" data-dl-jpg="${g.id}">${ico.download} Download JPEG</button>
            <button class="btn btn-secondary btn-sm" data-dl-png="${g.id}">PNG</button>
          </div>
        </div>
      </article>
    `).join('');

    out.querySelectorAll('[data-dl-jpg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = GRAPHICS.find((x) => x.id === btn.dataset.dlJpg);
        const svgEl = out.querySelector(`[data-svg-wrap="${g.id}"] svg`);
        if (g && svgEl) window.LW.exporter.downloadJpg(svgEl, g.file, g.title, g.subtitle);
      });
    });

    out.querySelectorAll('[data-dl-png]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = GRAPHICS.find((x) => x.id === btn.dataset.dlPng);
        const svgEl = out.querySelector(`[data-svg-wrap="${g.id}"] svg`);
        if (g && svgEl) window.LW.exporter.downloadPng(svgEl, g.file, g.title, g.subtitle);
      });
    });
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">HD JPEG DOWNLOAD VAULT • ${GRAPHICS.length} GRAPHICS</span>
      <h1>Visual Infographics (JPEG)</h1>
      <p>Detailed, easy-to-scan visual guides with minimal text — tap <strong>Download JPEG</strong> to save straight to your phone gallery for Server #1821 chat.</p>
    </div>

    <div class="filter-bar" id="infoFilterBar" style="margin-bottom:14px;">
      <button class="chip active" data-cat="all">All (${GRAPHICS.length})</button>
      <button class="chip" data-cat="basic">Core &amp; Gear</button>
      <button class="chip" data-cat="powerups">Gorilla, Deco &amp; Cards</button>
      <button class="chip" data-cat="advanced">EW &amp; Drone</button>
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
