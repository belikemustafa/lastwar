window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.infographics = function (container) {
  let tab = 'basic';

  function renderContent() {
    const body = container.querySelector('#infographicBody');
    if (tab === 'basic') {
      body.innerHTML = `
        <div class="stack">
          <!-- BASIC 1: Counter Triangle & Aura SVG -->
          <article class="card">
            <div class="row-between">
              <h3 style="margin:0;font-size:1rem;">1. Troop Counter Triangle & Squad Aura</h3>
              <span class="badge badge-success">Basic</span>
            </div>
            <p class="text-xs text-muted mt-8">Countering the enemy type gives +20% damage dealt & -20% damage taken. Matching all 5 heroes adds another +20% HP, ATK & DEF!</p>
            <div class="svg-frame mt-8">
              <svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Counter Triangle Infographic">
                <defs>
                  <marker id="arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="#f59e0b" />
                  </marker>
                </defs>
                <!-- Arrows -->
                <path d="M 178 65 L 118 150" stroke="#f59e0b" stroke-width="3" fill="none" marker-end="url(#arrG)" />
                <path d="M 142 182 L 272 182" stroke="#f59e0b" stroke-width="3" fill="none" marker-end="url(#arrG)" />
                <path d="M 302 150 L 242 65" stroke="#f59e0b" stroke-width="3" fill="none" marker-end="url(#arrG)" />

                <text x="118" y="102" fill="#fbbf24" font-size="11" font-weight="700" text-anchor="middle">+20% DMG</text>
                <text x="210" y="204" fill="#fbbf24" font-size="11" font-weight="700" text-anchor="middle">BEATS (+20% DMG)</text>
                <text x="302" y="102" fill="#fbbf24" font-size="11" font-weight="700" text-anchor="middle">+20% DMG</text>

                <!-- Tank Node (Top) -->
                <rect x="150" y="14" width="120" height="52" rx="14" fill="#14532d" stroke="#22c55e" stroke-width="2" />
                <text x="210" y="37" fill="#4ade80" font-size="14" font-weight="800" text-anchor="middle">🛡️ TANK</text>
                <text x="210" y="54" fill="#cbd5e1" font-size="10" text-anchor="middle">Early / Balanced King</text>

                <!-- Missile Node (Bottom Left) -->
                <rect x="24" y="152" width="120" height="52" rx="14" fill="#4c0519" stroke="#f43f5e" stroke-width="2" />
                <text x="84" y="175" fill="#fb7185" font-size="14" font-weight="800" text-anchor="middle">🚀 MISSILE</text>
                <text x="84" y="192" fill="#cbd5e1" font-size="10" text-anchor="middle">Endgame Air Killer</text>

                <!-- Aircraft Node (Bottom Right) -->
                <rect x="276" y="152" width="120" height="52" rx="14" fill="#0c4a6e" stroke="#38bdf8" stroke-width="2" />
                <text x="336" y="175" fill="#38bdf8" font-size="14" font-weight="800" text-anchor="middle">✈️ AIRCRAFT</text>
                <text x="336" y="192" fill="#cbd5e1" font-size="10" text-anchor="middle">Mid/Late PvP Meta</text>
              </svg>
            </div>
          </article>

          <!-- BASIC 2: 2 Front / 3 Back Positioning Flow -->
          <article class="card">
            <div class="row-between">
              <h3 style="margin:0;font-size:1rem;">2. Combat Positioning & Targeting Blueprint</h3>
              <span class="badge badge-success">Basic</span>
            </div>
            <p class="text-xs text-muted mt-8">Your 2 Front-Row Defenders soak 80% of enemy normal attacks. Place your #1 carry (Kimberly / DVA / Tesla) in the safest Back-Row slot!</p>
            <div class="svg-frame mt-8">
              <svg viewBox="0 0 420 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Squad Positioning Diagram">
                <!-- Back Row Box -->
                <rect x="14" y="16" width="165" height="184" rx="12" fill="rgba(56,189,248,0.08)" stroke="#38bdf8" stroke-dasharray="5 4" />
                <text x="96" y="34" fill="#38bdf8" font-size="11" font-weight="800" text-anchor="middle">BACK ROW (3 HEROES)</text>
                <rect x="28" y="44" width="136" height="40" rx="9" fill="#1e293b" stroke="#f59e0b" />
                <text x="96" y="62" fill="#fbbf24" font-size="11" font-weight="800" text-anchor="middle">B1: MAIN CARRY</text>
                <text x="96" y="76" fill="#94a3b8" font-size="9.5" text-anchor="middle">Kim / DVA / Tesla (Best Gun)</text>

                <rect x="28" y="94" width="136" height="40" rx="9" fill="#1e293b" stroke="#a855f7" />
                <text x="96" y="112" fill="#c084fc" font-size="11" font-weight="800" text-anchor="middle">B2: SUPPORT / STUN</text>
                <text x="96" y="126" fill="#94a3b8" font-size="9.5" text-anchor="middle">Marshall / Schuyler / Swift</text>

                <rect x="28" y="144" width="136" height="40" rx="9" fill="#1e293b" stroke="#38bdf8" />
                <text x="96" y="162" fill="#38bdf8" font-size="11" font-weight="800" text-anchor="middle">B3: SUB DPS</text>
                <text x="96" y="176" fill="#94a3b8" font-size="9.5" text-anchor="middle">Stetmann / Morrison / Fiona</text>

                <!-- Front Row Box -->
                <rect x="200" y="30" width="142" height="156" rx="12" fill="rgba(34,197,94,0.08)" stroke="#22c55e" stroke-dasharray="5 4" />
                <text x="271" y="48" fill="#4ade80" font-size="11" font-weight="800" text-anchor="middle">FRONT ROW (2 TANKS)</text>

                <rect x="212" y="62" width="118" height="48" rx="9" fill="#14532d" stroke="#22c55e" />
                <text x="271" y="82" fill="#ffffff" font-size="11" font-weight="800" text-anchor="middle">F1: MAIN SHIELD</text>
                <text x="271" y="98" fill="#bbf7d0" font-size="9.5" text-anchor="middle">Murphy / Lucius / Adam</text>

                <rect x="212" y="122" width="118" height="48" rx="9" fill="#14532d" stroke="#22c55e" />
                <text x="271" y="142" fill="#ffffff" font-size="11" font-weight="800" text-anchor="middle">F2: OFF TANK</text>
                <text x="271" y="158" fill="#bbf7d0" font-size="9.5" text-anchor="middle">Williams / Carlie / McG</text>

                <!-- Incoming Enemy Fire -->
                <text x="380" y="95" fill="#fb7185" font-size="11" font-weight="800" text-anchor="middle">ENEMY</text>
                <text x="380" y="110" fill="#fb7185" font-size="11" font-weight="800" text-anchor="middle">FIRE</text>
                <path d="M 405 122 L 348 122" stroke="#fb7185" stroke-width="3" />
                <polygon points="344,122 354,116 354,128" fill="#fb7185" />
              </svg>
            </div>
          </article>

          <!-- BASIC 3: Gear Upgrade Order -->
          <article class="card">
            <div class="row-between">
              <h3 style="margin:0;font-size:1rem;">3. Gear Upgrade Blueprint (By Role)</h3>
              <span class="badge badge-success">Basic</span>
            </div>
            <p class="text-xs text-muted mt-8">Never upgrade all 4 slots evenly! Spend Gold Ore & Blueprints strictly by hero role:</p>
            <div class="grid-2 mt-12">
              <div class="card-subtle" style="border-top:3px solid var(--danger);">
                <strong style="font-size:0.88rem;">🔥 Attackers (Kim / DVA / Tesla)</strong>
                <ol class="text-xs text-muted" style="padding-left:16px;margin:8px 0 0;">
                  <li><strong>Railgun</strong> → Lv 40 → Mythic #1!</li>
                  <li><strong>Data Chip</strong> → Lv 40 → 2★/4★</li>
                  <li><strong>Radar</strong> → Lv 20–40 (anti-burst)</li>
                  <li><strong>Armor</strong> → Last priority</li>
                </ol>
              </div>
              <div class="card-subtle" style="border-top:3px solid var(--tank);">
                <strong style="font-size:0.88rem;">🛡️ Defenders (Murphy / Lucius)</strong>
                <ol class="text-xs text-muted" style="padding-left:16px;margin:8px 0 0;">
                  <li><strong>Radar</strong> → Lv 40 → Mythic #1! (Energy Res)</li>
                  <li><strong>Armor</strong> → Lv 40 → 2★/4★ (Phys Res)</li>
                  <li><strong>Data Chip</strong> → Lv 20</li>
                  <li><strong>Railgun</strong> → Last priority</li>
                </ol>
              </div>
            </div>
          </article>
        </div>
      `;
    } else {
      body.innerHTML = `
        <div class="stack">
          <!-- ADVANCED 1: Real Combat Damage Formula & Hidden Multipliers -->
          <article class="card">
            <div class="row-between">
              <h3 style="margin:0;font-size:1rem;">1. Hidden Combat Multipliers & Why Lower Power Wins</h3>
              <span class="badge badge-ur">Advanced</span>
            </div>
            <p class="text-xs text-muted mt-8">Displayed "March Power" heavily inflates HP/Troop Count while under-counting Counter Bonus, Morale, Energy Reduction, and Skill Multipliers.</p>
            <div class="svg-frame mt-8">
              <svg viewBox="0 0 420 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Combat Damage Formula Flowchart">
                <rect x="12" y="14" width="118" height="54" rx="10" fill="#1e293b" stroke="#38bdf8" stroke-width="1.5" />
                <text x="71" y="36" fill="#38bdf8" font-size="11" font-weight="800" text-anchor="middle">BASE HERO ATK</text>
                <text x="71" y="53" fill="#94a3b8" font-size="9.5" text-anchor="middle">Stars + Gear + Tech</text>

                <text x="142" y="45" fill="#fbbf24" font-size="16" font-weight="900" text-anchor="middle">×</text>

                <rect x="154" y="14" width="118" height="54" rx="10" fill="#1e293b" stroke="#22c55e" stroke-width="1.5" />
                <text x="213" y="36" fill="#4ade80" font-size="11" font-weight="800" text-anchor="middle">AURA &amp; COUNTER</text>
                <text x="213" y="53" fill="#94a3b8" font-size="9.5" text-anchor="middle">+20% Mono × ±20%</text>

                <text x="284" y="45" fill="#fbbf24" font-size="16" font-weight="900" text-anchor="middle">×</text>

                <rect x="296" y="14" width="112" height="54" rx="10" fill="#1e293b" stroke="#f59e0b" stroke-width="1.5" />
                <text x="352" y="36" fill="#fbbf24" font-size="11" font-weight="800" text-anchor="middle">MORALE GAP</text>
                <text x="352" y="53" fill="#94a3b8" font-size="9.5" text-anchor="middle">Up to +25% Bonus!</text>

                <!-- Arrow down -->
                <path d="M 210 74 L 210 100" stroke="#f59e0b" stroke-width="2.5" />
                <polygon points="210,106 204,96 216,96" fill="#f59e0b" />

                <!-- Mitigation Box -->
                <rect x="26" y="112" width="368" height="80" rx="12" fill="rgba(244,63,94,0.1)" stroke="#f43f5e" stroke-width="1.5" />
                <text x="210" y="134" fill="#fb7185" font-size="11.5" font-weight="800" text-anchor="middle">FILTERED BY ENEMY MITIGATION LAYERS</text>
                <text x="210" y="154" fill="#e2e8f0" font-size="10.5" text-anchor="middle">1. Physical vs Energy Resistance (Radar / Lucius / Carlie)</text>
                <text x="210" y="170" fill="#e2e8f0" font-size="10.5" text-anchor="middle">2. Flat Damage Reduction (Murphy / Williams / Mythic Radar)</text>
                <text x="210" y="185" fill="#fbbf24" font-size="10" font-weight="700" text-anchor="middle">→ Why a 28M Air Squad beats a 33M Tank Squad!</text>
              </svg>
            </div>
          </article>

          <!-- ADVANCED 2: Exclusive Weapon Milestone Ladder -->
          <article class="card">
            <div class="row-between">
              <h3 style="margin:0;font-size:1rem;">2. Exclusive Weapon (EW) Spike Map (Lv 1 → 30)</h3>
              <span class="badge badge-ur">Advanced</span>
            </div>
            <p class="text-xs text-muted mt-8">Never stop at Lv 17 or Lv 24 — push strictly to milestone breakpoints! Lv 20 is the single highest-value global spike.</p>
            <div class="svg-frame mt-8">
              <svg viewBox="0 0 420 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exclusive Weapon Milestone Ladder">
                <line x1="35" y1="68" x2="385" y2="68" stroke="#334155" stroke-width="5" stroke-linecap="round" />
                <line x1="35" y1="68" x2="290" y2="68" stroke="#f59e0b" stroke-width="5" stroke-linecap="round" />

                <!-- Lv 1 -->
                <circle cx="55" cy="68" r="16" fill="#0f172a" stroke="#38bdf8" stroke-width="3" />
                <text x="55" y="72" fill="#38bdf8" font-size="10" font-weight="800" text-anchor="middle">Lv 1</text>
                <text x="55" y="34" fill="#e2e8f0" font-size="10" font-weight="700" text-anchor="middle">Unlock</text>
                <text x="55" y="104" fill="#94a3b8" font-size="9" text-anchor="middle">New Tactics</text>
                <text x="55" y="117" fill="#94a3b8" font-size="9" text-anchor="middle">+450k Power</text>

                <!-- Lv 10 -->
                <circle cx="155" cy="68" r="16" fill="#0f172a" stroke="#a855f7" stroke-width="3" />
                <text x="155" y="72" fill="#c084fc" font-size="10" font-weight="800" text-anchor="middle">Lv 10</text>
                <text x="155" y="34" fill="#e2e8f0" font-size="10" font-weight="700" text-anchor="middle">Tactics+</text>
                <text x="155" y="104" fill="#94a3b8" font-size="9" text-anchor="middle">Upgraded Effect</text>
                <text x="155" y="117" fill="#94a3b8" font-size="9" text-anchor="middle">High PvP Value</text>

                <!-- Lv 20 -->
                <circle cx="265" cy="68" r="21" fill="#f59e0b" stroke="#fef08a" stroke-width="3" />
                <text x="265" y="72" fill="#0b0f17" font-size="11" font-weight="900" text-anchor="middle">Lv 20</text>
                <text x="265" y="30" fill="#fbbf24" font-size="10.5" font-weight="900" text-anchor="middle">★ GOLDEN RULE</text>
                <text x="265" y="108" fill="#4ade80" font-size="9.5" font-weight="800" text-anchor="middle">+7.5% ALL STATS</text>
                <text x="265" y="121" fill="#cbd5e1" font-size="8.8" text-anchor="middle">To ENTIRE Troop Type!</text>

                <!-- Lv 30 -->
                <circle cx="365" cy="68" r="16" fill="#0f172a" stroke="#f43f5e" stroke-width="3" />
                <text x="365" y="72" fill="#fb7185" font-size="10" font-weight="800" text-anchor="middle">Lv 30</text>
                <text x="365" y="34" fill="#fb7185" font-size="10" font-weight="700" text-anchor="middle">Whale Max</text>
                <text x="365" y="104" fill="#94a3b8" font-size="9" text-anchor="middle">Max Awakening</text>
                <text x="365" y="117" fill="#94a3b8" font-size="9" text-anchor="middle">Top 1% PvP</text>
              </svg>
            </div>
          </article>

          <!-- ADVANCED 3: Drone Skill Chips Breakpoints -->
          <article class="card">
            <div class="row-between">
              <h3 style="margin:0;font-size:1rem;">3. Drone Skill Chip Resonance & ★ Breakpoints</h3>
              <span class="badge badge-ur">Advanced</span>
            </div>
            <p class="text-xs text-muted mt-8">Match all 4 Skill Chip slots strictly to your primary squad type (Tank / Air / Missile). Keep all 4 chips balanced in stars to maximize stat efficiency!</p>
            <div class="grid-2 mt-12">
              <div class="card-subtle">
                <strong class="text-xs text-accent">4 CHIP SLOTS (PRIORITY)</strong>
                <div class="text-xs text-muted mt-8">
                  1. <strong>Attack Chip</strong> (Direct burst scaling)<br/>
                  2. <strong>Initial Move</strong> (Opening tempo)<br/>
                  3. <strong>Defense Chip</strong> (Shield/reduction)<br/>
                  4. <strong>Interference</strong> (Debuff/disruption)
                </div>
              </div>
              <div class="card-subtle">
                <strong class="text-xs text-success">MAJOR STAR SPIKES</strong>
                <div class="text-xs text-muted mt-8">
                  • <strong>★2 Gold:</strong> First major skill power jump.<br/>
                  • <strong>★5 Gold:</strong> Mid/Late-game sweet spot.<br/>
                  • <strong>★8 Gold:</strong> Massive endgame spike.<br/>
                  • Keep Purple chips ONLY until Chip Lab Lv 20!
                </div>
              </div>
            </div>
          </article>
        </div>
      `;
    }
  }

  container.innerHTML = `
    <div class="page-head">
      <h1>Infographics Hub</h1>
      <p>Clean visual cheat sheets covering both beginner fundamentals and deep late-game mechanics.</p>
    </div>

    <div class="seg-tabs" id="infoTabs" style="margin-bottom:14px;">
      <button class="seg-tab active" data-tab="basic">📘 Basic Infographics</button>
      <button class="seg-tab" data-tab="advanced">🧠 Advanced & Formulas</button>
    </div>

    <div id="infographicBody"></div>
  `;

  container.querySelectorAll('#infoTabs .seg-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      container.querySelectorAll('#infoTabs .seg-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      tab = btn.dataset.tab;
      renderContent();
    });
  });

  renderContent();
};
