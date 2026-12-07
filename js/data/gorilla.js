window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.GORILLA = {
  name: 'Overlord Gorilla',
  subtitle: 'Season 2+ Heavy Combat Companion • Squad 1 Multiplier',
  image: 'assets/img/gorilla.jpg',
  unlockTiming: 'Late Season 2 (Polar Storm progression)',
  deployThreshold: 'Rookie Partner I (All 3 Training Lines at Lv 100)',
  deployRequirements: [
    { item: 'Training Guidebooks', qty: '~300,000', source: 'Tactical Institute, Daily Missions, Events' },
    { item: 'Training Certificates', qty: '~1,800', source: 'Overlord Radar Missions, Gorilla Armed Trucks' },
    { item: 'Bond Badges', qty: '24 (for Rookie I)', source: 'VIP Store, Alliance Store, VS & Event Shops — BUY EVERY TIME!' }
  ],
  trainingLines: [
    { name: 'Joint Attack', target: 'Lv 100', rule: 'Boosts offensive strike & squad attack link. Level evenly with other lines.' },
    { name: 'Defense Support', target: 'Lv 100', rule: 'Raises squad damage mitigation & armor defense. Never skip!' },
    { name: 'Survival', target: 'Lv 100', rule: 'Boosts HP pool so Gorilla stays alive to fire Brutal Roar.' }
  ],
  skills: [
    {
      priority: 1,
      tag: 'MAX FIRST (#1)',
      name: 'Brutal Roar',
      icon: 'assets/img/skill-buff.jpg',
      type: 'Enemy Debuff',
      desc: 'Unleashes a shockwave roar that heavily debuffs enemy combat stats — biggest swing in frontline survival & team DPS.'
    },
    {
      priority: 2,
      tag: 'PRIORITY #2',
      name: "Overlord's Armor",
      icon: 'assets/img/skill-defense.svg',
      type: 'Damage Reduction',
      desc: 'Grants heavy Damage Reduction & survivability to Overlord Gorilla so it stays alive longer to trigger team buffs.'
    },
    {
      priority: 3,
      tag: 'PRIORITY #3',
      name: 'Furious Hunt',
      icon: 'assets/img/skill-attack.jpg',
      type: 'Offensive Burst',
      desc: 'Increases Gorilla offensive attack output and battlefield pressure after core debuff & armor skills are leveled.'
    },
    {
      priority: 4,
      tag: 'LOW PRIORITY (#4)',
      name: 'Riot Shot',
      icon: 'assets/img/skill-attack.jpg',
      type: 'Secondary Damage',
      desc: "Lowest ROI per Overlord Skill Badge. Hold off until Brutal Roar, Overlord's Armor, and Furious Hunt are leveled."
    },
    {
      priority: 5,
      tag: 'AUTO UNLOCK (LV 51)',
      name: 'Expert Overlord',
      icon: 'assets/img/skill-passive.jpg',
      type: 'Passive Milestone',
      desc: 'Unlocks automatically at Overlord Lv 51 — requires ZERO Skill Badges.'
    }
  ],
  bondTiers: [
    { tier: 'New Partner', status: 'Training Phase', note: 'Cannot deploy yet — train all 3 tracks evenly toward Lv 100.' },
    { tier: 'Rookie Partner I', status: 'DEPLOYABLE (+1.5M–2.5M)', note: 'Unlocks Squad 1 deployment & Overlord Skill Badges!' },
    { tier: 'Team Anchor', status: 'Mid-Game Spike', note: 'Major squad synergy & survivability scaling.' },
    { tier: 'Elite Ace', status: 'Late-Game Powerhouse', note: 'Heavy Bond Badge gate — start hoarding badges early.' },
    { tier: 'Ultimate Overlord', status: 'Endgame Ceiling', note: 'Peak PvP companion stats for Seasons 3–5.' }
  ],
  proRules: [
    'Train Joint Attack, Defense Support, and Survival EVENLY to Lv 100 — pushing one track early delays Rookie Partner I.',
    'BUY BOND BADGES every single time they appear in VIP Store, Alliance Store, or Event Shops.',
    "Spend Overlord Skill Badges strictly in order: Brutal Roar → Overlord's Armor → Furious Hunt → Riot Shot.",
    'Deploy Overlord Gorilla exclusively in Squad 1 (your main PvP & World Boss march).'
  ]
};
