window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.COUNTER_RULES = {
  Tank: { beats: 'Missile', losesTo: 'Aircraft', bonusPct: 20 },
  Aircraft: { beats: 'Tank', losesTo: 'Missile', bonusPct: 20 },
  Missile: { beats: 'Aircraft', losesTo: 'Tank', bonusPct: 20 }
};

window.LW.data.AURA_RULES = [
  { label: '5 Same Type (Mono)', bonus: 20, desc: '+20% HP, Attack & Defense — Maximum synergy & recommended for PvP.' },
  { label: '4 Same Type', bonus: 15, desc: '+15% HP, Attack & Defense — Strong for hybrid splashes (e.g., 4 Tank + Lucius).' },
  { label: '3 + 2 Split', bonus: 15, desc: '+15% HP, Attack & Defense — Viable transitional mix before full UR mono.' },
  { label: '3 Same Type', bonus: 10, desc: '+10% HP, Attack & Defense — Early-game minimum threshold.' },
  { label: 'Mixed (<3 same)', bonus: 0, desc: '0% Formation Bonus — Avoid! Huge hidden stat loss.' }
];

window.LW.data.FORMATIONS = [
  {
    id: 'meta-tank',
    name: 'Meta Mono-Tank (Best All-Round / F2P–Mid)',
    category: 'Meta PvP',
    type: 'Tank',
    aura: '+20% All Stats',
    difficulty: 'Easy to Build',
    front: ['murphy', 'williams'],
    back: ['kimberly', 'stetmann', 'marshall'],
    why: 'The gold standard for 80% of players from Pre-Season through Season 2+. Murphy + Williams create an unbreakable double-shield frontline while Marshall accelerates Kimberly & Stetmann into devastating energy nukes.',
    beats: 'Crushes Missile squads (+20% counter) and out-sustains under-invested Air squads.',
    weakness: 'Loses to equally powered Mono-Aircraft squads (Lucius/Carlie resist energy damage).',
    keyTip: 'Put Kimberly in Center-Back or Top-Back opposite enemy Schuyler. Max Kimberly\'s Railgun & EW first!'
  },
  {
    id: 'meta-aircraft',
    name: 'Meta Mono-Aircraft (Mid–Late Game PvP King)',
    category: 'Meta PvP',
    type: 'Aircraft',
    aura: '+20% All Stats',
    difficulty: 'Medium–High Investment',
    front: ['lucius', 'carlie'],
    back: ['dva', 'schuyler', 'morrison'],
    why: 'Dominates server PvP once players finish their first Tank squad. Lucius + Carlie neutralize Kimberly\'s energy damage, Schuyler stuns enemy carries, and DVA + Morrison shred both Tanks and Air mirrors.',
    beats: 'Hard-counters the massive wave of Tank mains (+20% counter + energy shields).',
    weakness: 'Hard-countered by whale Missile squads (Tesla/Adam/Swift).',
    keyTip: 'Prioritize Lucius EW Lv 20 & DVA EW Lv 20. Morrison\'s physical damage is your key to winning Air vs Air mirrors.'
  },
  {
    id: 'meta-missile',
    name: 'Meta Mono-Missile (Endgame Whale Counter)',
    category: 'Meta PvP',
    type: 'Missile',
    aura: '+20% All Stats',
    difficulty: 'High Investment',
    front: ['adam', 'mcgregor'],
    back: ['tesla', 'fiona', 'swift'],
    why: 'Built specifically to annihilate Aircraft-heavy servers in Seasons 2–5. McGregor taunts, Adam triggers rapid counter-attacks, Fiona softens all 5 enemies, Tesla chains lightning, and Swift executes low-HP targets.',
    beats: 'Shreds Mono-Aircraft squads (+20% counter + counter-attack punishment).',
    weakness: 'Vulnerable to high-investment Mono-Tank squads.',
    keyTip: 'Advanced endgame tech: With Adam EW + high stars, some pros even move Swift or Tesla to Front Row to abuse Adam\'s Counter Defense!'
  },
  {
    id: 'hybrid-lucius-tank',
    name: 'Anti-Tank Hybrid (4 Tank + Lucius)',
    category: 'Hybrid Counter',
    type: 'Tank',
    aura: '+15% All Stats',
    difficulty: 'Medium Investment',
    front: ['murphy', 'lucius'],
    back: ['kimberly', 'stetmann', 'marshall'],
    why: 'Trades 5% formation aura for Lucius\'s broken Silver Armor energy damage reduction. In Tank vs Tank duels where 80% of enemy DPS is Kimberly + Stetmann energy damage, Lucius often outperforms Williams!',
    beats: 'Wins Tank vs Tank mirror fights against higher-power pure Tank squads.',
    weakness: 'Slightly weaker against physical-heavy Missile or Morrison setups.',
    keyTip: 'Make sure Lucius is at least 4★ with Radar & Armor leveled so he survives the frontline.'
  },
  {
    id: 'f2p-early-tank',
    name: 'Best F2P / Early-Game Tank Squad',
    category: 'F2P / Early',
    type: 'Tank',
    aura: '+20% All Stats',
    difficulty: '100% F2P Friendly',
    front: ['murphy', 'violet'],
    back: ['kimberly', 'mason', 'marshall'],
    why: 'Zero paywall walls. Murphy & Kimberly come early, Marshall arrives in Tavern, and Violet + Mason can be 5-starred cheaply from Alliance Store & Tavern (and BOTH promote to UR in Seasons 1–2!).',
    beats: 'Destroys mixed squads and clears PvE campaign & Doom Elites effortlessly.',
    weakness: 'Swap Violet → Williams (or UR Scarlett) and Mason → Stetmann for PvP later.',
    keyTip: 'Swap Violet for Scarlett in PvP if Scarlett has higher stars, and keep Mason for World Bosses forever!'
  },
  {
    id: 'world-boss-tank',
    name: 'Wanted Code / World Boss Max-Damage Squad',
    category: 'PvE / Boss',
    type: 'Tank',
    aura: '+20% All Stats',
    difficulty: 'Easy (No Defenders Needed!)',
    front: ['kimberly', 'stetmann'],
    back: ['mason', 'marshall', 'dva'],
    why: 'World Bosses (Code 39 / 64 / 87) cannot easily wipe your front row early, so drop defensive tanks (Murphy/Williams) and pack 4 DPS + Marshall! Mason\'s passive gives huge monster damage + backline attack buffs.',
    beats: 'Unlocks 1G / 2G / 3G+ damage milestone chests (Mythic Blueprints!) weeks earlier.',
    weakness: 'PvE Bosses ONLY — never use this lineup in PvP!',
    keyTip: 'Match troop type to the boss weakness (Tank vs Code 39, Air vs Code 87, Missile vs Code 64) and equip your best Railguns & Data Chips!'
  }
];
