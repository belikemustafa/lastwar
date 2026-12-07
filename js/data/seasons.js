window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.SEASONS = [
  {
    id: 'pre',
    num: 'S0',
    name: 'Pre-Season (Days 1–120)',
    theme: 'Foundation & Server War',
    accent: '#f59e0b',
    urPromo: 'None yet — Prep Mason to 5★!',
    coreMechanic: 'HQ Rush, Squad 1 Mono-Tank Build, Capitol War & Alliance Duel Mastery',
    resistanceStat: 'None (Standard Combat)',
    loop: [
      { label: 'HQ & Tech', sub: 'Rush HQ 27 → 30' },
      { label: 'VS Duel Tech', sub: 'Max to 100% first' },
      { label: 'Mono-Tank UR', sub: 'Kim + Murphy 5★' },
      { label: 'T10 Troops', sub: 'Special Forces Tree' }
    ],
    buildings: ['Headquarters (Rush Lv 30)', 'Tech Center (2nd Center huge value)', 'Tank Center', 'Drill Grounds & Barracks'],
    priorities: [
      'Push HQ to 27 (T9 troops) and 30 (T10 unlock path) as fast as possible — skip non-essential farm/mine upgrades.',
      'Max Alliance Duel (VS) tech to 100% so you hit 7.2M daily VS chests effortlessly.',
      'Build 5-Tank Squad 1 (Murphy, Williams/Violet, Kimberly, Stetmann/Mason, Marshall).',
      'Get Mason to 5★ before Season 1 begins so you can immediately promote him to UR!'
    ],
    proTip: 'Start saving Gold, Valor Badges, and Hero Shards in Week 10+ so you explode out of the gate on Season 1 Day 1.'
  },
  {
    id: 's1',
    num: 'S1',
    name: 'Season 1: The Crimson Plague',
    theme: 'Viral Infection & Mutant Warfare',
    accent: '#ef4444',
    urPromo: 'Mason → UR Promotion (Tank)',
    coreMechanic: 'Virus Resistance — attacking infected zombies/tiles below required Resistance causes heavy viral damage & troop loss.',
    resistanceStat: 'Virus Resistance (from Virus Research Institute)',
    loop: [
      { label: 'Protein Farms', sub: 'Produce Immune Proteins' },
      { label: 'Mutant Crystals', sub: 'Hunt Doom Walkers & Tiles' },
      { label: 'Virus Institute', sub: 'Raises Virus Resistance' },
      { label: 'Military Bases', sub: 'Capture Strongholds & Cities' }
    ],
    buildings: ['Protein Farms (Build & upgrade first!)', 'Virus Research Institute (Main Resistance Gate)', 'Tank / Air / Missile Seasonal Centers'],
    priorities: [
      'Day 1–14: Put 100% of seasonal focus into Protein Farms → Virus Research Institute to push Virus Resistance fast.',
      'Choose ENGINEER Profession at season start for huge construction/resource savings, then switch to War Leader only for late-season PvP.',
      'Promote 5★ Mason to UR (note: his Wall of Honor shards refund as purple shards — dump them back into Mason!).',
      'Coordinate Alliance territory chains: capture Strongholds → Cities during scheduled protection windows (2d 12h shields).'
    ],
    proTip: 'Ask a stronger alliance member with higher Virus Resistance to start rallies on high-level Doom Walkers — you get full Mutant Crystal first-kill rewards!'
  },
  {
    id: 's2',
    num: 'S2',
    name: 'Season 2: Polar Storm',
    theme: 'Blizzard & Temperature Survival',
    accent: '#38bdf8',
    urPromo: 'Violet → UR Promotion (Tank)',
    coreMechanic: 'Sub-Zero Temperature — freezing blizzards drop base temperature, cutting output and freezing troops unless heated with Coal.',
    resistanceStat: 'Cold Resistance & Furnace Heat Level',
    loop: [
      { label: 'Coal & Titanium', sub: 'Gather & kill polar zombies' },
      { label: 'Titanium Factory', sub: 'Fuels polar infrastructure' },
      { label: 'High-Temp Furnace', sub: 'Heats base & Alliance zone' },
      { label: 'Rare Soil War', sub: 'Alliance excavation battles' }
    ],
    buildings: ['High-Temperature Furnace (Core survival)', 'Titanium Alloy Factories (Build all asap)', 'Alliance Furnace (Shared hive warmth)', 'Overlord Gorilla Base (Unlocks in S2!)'],
    priorities: [
      'Keep your High-Temperature Furnace running during Blizzard Waves — overdrive ONLY during extreme storms to conserve Coal!',
      'Place your base inside the Alliance Furnace radius so you get free shared heating.',
      'Begin building your Aircraft Squad 2 (DVA/Lucius/Carlie/Schuyler/Morrison) — Air begins dominating PvP here.',
      'Start training your Overlord Gorilla immediately upon unlock and prepare for Rare Soil War alliance battles.'
    ],
    proTip: 'You can send warming/heat pulses to alliance members with Engineer skills. Never let your Coal hit zero before a Blizzard hits!'
  },
  {
    id: 's3',
    num: 'S3',
    name: 'Season 3: The Golden Kingdom',
    theme: 'Desert Curse, Oases & Spice Wars',
    accent: '#eab308',
    urPromo: 'Scarlett → UR Promotion (Tank)',
    coreMechanic: 'Curse Resistance & Greenification — cursed sand zones require Curse Lab levels; factions clash over Spice & Mithril.',
    resistanceStat: 'Curse Resistance (from Curse Research Lab)',
    loop: [
      { label: 'Blessing Fountain', sub: 'Generates Sacred Water' },
      { label: 'Curse Research Lab', sub: 'Raises Curse Resistance' },
      { label: 'Guardian Field', sub: 'Unlocks Desert Protectors' },
      { label: 'Spice Wars', sub: 'Golden Tribe vs Scarlet Legion' }
    ],
    buildings: ['Blessing Fountain', 'Curse Research Lab (Never fall behind!)', 'Guardian Field (Desert Protectors)', 'Mithril & Spice Digging Strongholds'],
    priorities: [
      'Upgrade Curse Research Lab non-stop: attacking high-level desert tiles without enough Curse Resistance results in ZERO damage and instant wipe!',
      'Participate in Oasis Greenification stages for huge server-wide buffs and Sacred Water.',
      'Unlock Desert Protectors via Guardian Field — these special units swing late-season PvP battles.',
      'Promote Scarlett to UR! UR Scarlett is a monster frontline defender.'
    ],
    proTip: 'Mithril is the biggest bottleneck in Season 3. Prioritize Spice War Trade Posts and Digging Strongholds with your faction every week.'
  },
  {
    id: 's4',
    num: 'S4',
    name: 'Season 4: Evernight Isle',
    theme: 'Eternal Night, Light & Oni Virus',
    accent: '#a855f7',
    urPromo: 'Sarah → UR Promotion (Aircraft)',
    coreMechanic: 'Lighthouse & Brightness Management — Sakura Isle is locked in eternal darkness; Electricians & Quartz power the Optoelectronic Lab.',
    resistanceStat: 'Brightness / Virus Resistance (Optoelectronic Lab)',
    loop: [
      { label: 'Stone & Quartz', sub: 'Upgrade Quartz Workshops' },
      { label: 'Optoelectronic Lab', sub: 'Boosts Brightness & Resist' },
      { label: 'Lighthouse + Cards', sub: 'Electricians & Tactics Cards' },
      { label: 'Copper War', sub: 'Week 4+ Faction Warfare' }
    ],
    buildings: ['Quartz Workshops', 'Optoelectronic Lab (Core gate)', 'Lighthouse (Illumination & Morale)', 'Armament Institute (Off-Season T11!)'],
    priorities: [
      'Keep Stone flowing into Quartz Workshops → Optoelectronic Lab so your Brightness keeps pace with island darkness.',
      'Unlock and optimize Tactics Cards early — swap PvE cards for World Bosses/farming and PvP cards for Copper War!',
      'Promote Sarah to UR to supercharge Aircraft World Boss & support lineups.',
      'Prepare resources for Season 4 Off-Season where the Armament Institute unlocks T11 Troops!'
    ],
    proTip: 'Manage your Lighthouse power & Electricians carefully during Blood Moon / Night surges — fighting in darkness without illumination cripples troop morale.'
  },
  {
    id: 's5',
    num: 'S5',
    name: 'Season 5: Wild West (Golden Wasteland)',
    theme: 'Frontier Outposts & Missile Rising',
    accent: '#f97316',
    urPromo: 'Venom → UR Promotion (Missile)',
    coreMechanic: 'Frontier Resource Warfare, T11 Armament Mastery & Advanced Counter-Meta (Air vs Missile vs Awakened Tank).',
    resistanceStat: 'Seasonal Wasteland Resistance',
    loop: [
      { label: 'Frontier Outposts', sub: 'Secure frontier supply lines' },
      { label: 'Seasonal Lab', sub: 'Push resistance cap early' },
      { label: 'Venom UR Promo', sub: 'Missile squad reinforcement' },
      { label: 'Wasteland Wars', sub: 'Cross-server faction clashes' }
    ],
    buildings: ['Seasonal Frontier Resource Facilities', 'Seasonal Resistance Lab', 'Armament Institute (T11 Push)', 'HQ 31–35 Oil Age Upgrades'],
    priorities: [
      'Have 5★ Venom + Legendary Hero Badge ready for the Season 5 spotlight UR promotion.',
      'Push HQ 31–35 (Age of Oil tech) and T11 troop milestones alongside seasonal resistance.',
      'Optimize 2nd & 3rd marches (Aircraft + Missile counter-swap) for cross-server frontier wars.',
      'Use catch-up promotion mechanics if you missed promoting Mason, Violet, Scarlett, or Sarah earlier!'
    ],
    proTip: 'By Season 5, counter-picking beats raw power. Scout enemy marches and counter Air with Missile, Tank with Air, and Missile with Tank!'
  }
];
