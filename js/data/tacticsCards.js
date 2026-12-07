window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.TACTICS_CARDS = {
  unlock: 'Season 4 (Evernight Isle) — Accessed in Professional Hall',
  categories: [
    {
      name: 'Core Cards (UR / Permanent)',
      badge: 'PERMANENT',
      tier: 'S+',
      desc: 'Stay on your account permanently after the season ends. Grant strong passive stats + active Tactical Skills. Always upgrade these first!'
    },
    {
      name: 'Battle Cards (Seasonal PvP / PvE)',
      badge: 'SEASONAL',
      tier: 'S',
      desc: 'Provide huge seasonal combat sets & random sub-stats (Tank/Air/Missile ATK%, DEF%, Casualty Reduction). Convert to Professional XP when season ends.'
    },
    {
      name: 'Resource / Growth Cards',
      badge: 'LOW PRIO',
      tier: 'C',
      desc: 'Boost construction, food, or iron output. Never waste precious card upgrade XP here — dismantle extras for fragments.'
    }
  ],
  metaSets: [
    {
      name: 'PvE Purgatory / Raid Set',
      phase: 'Weeks 1–2 (Early Season)',
      priority: 'PRIORITY #1 EARLY',
      bestFor: 'Clearing high-level season mobs, bosses & resistance nodes fast',
      tip: 'Run PvE sets first so you break resistance walls early and unlock higher-tier card drops faster.'
    },
    {
      name: 'PvP Quick March / Mobility ("Boot") Set',
      phase: 'Mid–Late Season Wars',
      priority: 'S+ PVP ATTACK',
      bestFor: 'Kill Day (Enemy Buster), Desert Storm, Capitol Clash & active raiders',
      tip: 'Best overall PvP set for active fighters — speed lets you snipe, reinforce, and dodge whale rallies.'
    },
    {
      name: 'PvP Bloody Recovery / Garrison Set',
      phase: 'Mid–Late Season Wars',
      priority: 'S+ WHALES / WALL',
      bestFor: 'Rally leaders, Garrison anchors & Stronghold / Alliance Center defenders',
      tip: 'Cuts troop casualties dramatically during prolonged Stronghold & Copper War sieges.'
    },
    {
      name: 'Squad-Specific Core Cards (Tank / Air / Missile)',
      phase: 'All Season + Permanent',
      priority: 'CORE INVESTMENT',
      bestFor: 'Boosting your main Squad 1 troop type permanently',
      tip: 'Match Core Cards strictly to your main Squad 1 class (Tank, Aircraft, or Missile).'
    }
  ],
  rules: [
    'NEVER mix half-sets during war — equip a FULL matching set (Core + Battle cards) to activate the set bonus.',
    'Do not waste card XP on green/blue cards or cards with iron/food/construction sub-stats — dismantle low-tier clutter.',
    'Best Battle Card random sub-stats: Main Troop Type ATK% → Main Troop Type DEF/HP% → PvP Casualty Reduction.',
    'Swap Loadouts: Use PvE Purgatory deck on Monday–Friday farming/bosses, then switch to Full PvP set for Desert Storm, Copper War & Saturday Kill Day!'
  ]
};
