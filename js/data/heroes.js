window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.HEROES = [
  // ===================== UR TANK HEROES (5) =====================
  {
    id: 'kimberly',
    name: 'Kimberly',
    title: 'Rocket Shadow',
    rarity: 'UR',
    type: 'Tank',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Energy',
    tier: 'S+',
    baseStats: { atk: 108, def: 70, hp: 82, spd: 92 },
    combatTag: 'aoe_burst',
    skills: [
      { slot: 'Auto Attack', name: 'Energy Assault', desc: 'Fires condensed energy rockets at front-row enemies, dealing sustained single-target & splash energy damage.' },
      { slot: 'Tactics', name: 'Barrage Strike', desc: 'Unleashes a devastating volley of energy rockets across multiple targets, melting enemy front and back lines.' },
      { slot: 'Passive', name: 'Energy Boost', desc: 'Massively amplifies Kimberly\'s own energy damage output and critical strike scaling throughout battle.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Permanently boosts Hero Attack, Defense, and HP percentages as stars increase.' }
    ],
    skillPriority: 'Tactics (Barrage Strike) → Passive (Energy Boost) → Auto Attack (Energy Assault)',
    gearPriority: ['Railgun (Mythic #1)', 'Data Chip', 'Radar', 'Armor'],
    ew: {
      available: true,
      name: 'Rocket Shadow Launcher',
      lv1: 'Upgrades Barrage Strike with extra rocket hits and boosted base attack stats.',
      lv10: 'Adds an energy amplification debuff/stack so every volley hits harder.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Tank heroes in your squad.',
      lv30: 'Unlocks massive rocket barrage explosion scaling for PvP and World Boss dominance.'
    },
    verdict: 'The #1 carry hero for most players from Day 1 to late game. Put your first 5-star shards, Mythic Railgun, and Exclusive Weapon here.'
  },
  {
    id: 'murphy',
    name: 'Murphy',
    title: 'Unyielding Warrior',
    rarity: 'UR',
    type: 'Tank',
    role: 'Defense',
    row: 'Front',
    dmgType: 'Physical',
    tier: 'S+',
    baseStats: { atk: 72, def: 104, hp: 108, spd: 78 },
    combatTag: 'team_shield',
    skills: [
      { slot: 'Auto Attack', name: 'Cannon Fire', desc: 'Fires heavy tank shells at the enemy frontline for steady physical damage.' },
      { slot: 'Tactics', name: 'Ironclad Barrier', desc: 'Grants a damage-reduction shield to front-row allies (and full squad with EW), absorbing massive incoming bursts.' },
      { slot: 'Passive', name: 'Stand Firm', desc: 'Reduces physical damage taken by the squad and increases Murphy\'s defensive resilience.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Increases base HP, Defense, and Attack stats for frontline longevity.' }
    ],
    skillPriority: 'Tactics (Ironclad Barrier) → Passive (Stand Firm) → Auto Attack (hold at Lv 20)',
    gearPriority: ['Radar', 'Armor', 'Data Chip', 'Railgun'],
    ew: {
      available: true,
      name: 'Aegis Cannon',
      lv1: 'Strengthens Ironclad Barrier shield value and extends mitigation window.',
      lv10: 'Extends protective damage-reduction coverage to back-row allies against burst squads.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Tank heroes.',
      lv30: 'Peak defensive wall that counters heavy Missile & Aircraft burst openers.'
    },
    verdict: 'Your first UR defender and the cornerstone of every Tank frontline. Easy to obtain early and stays relevant forever.'
  },
  {
    id: 'williams',
    name: 'Williams',
    title: 'Storm Hunter',
    rarity: 'UR',
    type: 'Tank',
    role: 'Defense',
    row: 'Front',
    dmgType: 'Physical',
    tier: 'S',
    baseStats: { atk: 70, def: 108, hp: 106, spd: 76 },
    combatTag: 'stun_tank',
    skills: [
      { slot: 'Auto Attack', name: 'Stun Bomb', desc: 'Launches percussive shells at the frontline with disruption pressure.' },
      { slot: 'Tactics', name: 'Iron Will', desc: 'Generates heavy self-shielding and boosts overall team defense dramatically during combat.' },
      { slot: 'Passive', name: 'All-Around Armor', desc: 'Provides flat all-damage reduction to front-row companions and stacks defense buffs.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts base Attack, Defense, and HP scaling.' }
    ],
    skillPriority: 'Tactics (Iron Will) → Passive (All-Around Armor) → Auto Attack (hold at Lv 20)',
    gearPriority: ['Armor', 'Radar', 'Data Chip', 'Railgun'],
    ew: {
      available: true,
      name: 'Stormbreaker Shield',
      lv1: 'Boosts Iron Will damage reduction and frontline tankiness.',
      lv10: 'Enhances stun & defensive aura uptime across the frontline.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Tank heroes.',
      lv30: 'Turns Williams into an unbreakable brick wall paired with Murphy.'
    },
    verdict: 'The best partner alongside Murphy in the Tank frontline. Absorbs huge damage so Kimberly and Stetmann stay alive.'
  },
  {
    id: 'stetmann',
    name: 'Stetmann',
    title: 'EM Hunter',
    rarity: 'UR',
    type: 'Tank',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Energy',
    tier: 'S+',
    baseStats: { atk: 105, def: 68, hp: 80, spd: 90 },
    combatTag: 'crit_aoe',
    skills: [
      { slot: 'Auto Attack', name: 'Orb Lightning', desc: 'Fires electromagnetic orbs that deal consistent energy damage to enemy units.' },
      { slot: 'Tactics', name: 'Lightning Rush', desc: 'Blasts up to 3 enemy units with high-voltage AoE strikes capable of massive critical hits.' },
      { slot: 'Passive', name: 'Critical Charge', desc: 'Sharply increases critical rate and critical damage output for devastating mid-fight spikes.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts Hero Attack, Defense, and HP.' }
    ],
    skillPriority: 'Tactics (Lightning Rush) → Passive (Critical Charge) → Auto Attack (Orb Lightning)',
    gearPriority: ['Railgun', 'Data Chip', 'Radar', 'Armor'],
    ew: {
      available: true,
      name: 'EM Overcharger',
      lv1: 'Increases Lightning Rush arc damage and critical reliability.',
      lv10: 'Amplifies lightning splash damage against clustered squads.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Tank heroes.',
      lv30: 'Rivals Kimberly in total fight DPS during sustained PvP battles.'
    },
    verdict: 'The premier secondary DPS for Tank squads. Pairs with Kimberly and Marshall to delete enemy frontlines.'
  },
  {
    id: 'marshall',
    name: 'Marshall',
    title: 'Blade of Legion',
    rarity: 'UR',
    type: 'Tank',
    role: 'Support',
    row: 'Back',
    dmgType: 'Energy',
    tier: 'S',
    baseStats: { atk: 78, def: 84, hp: 92, spd: 95 },
    combatTag: 'team_buff',
    skills: [
      { slot: 'Auto Attack', name: 'Triad Harmony', desc: 'Fires tactical energy bursts while supporting allied targeting.' },
      { slot: 'Tactics', name: 'Command Strategy', desc: 'Massively boosts Attack, Crit Rate, and firepower for the entire squad (especially your highest-attack carry).' },
      { slot: 'Passive', name: 'Rapid Start', desc: 'Shortens skill cooldown cycles so your carries fire Tactics skills faster and more frequently.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts base Attack, Defense, and HP.' }
    ],
    skillPriority: 'Tactics (Command Strategy) → Passive (Rapid Start) → Auto Attack (low priority)',
    gearPriority: ['Radar', 'Armor', 'Data Chip', 'Railgun'],
    ew: {
      available: true,
      name: 'Legion Command Rifle',
      lv1: 'Strengthens Command Strategy attack boost and grants faster opening activation.',
      lv10: 'Adds extra crit damage amplification for your primary backline carry.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Tank heroes.',
      lv30: 'Turns Kimberly + Stetmann into an unstoppable World Boss & PvP engine.'
    },
    verdict: 'The ultimate force multiplier. Essential in Tank PvP squads and mandatory for Wanted Boss high scores.'
  },

  // ===================== UR AIRCRAFT HEROES (5) =====================
  {
    id: 'dva',
    name: 'DVA',
    title: 'Blade Striker',
    rarity: 'UR',
    type: 'Aircraft',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Energy',
    tier: 'S+',
    baseStats: { atk: 110, def: 69, hp: 82, spd: 96 },
    combatTag: 'aoe_burst',
    skills: [
      { slot: 'Auto Attack', name: 'Vortex Missile', desc: 'Fires rapid vortex missiles that deal heavy energy damage to enemy targets.' },
      { slot: 'Tactics', name: 'Steel Barrage', desc: 'Rains down an overwhelming multi-hit missile barrage that shreds Tank squads and backlines.' },
      { slot: 'Passive', name: 'Armament Upgrade', desc: 'Raises DVA\'s attack, crit, and Steel Barrage missile scaling.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts base Attack, Defense, and HP.' }
    ],
    skillPriority: 'Tactics (Steel Barrage) → Passive (Armament Upgrade) → Auto Attack (Vortex Missile)',
    gearPriority: ['Railgun (Mythic #1)', 'Data Chip', 'Radar', 'Armor'],
    ew: {
      available: true,
      name: 'Valkyrie Cannon',
      lv1: 'Boosts Steel Barrage damage and fires faster initial volleys.',
      lv10: 'Adds energy nova splash bursts on skill activation.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Aircraft heroes.',
      lv30: 'Unlocks lethal Energy Nova waves that wipe entire back rows.'
    },
    verdict: 'The Kimberly of Aircraft squads. Easily the #1 priority if you transition to Aircraft for mid/late-game PvP dominance.'
  },
  {
    id: 'lucius',
    name: 'Lucius',
    title: 'Sky Knight',
    rarity: 'UR',
    type: 'Aircraft',
    role: 'Defense',
    row: 'Front',
    dmgType: 'Energy',
    tier: 'S+',
    baseStats: { atk: 75, def: 105, hp: 106, spd: 86 },
    combatTag: 'energy_shield',
    skills: [
      { slot: 'Auto Attack', name: 'Lightning Triple Strike', desc: 'Strikes enemy frontliners with triple lightning attacks.' },
      { slot: 'Tactics', name: 'Knight\'s Spirit', desc: 'Deploys an energy-absorbing armor barrier across front-row allies, neutralizing Kimberly & Stetmann.' },
      { slot: 'Passive', name: 'Silver Armor', desc: 'Reduces all incoming energy damage taken by the squad — hard-countering Tank carries.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts base Attack, Defense, and HP.' }
    ],
    skillPriority: 'Tactics (Knight\'s Spirit) → Passive (Silver Armor) → Auto Attack (hold at Lv 20)',
    gearPriority: ['Radar (Mythic #1 for Defense)', 'Armor', 'Data Chip', 'Railgun'],
    ew: {
      available: true,
      name: 'Sky Knight Lance',
      lv1: 'Greatly enhances energy shield absorption and team durability.',
      lv10: 'Extends protective barrier power so backline carries survive burst combos.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Aircraft heroes.',
      lv30: 'Widely considered the single strongest Exclusive Weapon in the game.'
    },
    verdict: 'S+ defensive powerhouse. So strong against energy damage that even Tank squads sometimes splash Lucius in hybrids!'
  },
  {
    id: 'carlie',
    name: 'Carlie',
    title: 'Scamp',
    rarity: 'UR',
    type: 'Aircraft',
    role: 'Defense',
    row: 'Front',
    dmgType: 'Energy',
    tier: 'S',
    baseStats: { atk: 74, def: 103, hp: 104, spd: 88 },
    combatTag: 'debuff_tank',
    skills: [
      { slot: 'Auto Attack', name: 'Dual-string Rocket', desc: 'Fires twin rockets at enemy frontliners.' },
      { slot: 'Tactics', name: 'Inferno Blaze', desc: 'Scorches enemies while lowering their attack power, blunting enemy burst rounds.' },
      { slot: 'Passive', name: 'Energy Adaption', desc: 'Grants strong energy damage resistance so Carlie shrugs off Kimberly rockets.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts base Attack, Defense, and HP.' }
    ],
    skillPriority: 'Passive (Energy Adaption) → Tactics (Inferno Blaze) → Auto Attack (hold at Lv 20)',
    gearPriority: ['Radar', 'Armor', 'Data Chip', 'Railgun'],
    ew: {
      available: true,
      name: 'Inferno Thrusters',
      lv1: 'Boosts Inferno Blaze attack debuff and self-sustain.',
      lv10: 'Adds extra dodge/damage reduction against energy strikes.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Aircraft heroes.',
      lv30: 'Locks down Tank teams completely alongside Lucius.'
    },
    verdict: 'Your secondary frontline guardian for pure Aircraft teams. Stacks energy defense with Lucius to make Tank squads bounce off.'
  },
  {
    id: 'schuyler',
    name: 'Schuyler',
    title: 'Magblade',
    rarity: 'UR',
    type: 'Aircraft',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Energy',
    tier: 'S+',
    baseStats: { atk: 102, def: 72, hp: 82, spd: 98 },
    combatTag: 'backline_stun',
    skills: [
      { slot: 'Auto Attack', name: 'Power Barrage', desc: 'Unleashes rapid plasma bolts with fast attack cadence.' },
      { slot: 'Tactics', name: 'Blast Frenzy', desc: 'Strikes enemy back-row heroes directly with a high chance to STUN key carries like Kimberly or Tesla!' },
      { slot: 'Passive', name: 'Antimatter Armor', desc: 'Increases skill damage and grants bonus survivability during aerial duels.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts base Attack, Defense, and HP.' }
    ],
    skillPriority: 'Tactics (Blast Frenzy — max ASAP for stun) → Passive (Antimatter Armor) → Auto Attack',
    gearPriority: ['Railgun', 'Data Chip', 'Radar', 'Armor'],
    ew: {
      available: true,
      name: 'Magblade Projector',
      lv1: 'Increases Blast Frenzy damage and stun consistency.',
      lv10: 'Adds extra targets/burst damage to backline disruption.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Aircraft heroes.',
      lv30: 'Game-changing PvP stun machine that swings mirror matches and Tank matchups.'
    },
    verdict: 'The single most disruptive backline stunner in Last War. One well-timed stun on the enemy carry wins fights against higher-power players.'
  },
  {
    id: 'morrison',
    name: 'Morrison',
    title: 'The Reaper',
    rarity: 'UR',
    type: 'Aircraft',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Physical',
    tier: 'S',
    baseStats: { atk: 104, def: 70, hp: 81, spd: 94 },
    combatTag: 'armor_shred',
    skills: [
      { slot: 'Auto Attack', name: 'Full-Auto Machine Gun', desc: 'Sprays high-velocity physical rounds that bypass energy-only shields.' },
      { slot: 'Tactics', name: 'Armor-Piercing Shot', desc: 'Fires heavy physical armor-piercing rounds that shred enemy Defense stacks.' },
      { slot: 'Passive', name: 'Full Firepower', desc: 'Boosts physical damage and defense-shred stacking for the whole squad.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts base Attack, Defense, and HP.' }
    ],
    skillPriority: 'Tactics (Armor-Piercing Shot) → Passive (Full Firepower) → Auto Attack',
    gearPriority: ['Railgun', 'Data Chip', 'Radar', 'Armor'],
    ew: {
      available: true,
      name: 'Reaper Rotary Cannon',
      lv1: 'Enhances defense reduction and physical burst.',
      lv10: 'Further strips enemy armor during Air vs Air mirrors.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Aircraft heroes.',
      lv30: 'Dominates Air mirror matches where enemy Lucius/Carlie stack energy resistance.'
    },
    verdict: 'Crucial physical-damage Aircraft DPS. Because Carlie & Lucius resist Energy, Morrison is the secret weapon that wins Air vs Air battles.'
  },

  // ===================== UR MISSILE HEROES (5) =====================
  {
    id: 'tesla',
    name: 'Tesla',
    title: 'Magnetic Expert',
    rarity: 'UR',
    type: 'Missile',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Energy',
    tier: 'S+',
    baseStats: { atk: 107, def: 71, hp: 83, spd: 95 },
    combatTag: 'chain_aoe',
    skills: [
      { slot: 'Auto Attack', name: 'Lightning Chain', desc: 'Fires arcing electricity that chains between multiple enemy heroes.' },
      { slot: 'Tactics', name: 'Electric Grid Lockdown', desc: 'Blasts up to 3 targets with high-voltage chain damage that tears through Aircraft formations.' },
      { slot: 'Passive', name: 'Magnetic Field', desc: 'Increases energy resistance and amplifies chain lightning damage output.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts base Attack, Defense, and HP.' }
    ],
    skillPriority: 'Tactics (Electric Grid Lockdown) → Passive (Magnetic Field) → Auto Attack',
    gearPriority: ['Railgun (Mythic #1)', 'Data Chip', 'Radar', 'Armor'],
    ew: {
      available: true,
      name: 'Arc Coil Array',
      lv1: 'Boosts Electric Grid Lockdown chain damage and adds extra arcs.',
      lv10: 'Amplifies damage against Aircraft and clustered backlines.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Missile heroes.',
      lv30: 'One of the highest AoE DPS ceilings in late-game whale PvP.'
    },
    verdict: 'The centerpiece DPS of Missile squads. Destroys Aircraft meta teams once properly starred and equipped.'
  },
  {
    id: 'swift',
    name: 'Swift',
    title: 'Thunder',
    rarity: 'UR',
    type: 'Missile',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Physical',
    tier: 'S',
    baseStats: { atk: 106, def: 69, hp: 82, spd: 99 },
    combatTag: 'execute_sniper',
    skills: [
      { slot: 'Auto Attack', name: 'Targeted Strike', desc: 'Fires precision physical missiles at vulnerable enemy units.' },
      { slot: 'Tactics', name: 'Weakness Targeting', desc: 'Locks onto the lowest-HP enemy hero to execute damaged carries quickly.' },
      { slot: 'Passive', name: 'Precise Guidance', desc: 'Boosts attack power and execution damage against weakened targets.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts base Attack, Defense, and HP.' }
    ],
    skillPriority: 'Tactics (Weakness Targeting) → Passive (Precise Guidance) → Auto Attack',
    gearPriority: ['Railgun', 'Data Chip', 'Radar', 'Armor'],
    ew: {
      available: true,
      name: 'Thunder Precision Pod',
      lv1: 'Greatly raises execution multiplier on low-HP enemies.',
      lv10: 'Triggers bonus follow-up missiles when locking onto weakened targets.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Missile heroes.',
      lv30: 'Even viable in front-row counter-attack setups with Adam!'
    },
    verdict: 'Lethal finisher who deletes injured heroes before they fire a second Tactics skill. Key for Missile PvP and Boss damage.'
  },
  {
    id: 'fiona',
    name: 'Fiona',
    title: 'Lion Cub',
    rarity: 'UR',
    type: 'Missile',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Physical',
    tier: 'S',
    baseStats: { atk: 104, def: 70, hp: 83, spd: 91 },
    combatTag: 'aoe_burst',
    skills: [
      { slot: 'Auto Attack', name: 'Double Trajectory', desc: 'Launches dual physical missiles that hit frontline and adjacent targets.' },
      { slot: 'Tactics', name: 'Atomic Blast', desc: 'Drops a massive explosive payload hitting the entire enemy squad with splash damage.' },
      { slot: 'Passive', name: 'Ballistic Boost', desc: 'Increases physical attack damage and shields/reduces incoming splash threat.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts base Attack, Defense, and HP.' }
    ],
    skillPriority: 'Tactics (Atomic Blast) → Passive (Ballistic Boost) → Auto Attack',
    gearPriority: ['Railgun', 'Data Chip', 'Radar', 'Armor'],
    ew: {
      available: true,
      name: 'Atomic Warhead Rig',
      lv1: 'Increases Atomic Blast blast radius and physical multiplier.',
      lv10: 'Applies attack debuff or bonus detonation damage to hit targets.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Missile heroes.',
      lv30: 'Rounds out the terrifying triple-DPS Missile backline.'
    },
    verdict: 'High-impact AoE Missile attacker who softens the entire enemy team so Swift can execute them.'
  },
  {
    id: 'adam',
    name: 'Adam',
    title: 'Titan',
    rarity: 'UR',
    type: 'Missile',
    role: 'Defense',
    row: 'Front',
    dmgType: 'Physical',
    tier: 'S+',
    baseStats: { atk: 84, def: 102, hp: 104, spd: 85 },
    combatTag: 'counter_tank',
    skills: [
      { slot: 'Auto Attack', name: 'MK43 Vehicle-Mounted Machine Gun', desc: 'Rapid-fire turret gun that shreds attackers up close.' },
      { slot: 'Tactics', name: 'Counter Defense', desc: 'Enters counter-state: front-row allies gain defense and immediately counter-attack whenever hit!' },
      { slot: 'Passive', name: 'Spike Armor', desc: 'Boosts frontline counter-attack damage and reduces incoming burst.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts base Attack, Defense, and HP.' }
    ],
    skillPriority: 'Tactics (Counter Defense) → Passive (Spike Armor) → Auto Attack',
    gearPriority: ['Armor', 'Radar', 'Railgun', 'Data Chip'],
    ew: {
      available: true,
      name: 'Titan Counter Turret',
      lv1: 'Boosts counter-attack damage and frontline damage mitigation.',
      lv10: 'Allows counter-attacks to trigger more aggressively against multi-hit Air skills.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Missile heroes.',
      lv30: 'Enables the famous front-row Swift/Tesla counter-attack meta.'
    },
    verdict: 'The tactical brain of Missile squads. His counter-attack mechanic punishes multi-hit Aircraft heroes ruthlessly.'
  },
  {
    id: 'mcgregor',
    name: 'McGregor',
    title: 'Ironclad General',
    rarity: 'UR',
    type: 'Missile',
    role: 'Defense',
    row: 'Front',
    dmgType: 'Physical',
    tier: 'S',
    baseStats: { atk: 72, def: 104, hp: 112, spd: 79 },
    combatTag: 'taunt_tank',
    skills: [
      { slot: 'Auto Attack', name: 'Forward Rush', desc: 'Heavy frontline strike that holds enemy attention.' },
      { slot: 'Tactics', name: 'Unyielding Heart', desc: 'Taunts enemies and fortifies himself with huge damage mitigation and health shields.' },
      { slot: 'Passive', name: 'HP Boost', desc: 'Massively inflates McGregor\'s maximum HP pool so he outlasts Aircraft bursts.' },
      { slot: 'Expertise', name: 'Super Sensing', desc: 'Boosts base Attack, Defense, and HP.' }
    ],
    skillPriority: 'Tactics (Unyielding Heart) → Passive (HP Boost) → Auto Attack (hold at Lv 20)',
    gearPriority: ['Armor', 'Radar', 'Data Chip', 'Railgun'],
    ew: {
      available: true,
      name: 'Ironclad Bulwark',
      lv1: 'Strengthens taunt durability and shields McGregor during heavy focus fire.',
      lv10: 'Reflects/mitigates burst from enemy backline strikers.',
      lv20: 'Permanent +7.5% Attack, Defense & HP to ALL Missile heroes.',
      lv30: 'Keeps the Missile backline untouched long enough to nuke Aircraft teams.'
    },
    verdict: 'Beefy taunt specialist who absorbs Aircraft burst while Adam triggers counter-fire and Tesla/Fiona/Swift wipe the board.'
  },

  // ===================== SSR HEROES (12) =====================
  {
    id: 'mason',
    name: 'Mason',
    title: 'Heavy Gunner',
    rarity: 'SSR',
    type: 'Tank',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Physical',
    tier: 'A',
    urPromotion: 'Season 1 UR Promotion (needs 5★ SSR Mason + Legendary Hero Badge)',
    baseStats: { atk: 92, def: 64, hp: 76, spd: 86 },
    combatTag: 'pve_boss',
    skills: [
      { slot: 'Auto Attack', name: 'Suppressive Fire', desc: 'Rapid heavy machine-gun bursts against frontline targets.' },
      { slot: 'Tactics', name: 'Armor-Piercing Barrage', desc: 'Deals heavy physical burst with massive bonus damage against Monsters/Zombies.' },
      { slot: 'Passive', name: 'Heroic Aura', desc: 'Buffs back-row Tank allies\' attack power — making him a superstar for World Bosses.' },
      { slot: 'Expertise', name: 'Monster Hunter', desc: 'Extra PvE & Wall of Honor scaling (upgrades significantly upon Season 1 UR promotion).' }
    ],
    skillPriority: 'Passive (Heroic Aura) → Tactics → Auto Attack',
    gearPriority: ['Railgun', 'Data Chip', 'Radar', 'Armor'],
    verdict: 'The #1 F2P hero in the game. Easy to 5-star via Alliance Store, promotes to UR in Season 1, and stays top-tier for Wanted World Bosses!'
  },
  {
    id: 'violet',
    name: 'Violet',
    title: 'Acid Guardian',
    rarity: 'SSR',
    type: 'Tank',
    role: 'Defense',
    row: 'Front',
    dmgType: 'Energy',
    tier: 'A',
    urPromotion: 'Season 2 UR Promotion (needs 5★ SSR Violet + Legendary Hero Badge)',
    baseStats: { atk: 68, def: 94, hp: 98, spd: 78 },
    combatTag: 'poison_tank',
    skills: [
      { slot: 'Auto Attack', name: 'Acid Spray', desc: 'Coats frontline enemies in corrosive acid for steady DoT damage.' },
      { slot: 'Tactics', name: 'Venomous Barrier', desc: 'Creates a corrosive zone dealing AoE damage while reducing incoming damage.' },
      { slot: 'Passive', name: 'Corrosive Armor', desc: 'Boosts defense and inflicts extra damage against zombies and frontline attackers.' },
      { slot: 'Expertise', name: 'Resilience', desc: 'Increases base HP and Defense (expanded in Season 2 UR promotion).' }
    ],
    skillPriority: 'Tactics → Passive → Auto Attack',
    gearPriority: ['Armor', 'Radar', 'Data Chip', 'Railgun'],
    verdict: 'Best F2P frontline partner for Murphy until you unlock and 4★ Williams. Promotes to UR in Season 2.'
  },
  {
    id: 'scarlett',
    name: 'Scarlett',
    title: 'Flame Shield',
    rarity: 'SSR',
    type: 'Tank',
    role: 'Defense',
    row: 'Front',
    dmgType: 'Physical',
    tier: 'A',
    urPromotion: 'Season 3 UR Promotion (needs 5★ SSR Scarlett + Legendary Hero Badge)',
    baseStats: { atk: 66, def: 96, hp: 96, spd: 77 },
    combatTag: 'shield_tank',
    skills: [
      { slot: 'Auto Attack', name: 'Flame Burst', desc: 'Fires incendiary rounds at enemy frontliners.' },
      { slot: 'Tactics', name: 'Blazing Shield', desc: 'Grants a strong damage-absorbing shield to frontline defenders.' },
      { slot: 'Passive', name: 'Fireproof Plating', desc: 'Increases overall defense and physical resistance for PvP survivability.' },
      { slot: 'Expertise', name: 'Iron Guard', desc: 'Boosts base tank stats (gains huge PvP durability after Season 3 UR promotion).' }
    ],
    skillPriority: 'Tactics → Passive → Auto Attack',
    gearPriority: ['Armor', 'Radar', 'Data Chip', 'Railgun'],
    verdict: 'Slightly stronger than Violet in early PvP (while Violet wins PvE). Becomes a top-tier UR defender in Season 3!'
  },
  {
    id: 'sarah',
    name: 'Sarah',
    title: 'Sky Medic',
    rarity: 'SSR',
    type: 'Aircraft',
    role: 'Support',
    row: 'Back',
    dmgType: 'Energy',
    tier: 'A',
    urPromotion: 'Season 4 UR Promotion (needs 5★ SSR Sarah + Legendary Hero Badge)',
    baseStats: { atk: 74, def: 78, hp: 86, spd: 90 },
    combatTag: 'team_buff',
    skills: [
      { slot: 'Auto Attack', name: 'Pulse Shot', desc: 'Fires focused aerial energy shots.' },
      { slot: 'Tactics', name: 'Aerial Support', desc: 'Boosts Aircraft squad attack damage and combat tempo (great for Aircraft World Boss scores).' },
      { slot: 'Passive', name: 'Tactical Wing', desc: 'Increases bonus damage against monsters and speeds up allied assault.' },
      { slot: 'Expertise', name: 'Flight Command', desc: 'Upgrades Aircraft stats and gains full UR scaling in Season 4.' }
    ],
    skillPriority: 'Tactics → Passive → Auto Attack',
    gearPriority: ['Radar', 'Armor', 'Data Chip', 'Railgun'],
    verdict: 'Strong budget Aircraft support and World Boss booster. Promotes to UR in Season 4.'
  },
  {
    id: 'venom',
    name: 'Venom',
    title: 'Toxin Striker',
    rarity: 'SSR',
    type: 'Missile',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Energy',
    tier: 'A',
    urPromotion: 'Season 5 UR Promotion (Wild West spotlight UR upgrade)',
    baseStats: { atk: 90, def: 64, hp: 75, spd: 87 },
    combatTag: 'poison_dps',
    skills: [
      { slot: 'Auto Attack', name: 'Toxic Dart', desc: 'Fires poisoned warheads that deal lingering damage over time.' },
      { slot: 'Tactics', name: 'Venom Barrage', desc: 'Launches corrosive missiles across multiple targets, stacking DoT pressure.' },
      { slot: 'Passive', name: 'Lethal Toxin', desc: 'Amplifies damage over time and attack rating against weakened foes.' },
      { slot: 'Expertise', name: 'Bio-Munitions', desc: 'Gains substantial UR stat scaling in Season 5.' }
    ],
    skillPriority: 'Tactics → Passive → Auto Attack',
    gearPriority: ['Railgun', 'Data Chip', 'Radar', 'Armor'],
    verdict: 'Solid early Missile DPS placeholder and receives the Season 5 Wild West UR promotion.'
  },
  {
    id: 'monica',
    name: 'Monica',
    title: 'Treasure Hunter',
    rarity: 'SSR',
    type: 'Tank',
    role: 'Support',
    row: 'Back',
    dmgType: 'Energy',
    tier: 'B',
    baseStats: { atk: 72, def: 74, hp: 82, spd: 86 },
    combatTag: 'loot_support',
    skills: [
      { slot: 'Auto Attack', name: 'Tactical Shot', desc: 'Standard backline support fire.' },
      { slot: 'Tactics', name: 'Suppression Field', desc: 'Reduces enemy attack output while dealing light damage.' },
      { slot: 'Passive', name: 'Treasure Hunter', desc: 'Increases Food, Iron, and Coin loot gained from defeating Doom Elites & Zombies!' },
      { slot: 'Expertise', name: 'Resourceful', desc: 'Boosts base survivability for farming marches.' }
    ],
    skillPriority: 'Passive (Treasure Hunter — MAX THIS for farming!) → ignore combat skills',
    gearPriority: ['No Mythic gear needed — utility march only'],
    verdict: 'Never use in late-game PvP, but ALWAYS put Monica in your Doom Elite / Zombie rally squad for huge extra resources!'
  },
  {
    id: 'richard',
    name: 'Richard',
    title: 'Assault Trooper',
    rarity: 'SSR',
    type: 'Tank',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Physical',
    tier: 'B',
    baseStats: { atk: 84, def: 66, hp: 76, spd: 83 },
    combatTag: 'single_dps',
    skills: [
      { slot: 'Auto Attack', name: 'Heavy Rifle', desc: 'Consistent single-target physical damage.' },
      { slot: 'Tactics', name: 'Focused Fire', desc: 'Fires a burst volley with minor stun/disruption chance.' },
      { slot: 'Passive', name: 'Combat Readiness', desc: 'Boosts attack power slightly in early skirmishes.' },
      { slot: 'Expertise', name: 'Veteran', desc: 'Basic stat boost.' }
    ],
    skillPriority: 'Save skill medals — replace with Kimberly / Stetmann / Mason',
    gearPriority: ['Temporary hand-me-down gear only'],
    verdict: 'Decent Week 1–3 Tank filler, then quickly benched once you have Mason, Kimberly, Stetmann, and Marshall.'
  },
  {
    id: 'farhad',
    name: 'Farhad',
    title: 'Demolitionist',
    rarity: 'SSR',
    type: 'Tank',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Energy',
    tier: 'B',
    baseStats: { atk: 83, def: 63, hp: 74, spd: 82 },
    combatTag: 'single_dps',
    skills: [
      { slot: 'Auto Attack', name: 'Grenade Toss', desc: 'Lobs explosive charges at enemy frontliners.' },
      { slot: 'Tactics', name: 'Heavy Bombardment', desc: 'Deals single-target explosive burst damage.' },
      { slot: 'Passive', name: 'Blast Radius', desc: 'Increases skill damage output modestly.' },
      { slot: 'Expertise', name: 'Explosives', desc: 'Basic stat scaling.' }
    ],
    skillPriority: 'Do NOT invest heavy medals; temporary early filler only',
    gearPriority: ['Temporary gear only'],
    verdict: 'Early-game Tank DPS placeholder. Replace immediately with Mason or UR Tank carries.'
  },
  {
    id: 'maxwell',
    name: 'Maxwell',
    title: 'Ace Pilot',
    rarity: 'SSR',
    type: 'Aircraft',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Physical',
    tier: 'B',
    baseStats: { atk: 88, def: 64, hp: 75, spd: 89 },
    combatTag: 'aoe_burst',
    skills: [
      { slot: 'Auto Attack', name: 'Strafing Run', desc: 'Fires aerial bursts at front-row enemies.' },
      { slot: 'Tactics', name: 'Destructive Firepower', desc: 'Targets front-row units with explosive burst and a brief stun chance.' },
      { slot: 'Passive', name: 'Air Superiority', desc: 'Bonus damage against PvE targets and improved attack.' },
      { slot: 'Expertise', name: 'Pilot Instinct', desc: 'Basic Aircraft stat boost.' }
    ],
    skillPriority: 'Tactics → Passive (only if running an early SSR Air squad)',
    gearPriority: ['Railgun', 'Data Chip'],
    verdict: 'Best SSR Aircraft attacker for Squad 2 until you unlock DVA, Schuyler, and Morrison.'
  },
  {
    id: 'cage',
    name: 'Cage',
    title: 'Air Defender',
    rarity: 'SSR',
    type: 'Aircraft',
    role: 'Defense',
    row: 'Front',
    dmgType: 'Physical',
    tier: 'B',
    baseStats: { atk: 65, def: 90, hp: 92, spd: 80 },
    combatTag: 'shield_tank',
    skills: [
      { slot: 'Auto Attack', name: 'Flak Cannon', desc: 'Fires defensive shells at frontline enemies.' },
      { slot: 'Tactics', name: 'Airframe Guard', desc: 'Reduces incoming damage to hold the front row.' },
      { slot: 'Passive', name: 'Reinforced Hull', desc: 'Increases defense and HP slightly.' },
      { slot: 'Expertise', name: 'Stalwart', desc: 'Basic defensive scaling.' }
    ],
    skillPriority: 'Minimal investment — replace with Lucius & Carlie',
    gearPriority: ['Armor', 'Radar'],
    verdict: 'Early Aircraft frontline filler until you recruit Carlie and Lucius.'
  },
  {
    id: 'elsa',
    name: 'Elsa',
    title: 'Missile Vanguard',
    rarity: 'SSR',
    type: 'Missile',
    role: 'Defense',
    row: 'Front',
    dmgType: 'Physical',
    tier: 'B',
    baseStats: { atk: 65, def: 91, hp: 93, spd: 79 },
    combatTag: 'shield_tank',
    skills: [
      { slot: 'Auto Attack', name: 'Rocket Shield Bash', desc: 'Frontline physical attack.' },
      { slot: 'Tactics', name: 'Defensive Matrix', desc: 'Self-buffs defense and mitigates incoming hits.' },
      { slot: 'Passive', name: 'Plated Chassis', desc: 'Increases HP and defense for early Missile teams.' },
      { slot: 'Expertise', name: 'Vanguard', desc: 'Basic frontline stat scaling.' }
    ],
    skillPriority: 'Hold medals — replace with Adam & McGregor',
    gearPriority: ['Armor', 'Radar'],
    verdict: 'Starter Missile tank for Squad 3 until you obtain McGregor and Adam.'
  },
  {
    id: 'braz',
    name: 'Braz',
    title: 'Rocketeer',
    rarity: 'SSR',
    type: 'Missile',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Physical',
    tier: 'B',
    baseStats: { atk: 86, def: 63, hp: 74, spd: 85 },
    combatTag: 'debuff_dps',
    skills: [
      { slot: 'Auto Attack', name: 'Salvo Shot', desc: 'Fires rapid rockets at front-row enemies.' },
      { slot: 'Tactics', name: 'Concussion Missile', desc: 'Deals missile damage and slows enemy attack tempo.' },
      { slot: 'Passive', name: 'Ordnance Mastery', desc: 'Boosts attack power for Missile formations.' },
      { slot: 'Expertise', name: 'Munitions', desc: 'Basic stat boost.' }
    ],
    skillPriority: 'Minimal investment unless filling Squad 3',
    gearPriority: ['Railgun', 'Data Chip'],
    verdict: 'Early Missile DPS filler; quickly outclassed by Tesla, Swift, and Fiona.'
  },

  // ===================== SR HEROES (4) =====================
  {
    id: 'loki',
    name: 'Loki',
    title: 'Rookie Defender',
    rarity: 'SR',
    type: 'Tank',
    role: 'Defense',
    row: 'Front',
    dmgType: 'Physical',
    tier: 'C',
    baseStats: { atk: 54, def: 74, hp: 78, spd: 72 },
    combatTag: 'basic',
    skills: [
      { slot: 'Auto Attack', name: 'Rifle Burst', desc: 'Basic single-target physical attack.' },
      { slot: 'Tactics', name: 'Guard Stance', desc: 'Small temporary defense boost.' },
      { slot: 'Passive', name: 'Toughness', desc: 'Minor HP increase.' },
      { slot: 'Expertise', name: 'None', desc: 'SR heroes lack late-game expertise scaling.' }
    ],
    skillPriority: 'NEVER spend skill medals or universal shards here.',
    gearPriority: ['None — replace on Day 1–2'],
    verdict: 'Tutorial frontline tank. Replace with Murphy, Violet, or Scarlett immediately.'
  },
  {
    id: 'gump',
    name: 'Gump',
    title: 'Frontline Grunt',
    rarity: 'SR',
    type: 'Tank',
    role: 'Defense',
    row: 'Front',
    dmgType: 'Physical',
    tier: 'C',
    baseStats: { atk: 56, def: 72, hp: 76, spd: 71 },
    combatTag: 'basic',
    skills: [
      { slot: 'Auto Attack', name: 'Twin Shot', desc: 'Hits two front-row targets for light physical damage.' },
      { slot: 'Tactics', name: 'Brace', desc: 'Minor frontline damage mitigation.' },
      { slot: 'Passive', name: 'Grit', desc: 'Small flat defense boost.' },
      { slot: 'Expertise', name: 'None', desc: 'SR heroes have no late-game scaling.' }
    ],
    skillPriority: 'NEVER invest resources past tutorial.',
    gearPriority: ['None'],
    verdict: 'Early tutorial placeholder. Use only for gathering marches later.'
  },
  {
    id: 'ambolt',
    name: 'Ambolt',
    title: 'Scout Pilot',
    rarity: 'SR',
    type: 'Aircraft',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Physical',
    tier: 'C',
    baseStats: { atk: 68, def: 52, hp: 62, spd: 80 },
    combatTag: 'basic',
    skills: [
      { slot: 'Auto Attack', name: 'Light Strafing', desc: 'Targets up to two front-row enemies for light damage.' },
      { slot: 'Tactics', name: 'Quick Volley', desc: 'Basic aerial missile burst.' },
      { slot: 'Passive', name: 'Agility', desc: 'Minor attack increase.' },
      { slot: 'Expertise', name: 'None', desc: 'No late-game scaling.' }
    ],
    skillPriority: 'NEVER invest skill medals.',
    gearPriority: ['None'],
    verdict: 'Starter Aircraft filler. Replace immediately with Maxwell, Sarah, or UR Aircraft.'
  },
  {
    id: 'kane',
    name: 'Kane',
    title: 'Rookie Gunner',
    rarity: 'SR',
    type: 'Missile',
    role: 'Attack',
    row: 'Back',
    dmgType: 'Physical',
    tier: 'C',
    baseStats: { atk: 66, def: 50, hp: 60, spd: 76 },
    combatTag: 'basic',
    skills: [
      { slot: 'Auto Attack', name: 'Light Rocket', desc: 'Basic single-target missile attack.' },
      { slot: 'Tactics', name: 'Direct Shot', desc: 'Single-target physical shot.' },
      { slot: 'Passive', name: 'Focus', desc: 'Small attack bonus.' },
      { slot: 'Expertise', name: 'None', desc: 'No late-game scaling.' }
    ],
    skillPriority: 'NEVER invest skill medals or EXP.',
    gearPriority: ['None'],
    verdict: 'Lowest priority hero in the game. Keep at Lv 1 or use purely for resource gathering.'
  }
];

window.LW.data.getHeroById = function (id) {
  return window.LW.data.HEROES.find((h) => h.id === id) || null;
};
