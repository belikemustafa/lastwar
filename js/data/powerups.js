window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.POWERUPS = [
  {
    id: 'stars',
    name: 'Hero Stars & Levels',
    icon: '⭐',
    roi: 'S+ (Essential Foundation)',
    impact: 'Massive',
    weightPct: 24,
    summary: 'Stars multiply base stats exponentially AND unlock skill caps (4★ unlocks Lv 20 skills, 5★ unlocks Lv 30 skills + Wall of Honor).',
    breakpoints: [
      '3★ → Unlocks full combat kit viability.',
      '4★ → Huge stat jump (~+40% vs 3★) & raises skill cap to Lv 20. Minimum PvP standard!',
      '5★ → Unlocks Lv 30 skills, +20% expertise bonus, and Exclusive Weapon eligibility.'
    ],
    proTip: 'Always push ONE UR carry (Kimberly or DVA) to 5★ before taking supports to 5★. Don\'t spread universal UR shards across 3 squads.'
  },
  {
    id: 'gear',
    name: 'Hero Gear & Mythic (Red) Gear',
    icon: '🔫',
    roi: 'S+ (Best Combat Multiplier)',
    impact: 'Massive',
    weightPct: 18,
    summary: 'Gold (UR) gear to Lv 40 gives huge raw stats; promoting with Blueprints to 4-dot & Mythic (Red) adds massive percentage multipliers and special passives (Crit/Dmg Reduction).',
    breakpoints: [
      'Gold Lv 40 → Baseline target for all 20 gear pieces on Squad 1.',
      '2★ Gold (20 Blueprints) → First big percentage passive jump.',
      '4★ Gold → 5★ Mythic (Red) → Requires 10 Mythic Blueprints; grants massive counter/crit/reduction passives.'
    ],
    proTip: 'Order: DPS gets Railgun → Data Chip to Lv 40 + stars first. Frontline Tanks get Radar → Armor first. Never craft Purple gear past Lv 20 — dismantle and craft Gold!'
  },
  {
    id: 'drone',
    name: 'Tactical Drone & Skill Chips',
    icon: '🛸',
    roi: 'S+ (Global Squad Powerhouse)',
    impact: 'Huge',
    weightPct: 16,
    summary: 'Your Drone gives flat & percentage stats to EVERY squad, fires lethal AoE bombs in combat, and channels 4 Skill Chips (Initial Move, Attack, Interference, Defense).',
    breakpoints: [
      'Drone Parts breakpoints every 5 levels (Lv 50, 75, 100, 125, 150) — huge power jumps!',
      'Drone Components Lv 7 → Lv 8 → Lv 9 (especially Right-side Missile/Fuel/Armor boxes).',
      'Gold Skill Chips ★2 → ★5 → ★8 unlock major skill upgrades (match chips strictly to your squad type!).'
    ],
    proTip: 'Always buy Drone Parts in Campaign/Alliance/VIP stores! Drone power transfers to ALL squads AND scales directly into PvP win rate.'
  },
  {
    id: 'ew',
    name: 'Exclusive Weapons (EW)',
    icon: '🔱',
    roi: 'S (Game-Changing Breakpoints)',
    impact: 'Huge',
    weightPct: 12,
    summary: 'Unlocked once a UR hero reaches 5★. Upgrades their Tactics skill, adds huge hero stats, and at Lv 20 buffs EVERY hero of that troop type!',
    breakpoints: [
      'Lv 1 → Unlocks upgraded Tactics skill & instant massive power jump (~+400k–600k).',
      'Lv 10 → Major Tactics skill upgrade & secondary combat effect.',
      'Lv 20 → GOLDEN RULE: +7.5% HP, Attack & Defense to ALL heroes of that vehicle type!',
      'Lv 30 → Max tactical awakening (endgame whale spike).'
    ],
    proTip: 'Get your core 3–5 squad EWs to Lv 1 first, then push your #1 carry (Kim/DVA/Tesla) and #1 shielder (Lucius/Murphy) straight to Lv 20!'
  },
  {
    id: 'tech',
    name: 'Research Tech & Troop Tier (T9/T10/T11)',
    icon: '🔬',
    roi: 'S+ (Permanent Account Power)',
    impact: 'Massive',
    weightPct: 14,
    summary: 'Special Forces (T10 Troops), Hero Tech, Unit Tech, Siege to Seize, and Defense Fortifications create huge hidden combat strength that "paper power" underestimates.',
    breakpoints: [
      'Alliance Duel (VS) Tech to 100% FIRST → doubles Valor Badge & chest income!',
      'Special Forces → Bottom 4 nodes (Morale + Unit X) to unlock T10 Troops (+25–35% real combat power!).',
      'Hero Tech (Tank/Air/Missile specific) → Massive attack/HP% scaling for your main squad.',
      'Season 4 Off-Season → Armament Institute unlocks T11 Troops.'
    ],
    proTip: 'Morale inside Special Forces is the single highest-impact hidden combat stat in the game — higher Morale deals up to +25% bonus damage!'
  },
  {
    id: 'decorations',
    name: 'Base Decorations (Global Buffs)',
    icon: '🏛️',
    roi: 'A+ (Permanent Passive Stack)',
    impact: 'High',
    weightPct: 6,
    summary: 'UR Decorations stack permanent Attack, HP, Defense, Skill Damage, and Crit Damage bonuses globally — EVEN WHEN STORED IN INVENTORY!',
    breakpoints: [
      'Lv 1 → Base Attack/HP flat + small % bonus.',
      'Lv 3 → CRITICAL BREAKPOINT! Unlocks Crit Damage / Skill Damage / Damage Reduction %!',
      'Universal Deco Components → Always push top UR decos to Lv 3 before pushing any deco to Lv 4+.'
    ],
    proTip: 'Best UR decorations to Lv 3 first: Tower of Victory, Eternal Pyramid, Cheese/Holiday Crit/Skill Damage decos. Never ignore cheap deco events!'
  },
  {
    id: 'gorilla',
    name: 'Overlord Gorilla (Season 2+)',
    icon: '🦍',
    roi: 'A (Mid/Late-Game Stat Stick)',
    impact: 'High',
    weightPct: 6,
    summary: 'Unlocked in Season 2 progression. Once trained to Rookie Partner, the Overlord Gorilla deploys directly into your Squad 1, dealing AoE damage and adding millions of power.',
    breakpoints: [
      'Unlock Deployable ("Rookie Partner") → Massive instant Squad 1 power boost (+1M–2M+).',
      'Bond Badges & Training Guidebooks → Level up Attack/Defense/HP bonds steadily via VS & Gorilla Truck.',
      'Skill Upgrades → Prioritize AoE damage and squad shield/buff skills.'
    ],
    proTip: 'Farm Training Certificates and Bond Badges every week from Gorilla Armed Trucks & events so you don\'t fall behind in Season 3+.'
  },
  {
    id: 'survivors',
    name: 'Survivors, Wall of Honor & Skins',
    icon: '👷',
    roi: 'B+ (Steady Compounding)',
    impact: 'Medium',
    weightPct: 4,
    summary: 'UR Survivors boost barracks capacity, hospital speed, tech speed & resource output; Wall of Honor adds permanent vehicle-type % stats every 50 levels.',
    breakpoints: [
      'Wall of Honor Lv 50 / 100 / 150 / 200 → Permanent +0.5% to +1% HP/ATK for all heroes of that type.',
      'Taylor (UR Survivor) → Best low-spender purchase in the game (25 daily Radar chests forever!).',
      'Base Skins & Drone Skins → Passive ownership buffs stack (+2% to +5% Attack/Defense).'
    ],
    proTip: 'Never neglect upgrading your Tank/Air/Missile Center buildings — every building level adds raw stats and march capacity to that troop type!'
  }
];
