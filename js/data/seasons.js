window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.SEASONS = [
  {
    id: 'pre',
    num: 'S0',
    status: 'FOUNDATION',
    icon: 'assets/img/hero-kimberly.jpg',
    name: 'Pre-Season (Days 1–120)',
    theme: 'Foundation & Capitol War',
    accent: '#f59e0b',
    urPromo: 'Prep 5★ Mason for Season 1!',
    coreMechanic: 'HQ Rush (27 → 30), Mono-Tank UR Squad 1, Alliance Duel Tech 100% & T10 Path.',
    resistanceStat: 'None (Standard Combat)',
    loop: [
      { label: 'HQ & Tech', sub: 'Rush HQ 27 → 30' },
      { label: 'VS Duel Tech', sub: 'Max to 100% first' },
      { label: 'Mono-Tank UR', sub: 'Kim + Murphy 5★' },
      { label: 'T10 Troops', sub: 'Special Forces Tree' }
    ],
    buildings: ['Headquarters (Rush Lv 30)', 'Tech Center', 'Tank Center', 'Drill Grounds & Barracks'],
    priorities: [
      'Push HQ to 27 (T9) and 30 (T10 path) immediately — skip non-essential mines.',
      'Max Alliance Duel (VS) tech to 100% so daily 7.2M VS chests become effortless.',
      'Build 5-Tank Squad 1 and take Mason to 5★ before Season 1 Day 1.'
    ],
    proTip: 'Hoard Gold, Valor Badges, and Hero Shards in Week 10+ to explode ahead on Season 1 Day 1.'
  },
  {
    id: 's1',
    num: 'S1',
    status: 'CLASSIC',
    icon: 'assets/img/season-s1.jpg',
    name: 'Season 1: Crimson Plague',
    theme: 'Viral Infection & Mutant Warfare',
    accent: '#ef4444',
    urPromo: 'Mason → UR Promotion (Tank)',
    coreMechanic: 'Virus Resistance — attacking infected zombies/tiles below required Resistance causes heavy viral damage.',
    resistanceStat: 'Virus Resistance (Virus Research Institute)',
    loop: [
      { label: 'Protein Farms', sub: 'Immune Proteins' },
      { label: 'Mutant Crystals', sub: 'Doom Walkers' },
      { label: 'Virus Institute', sub: 'Virus Resistance' },
      { label: 'Military Bases', sub: 'Strongholds & Cities' }
    ],
    buildings: ['Protein Farms', 'Virus Research Institute', 'Tank / Air / Missile Seasonal Centers'],
    priorities: [
      'Push Protein Farms → Virus Research Institute non-stop in Weeks 1–2.',
      'Start on Engineer Profession for massive seasonal resource discounts.',
      'Promote 5★ Mason to UR (refunded purple Wall of Honor shards go right back into Mason!).'
    ],
    proTip: 'Have high-resistance alliance members lead Doom Walker rallies so everyone grabs first-kill Mutant Crystals.'
  },
  {
    id: 's2',
    num: 'S2',
    status: 'CLASSIC',
    icon: 'assets/img/season-s2.jpg',
    name: 'Season 2: Polar Storm',
    theme: 'Blizzard & Temperature Survival',
    accent: '#38bdf8',
    urPromo: 'Violet → UR Promotion (Tank) + Overlord Gorilla!',
    coreMechanic: 'Sub-Zero Temperature — blizzards freeze bases and slash production unless heated with Coal.',
    resistanceStat: 'Cold Resistance & Furnace Heat Level',
    loop: [
      { label: 'Coal & Titanium', sub: 'Polar Zombies' },
      { label: 'Titanium Factory', sub: 'Polar Upgrades' },
      { label: 'High-Temp Furnace', sub: 'Base & Hive Heat' },
      { label: 'Rare Soil War', sub: 'Alliance Battles' }
    ],
    buildings: ['High-Temperature Furnace', 'Titanium Alloy Factories', 'Alliance Furnace', 'Overlord Gorilla Base'],
    priorities: [
      'Park inside your Alliance Furnace warmth zone and overdrive ONLY during extreme Blizzards.',
      'Unlock and train Overlord Gorilla evenly (all 3 lines to Lv 100 for Rookie Partner I).',
      'Transition toward Aircraft Squad 2 as Air begins dominating Tank servers.'
    ],
    proTip: 'Never let Coal drop to 0 before a Blizzard wave! Buy Gorilla Bond Badges in every store rotation.'
  },
  {
    id: 's3',
    num: 'S3',
    status: 'CLASSIC',
    icon: 'assets/img/season-s3.jpg',
    name: 'Season 3: Golden Kingdom',
    theme: 'Desert Curse, Oases & Spice Wars',
    accent: '#eab308',
    urPromo: 'Scarlett → UR Promotion (Tank)',
    coreMechanic: 'Curse Resistance & Oasis Greenification — factions clash over Mithril & Spice Trade Posts.',
    resistanceStat: 'Curse Resistance (Curse Research Lab)',
    loop: [
      { label: 'Blessing Fountain', sub: 'Sacred Water' },
      { label: 'Curse Lab', sub: 'Curse Resistance' },
      { label: 'Guardian Field', sub: 'Desert Protectors' },
      { label: 'Spice Wars', sub: 'Faction Battles' }
    ],
    buildings: ['Blessing Fountain', 'Curse Research Lab', 'Guardian Field (Desert Protectors)', 'Mithril Strongholds'],
    priorities: [
      'Never fall behind on Curse Research Lab — low resistance causes 0 damage on desert bosses.',
      'Unlock Desert Protectors via Guardian Field to swing PvP skirmishes.',
      'Promote Scarlett to UR — elite Tank PvP shield frontline!'
    ],
    proTip: 'Mithril is the biggest bottleneck in S3 — coordinate Spice War Trade Posts weekly.'
  },
  {
    id: 's4',
    num: 'S4',
    status: 'CLASSIC',
    icon: 'assets/img/season-s4.jpg',
    name: 'Season 4: Evernight Isle',
    theme: 'Eternal Night, Light & Tactics Cards',
    accent: '#a855f7',
    urPromo: 'Sarah → UR Promotion (Aircraft) + Tactics Cards!',
    coreMechanic: 'Lighthouse Brightness & Electricians — plus Season 4 Tactics Cards & T11 Off-Season prep.',
    resistanceStat: 'Brightness / Virus Resistance (Optoelectronic Lab)',
    loop: [
      { label: 'Stone & Quartz', sub: 'Quartz Workshops' },
      { label: 'Optoelectronic Lab', sub: 'Brightness Gate' },
      { label: 'Lighthouse + Cards', sub: 'Tactics Card Sets' },
      { label: 'Copper War', sub: 'Week 4+ Wars' }
    ],
    buildings: ['Quartz Workshops', 'Optoelectronic Lab', 'Lighthouse', 'Armament Institute (Off-Season T11)'],
    priorities: [
      'Run PvE Purgatory Tactics Cards in Weeks 1–2, then switch to full PvP Sets for Copper War.',
      'Keep Lighthouse illumination active during Night surges to protect troop morale.',
      'Promote Sarah to UR and stockpile resources for T11 Armament Institute.'
    ],
    proTip: 'Never mix partial Tactics Card sets during Copper War — commit to a FULL Quick March or Bloody Recovery set.'
  },
  {
    id: 's5',
    num: 'S5',
    status: 'CLASSIC',
    icon: 'assets/img/season-s5.jpg',
    name: 'Season 5: Wild West',
    theme: 'Golden Wasteland & Frontier Wars',
    accent: '#f97316',
    urPromo: 'Venom → UR Promotion (Missile)',
    coreMechanic: 'Frontier Outposts, T11 Armament Mastery & Triple-Counter Endgame Meta.',
    resistanceStat: 'Wasteland Seasonal Resistance',
    loop: [
      { label: 'Frontier Outposts', sub: 'Supply Chains' },
      { label: 'Seasonal Lab', sub: 'Resistance Cap' },
      { label: 'Venom UR Promo', sub: 'Missile Boost' },
      { label: 'Wasteland Wars', sub: 'Cross-Server PvP' }
    ],
    buildings: ['Frontier Facilities', 'Seasonal Resistance Lab', 'Armament Institute (T11)', 'HQ 31–35 Oil Age'],
    priorities: [
      'Promote 5★ Venom to UR using a Legendary Hero Badge.',
      'Finish HQ 31–35 (Age of Oil) and T11 troop upgrades.',
      'Maintain 2+ counter marches (Air + Missile/Tank) to punish enemy scouting.'
    ],
    proTip: 'Catch-up promotions remain available if you missed Mason, Violet, Scarlett, or Sarah.'
  },
  {
    id: 's6',
    num: 'S6',
    status: 'LIVE',
    icon: 'assets/img/season-s6.jpg',
    name: 'Season 6: Shadow Rainforest',
    theme: '4v4 Warzones & Hero Awakening',
    accent: '#10b981',
    urPromo: 'HERO AWAKENING: Kimberly, DVA & Tesla!',
    coreMechanic: '8-Warzone 4v4 Faction War (Deepwood vs Wetland Clan), Spores & Fungus Institute Virus Resistance, Altars & Permanent City Destruction!',
    resistanceStat: 'Virus Resistance (Fungus Institute via Spores)',
    loop: [
      { label: 'Spore Harvest', sub: 'Rainforest Economy' },
      { label: 'Fungus Institute', sub: 'Virus Resistance' },
      { label: 'Altars & Sanctuaries', sub: 'Alliance Skills' },
      { label: '4v4 Faction War', sub: 'City Destruction' }
    ],
    buildings: ['Spore Collectors', 'Fungus Institute', 'Faction Outposts', 'Central Altars & Sanctuaries'],
    priorities: [
      'Push Spores → Fungus Institute immediately so you don\'t stall on resistance penalties.',
      'Prioritize HERO AWAKENING for your Squad 1 main carry (Kimberly for Tank, DVA for Air, or Tesla for Missile)!',
      'Defend alliance cities fiercely — Season 6 introduces permanent city destruction that permanently cuts Influence Points!',
      'Control Central Altars for powerful faction-wide Alliance Skills in Weeks 4–7.'
    ],
    proTip: 'Hero Awakening requires EW Lv 20+ and seasonal awakening materials — plan your primary carry awakening from Day 1!'
  },
  {
    id: 's7',
    num: 'S7',
    status: 'NEW',
    icon: 'assets/img/season-s7.jpg',
    name: 'Season 7: Return to the Golden Realm',
    theme: '30 Temples, Gold Dust & Tank Awakenings',
    accent: '#eab308',
    urPromo: 'HERO AWAKENING: Murphy, Carlie & McGregor!',
    coreMechanic: 'Tighter tactical desert map, Gold Dust 8-week leaderboard, 30 Temples (max 3 per alliance on Day 15), and Combat Plans (Attack/Support/Farm trees)!',
    resistanceStat: 'Golden Realm Resistance & Combat Plans',
    loop: [
      { label: 'Combat Plans', sub: 'Atk / Supp / Farm' },
      { label: 'Gold Dust Race', sub: '8-Week Ranking' },
      { label: '30 Temples (Day 15)', sub: 'Max 3 / Alliance' },
      { label: 'Tank Awakenings', sub: 'Murphy/Carlie/McG' }
    ],
    buildings: ['Seasonal Gold Dust Facilities', 'Combat Plan Hall', '3 Selected Temples (7 Types)', 'Alliance Outposts'],
    priorities: [
      'Pre-plan your Alliance\'s 3 target Temples BEFORE Day 15 (Week 3) — each of the 7 Temple types grants a unique Alliance Skill!',
      'Choose your Combat Plan specialization (Attack / Support / Farm) based on your alliance role.',
      'Awaken your main Squad 1 Frontline Defender (Murphy for Tank, Carlie for Air, or McGregor for Missile) for massive survivability!',
      'Focus relentlessly on Gold Dust accumulation — top Gold Dust alliance wins the 8-week season.'
    ],
    proTip: 'Season 7 rewards full-alliance mobility and participation over raw whale count — coordinate Day 15 Temple locks early!'
  }
];
