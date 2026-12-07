window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.VS_SCHEDULE = [
  {
    dayIndex: 1,
    day: 'Monday',
    theme: 'Radar Training',
    vp: '1 VP',
    spend: ['Claim stacked Radar Tasks (from Sunday!)', 'Spend Stamina (Zombies / Doom Elites)', 'Drone Combat Data & Leveling', 'Finish Resource Gathering marches', 'Hero EXP (minor) & Chip chests'],
    hoard: ['Building completions', 'Research speedups', 'Hero Shards & Recruitment Tickets', 'Troop Training speedups'],
    armsRaceTip: 'Pair Stamina spend with Drone Boost Arms Race, and Radar claims with Radar/Hero blocks.'
  },
  {
    dayIndex: 2,
    day: 'Tuesday',
    theme: 'Base Expansion',
    vp: '2 VP',
    spend: ['Pop completed Building gift boxes!', 'Construction Speedups', 'Send UR (Gold) Trucks & Secret Tasks', 'Survivor Recruitment Tickets'],
    hoard: ['Research completions & Valor Badges', 'Drone Component Chests', 'Hero Shards & Skill Medals'],
    armsRaceTip: 'Start 24–48h buildings on Sunday/Monday so they finish on Tuesday, then pop them during the City Building Arms Race block!'
  },
  {
    dayIndex: 3,
    day: 'Wednesday',
    theme: 'Age of Science',
    vp: '2 VP',
    spend: ['Complete Research & use Research Speedups', 'Spend Valor Badges (huge points!)', 'Open ALL Drone Component Chests', 'Claim Radar tasks'],
    hoard: ['Hero Shards, EXP, Skill Medals & Tavern Tickets', 'Training Speedups'],
    armsRaceTip: 'Save your biggest Special Forces / Valor Badge researches for Wednesday during the Tech Research Arms Race window.'
  },
  {
    dayIndex: 4,
    day: 'Thursday',
    theme: 'Train Heroes',
    vp: '2 VP',
    spend: ['Tavern Hero Recruitment Tickets', 'UR / SSR Hero Shards & Exclusive Weapon Shards', 'Hero EXP & Skill Medals'],
    hoard: ['Troop Training Speedups', 'Building & Research Speedups'],
    armsRaceTip: 'Dump ALL Hero EXP and Shards during the Hero Advancement Arms Race block for instant 3-chest double dip!'
  },
  {
    dayIndex: 5,
    day: 'Friday',
    theme: 'Total Mobilization',
    vp: '2 VP',
    spend: ['Train & Promote Troops (Barracks waterfall trick!)', 'ANY Speedups (Training, Building, Research)', 'Radar Tasks & Remaining completions'],
    hoard: ['Healing Speedups & Shield for Saturday Enemy Buster!'],
    armsRaceTip: 'Use the Barracks Waterfall: Train T6→T7→T8→T9→T10 in stages across your 4 barracks, then promote on Friday during Unit Progression Arms Race!'
  },
  {
    dayIndex: 6,
    day: 'Saturday',
    theme: 'Enemy Buster (Kill Event)',
    vp: '4 VP (DECIDER!)',
    spend: ['Kill enemy server troops (Tiles / Bases / Capitol)', 'Heal wounded troops in small 30–60m batches (Alliance Help!)', 'UR Trucks & Secret Tasks'],
    hoard: ['DEPLOY 24h PEACE SHIELD before sleeping!'],
    armsRaceTip: 'Never leave troops unshielded offline on Saturday. Getting zeroed wipes out weeks of food/iron/speedups.'
  },
  {
    dayIndex: 0,
    day: 'Sunday',
    theme: 'Prep & Stack Day',
    vp: 'Prep',
    spend: ['Complete Radar tasks WITHOUT claiming the red dots!', 'Send long gatherers to return AFTER Monday reset', 'Start long Tuesday buildings'],
    hoard: ['Everything else! Check next week\'s VS opponent.'],
    armsRaceTip: 'Stacking ~35–40 unclaimed Radar tasks on Sunday lets you smash Monday\'s 7.2M VS score in 2 minutes!'
  }
];

window.LW.data.HQ_RUSH_PATH = [
  { hq: 'HQ 15 → 20', reqs: 'Tech Center, Tank Center, Wall, Barracks (1 only!), Hospital', goal: 'Unlock 4th March / T7 Troops & join a Top-3 active Alliance immediately.' },
  { hq: 'HQ 20 → 24', reqs: 'Tech Center, Tank Center, Drill Ground, Barracks Lv 20 → 24', goal: 'Unlock T8 Troops & Level-tied Resource Chests scale massively every HQ level!' },
  { hq: 'HQ 24 → 27', reqs: 'Tech Center, Tank Center, Wall, Hospital, Barracks Lv 27', goal: 'MAJOR MILESTONE: Unlock T9 Troops! Huge PvP & Doom Elite jump.' },
  { hq: 'HQ 27 → 30', reqs: 'Tech Center Lv 30, Tank Center Lv 30, Barracks Lv 30, Drill Ground Lv 30', goal: 'ENDGAME GATE: Unlocks T10 Troops via Special Forces + maximum resource chest yield!' },
  { hq: 'HQ 30 → 35', reqs: 'Age of Oil Tech Tree + Oil Wells + Core Military Buildings Lv 31–35', goal: 'Unlocks Hero Lv 155–175 cap, huge march size, and sets up T11 Troops post-Season 4.' }
];

window.LW.data.TOP_MISTAKES = [
  { title: 'Upgrading ALL Buildings Evenly', fix: 'ONLY upgrade HQ prerequisite buildings! Resource Chests scale directly with HQ level, so rushing HQ 27/30 gives WAY more resources than leveling Iron Mines to 25.' },
  { title: 'Spreading Resources Across 3 Squads', fix: 'Go TALL, not WIDE! Put 95% of UR Shards, Skill Medals, Gear Ore, and Drone Chips into Squad 1 until it is maxed.' },
  { title: 'Ignoring Alliance Duel (VS) Tech', fix: 'Max the Alliance Duel research tree to 100% BEFORE pushing deep combat tech. It literally doubles your daily Valor Badges & chest rewards.' },
  { title: 'Spending Outside VS / Arms Race Days', fix: 'Master "Save & Release": spend Shards ONLY on Thursday, Drone Chests ONLY on Wednesday, Buildings ONLY on Tuesday, Troops ONLY on Friday.' },
  { title: 'Crafting & Leveling Purple Gear Past Lv 20', fix: 'Dismantle spare purple gear and craft Gold (UR) Gear immediately. Only Gold gear can be promoted to Mythic (Red).' },
  { title: 'Ignoring Monica for Doom Elite Farming', fix: 'Put Monica (maxed Treasure Hunter passive) in your rally squad for Zombies/Doom Elites — free 20–40%+ extra Gold & Food every single day!' },
  { title: 'Not Using Capitol Buffs (Secretary of Development / Science)', fix: 'Apply for Secretary of Development (+50% build speed) or Secretary of Science (+50% research speed) BEFORE clicking big upgrades!' },
  { title: 'Using Diamonds on Speedups Instead of VIP 30-Day', fix: 'Always spend 10,000 Diamonds every month to keep VIP active (huge build/tech/attack buffs + free daily UR shard at VIP 11+!).' }
];

window.LW.data.SHOP_PRIORITY = [
  { shop: 'Alliance Store', buy: ['Universal UR Shards / Mason & Violet Shards', 'Drone Parts & Speedups', 'Teleports & Shields (as needed)'], skip: 'Common resource boxes & XP chests' },
  { shop: 'Campaign Store', buy: ['Drone Parts (BUY OUT WEEKLY!)', 'UR Gear Blueprints / Ceramic', 'Hero EXP & Stamina (if surplus)'], skip: 'Purple gear boxes once you craft Gold' },
  { shop: 'Honor Store (Winter/Desert Storm)', buy: ['UR Gear Blueprints (100% PRIORITY!)', 'Mythic Blueprints when available'], skip: 'EVERYTHING ELSE! Blueprints are the #1 late-game bottleneck!' },
  { shop: 'VIP Store', buy: ['Stamina', 'Drone Parts', 'Speedups (discounted 8h/3h)', 'UR Shards'], skip: 'Overpriced resource packs' }
];
