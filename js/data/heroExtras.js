window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

// Enriches ALL 31 heroes with their REAL in-game cropped portraits, gear/skill art, upgrade priority & Season 1-7 buffs
(function () {
  window.LW.data.GEAR_ART = {
    railgun: { name: 'M5-A Railgun', short: 'Railgun', img: 'assets/img/gear-railgun.svg', stat: 'ATK + Crit' },
    chip: { name: 'M5-A Data Chip', short: 'Chip', img: 'assets/img/gear-chip.svg', stat: 'ATK + Skill' },
    radar: { name: 'M5-A Radar', short: 'Radar', img: 'assets/img/gear-radar.svg', stat: 'HP + Energy Res' },
    armor: { name: 'M5-A Armor', short: 'Armor', img: 'assets/img/gear-armor.svg', stat: 'DEF + Phys Res' }
  };

  window.LW.data.getSkillArt = function (slot, role) {
    if (slot === 'Passive') return 'assets/img/skill-passive.jpg';
    if (slot === 'Expertise') return 'assets/img/skill-buff.jpg';
    if (slot === 'Tactics' && role === 'Defense') return 'assets/img/skill-defense.svg';
    if (slot === 'Tactics' && role === 'Support') return 'assets/img/skill-buff.jpg';
    return 'assets/img/skill-attack.jpg';
  };

  window.LW.data.renderHeroPortrait = function (h, cls = 'hero-photo') {
    return `<img src="${h.portrait}" alt="${h.name}" class="${cls}" loading="lazy" />`;
  };

  function getGearKeys(role) {
    if (role === 'Attack') return ['railgun', 'chip', 'radar', 'armor'];
    return ['radar', 'armor', 'chip', 'railgun'];
  }

  function getUpgradeMeta(h) {
    if (h.id === 'kimberly') return { rank: '#1 TANK CARRY', starTarget: '5★ + EW 20 → S6 Awaken', badgeCls: 'badge-ur' };
    if (h.id === 'dva') return { rank: '#1 AIR CARRY', starTarget: '5★ + EW 20 → S6 Awaken', badgeCls: 'badge-ur' };
    if (h.id === 'lucius') return { rank: '#1 AIR / HYBRID TANK', starTarget: '5★ + EW 20', badgeCls: 'badge-ur' };
    if (h.id === 'murphy') return { rank: '#1 TANK DEFENDER', starTarget: '5★ + EW 20 → S7 Awaken', badgeCls: 'badge-ur' };
    if (h.id === 'carlie') return { rank: 'CORE AIR DEFENDER', starTarget: '5★ + EW 20 → S7 Awaken', badgeCls: 'badge-ur' };
    if (h.id === 'mcgregor') return { rank: 'CORE MISSILE TANK', starTarget: '5★ + EW 20 → S7 Awaken', badgeCls: 'badge-ur' };
    if (h.id === 'tesla') return { rank: '#1 MISSILE CARRY', starTarget: '5★ + EW 20 → S6 Awaken', badgeCls: 'badge-ur' };
    if (h.id === 'adam') return { rank: '#1 MISSILE COUNTER', starTarget: '5★ + EW 20', badgeCls: 'badge-ur' };
    if (h.id === 'schuyler') return { rank: 'S+ BACKLINE STUN', starTarget: '5★ + EW 20', badgeCls: 'badge-ur' };
    if (h.id === 'stetmann') return { rank: '#2 TANK DPS', starTarget: '5★ + EW 10/20', badgeCls: 'badge-ur' };
    if (h.id === 'marshall') return { rank: 'CORE SUPPORT BUFF', starTarget: '4★ → 5★ + EW 10', badgeCls: 'badge-ur' };
    if (h.rarity === 'UR') return { rank: 'CORE UR META', starTarget: '4★ Min → 5★', badgeCls: 'badge-ur' };
    if (['mason', 'violet', 'scarlett', 'sarah', 'venom'].includes(h.id)) {
      return { rank: 'F2P → UR PROMO', starTarget: '5★ SSR → UR', badgeCls: 'badge-ssr' };
    }
    if (h.id === 'monica') return { rank: 'PVE LOOT ONLY', starTarget: 'Passive Only', badgeCls: 'badge-muted' };
    if (h.rarity === 'SSR') return { rank: 'EARLY FILLER', starTarget: 'Save for UR', badgeCls: 'badge-muted' };
    return { rank: 'SKIP / DO NOT INVEST', starTarget: 'Keep Lv 1', badgeCls: 'badge-danger' };
  }

  function getSeasonBuffs(h) {
    if (h.id === 'mason') {
      return [
        { s: 'S1', buff: 'UR PROMOTION UNLOCKED — Huge PvE/Boss ATK scaling + Wall of Honor shard refund.' },
        { s: 'S2–S3', buff: 'Remains #1 World Boss backline Tank buffer alongside Kimberly & Marshall.' },
        { s: 'S4–S5', buff: 'Pairs with PvE Purgatory Tactics Cards for massive boss milestone chests.' },
        { s: 'S6–S7', buff: 'Permanent World Boss & Farm Combat Plan staple.' }
      ];
    }
    if (h.id === 'violet') {
      return [
        { s: 'S1', buff: 'Strong F2P Tank frontline partner next to Murphy.' },
        { s: 'S2', buff: 'UR PROMOTION UNLOCKED — Major HP/DEF stat jump & stronger barrier.' },
        { s: 'S3–S5', buff: 'Reliable Tank Squad 2 frontline anchor.' },
        { s: 'S6–S7', buff: 'Secondary Tank march / Sanctuary defense option.' }
      ];
    }
    if (h.id === 'scarlett') {
      return [
        { s: 'S1–S2', buff: 'Best early SSR PvP shield tank; prep 5★ + Legendary Badge for S3.' },
        { s: 'S3', buff: 'UR PROMOTION UNLOCKED — Elite frontline shield scaling rivals UR tanks!' },
        { s: 'S4–S5', buff: 'Pairs with Bloody Recovery / Garrison Tactics Cards.' },
        { s: 'S6–S7', buff: 'Strong Tank defender for Temple & Sanctuary holds.' }
      ];
    }
    if (h.id === 'sarah') {
      return [
        { s: 'S1–S3', buff: 'Early Air support; prep 5★ Sarah + Legendary Badge for S4.' },
        { s: 'S4', buff: 'UR PROMOTION UNLOCKED — Huge Aircraft support & Boss/PvE buff jump!' },
        { s: 'S5–S7', buff: 'Core Aircraft World Boss & secondary Air march booster.' }
      ];
    }
    if (h.id === 'venom') {
      return [
        { s: 'S1–S4', buff: 'Early Missile DoT filler; prep 5★ Venom + Legendary Badge for S5.' },
        { s: 'S5', buff: 'UR PROMOTION UNLOCKED (Wild West) — Massive Missile DoT & stat boost.' },
        { s: 'S6–S7', buff: 'Strong Missile counter filler alongside Tesla & Adam.' }
      ];
    }

    const s6Awaken = ['kimberly', 'dva', 'tesla'].includes(h.id)
      ? 'HERO AWAKENING UNLOCKED (S6 Shadow Rainforest) — Massive awakened skill transformation & DPS ceiling!'
      : '4v4 Deepwood vs Wetland faction warfare; Fungus Institute Virus Resistance + Altar buffs apply.';
    const s7Awaken = ['murphy', 'carlie', 'mcgregor'].includes(h.id)
      ? 'HERO AWAKENING UNLOCKED (S7 Golden Realm) — Awakened frontline durability dominates 30-Temple & Arena meta!'
      : 'Combat Plans (Attack/Support/Farm) + 3-Temple Alliance Skill buffs scale late-game power.';

    if (h.type === 'Tank' && h.rarity === 'UR') {
      return [
        { s: 'S1', buff: 'S+ Peak Meta: Mono-Tank dominates Crimson Plague PvP & Doom Walkers; EW Lv 1–20 starts.' },
        { s: 'S2', buff: 'Overlord Gorilla deployment adds +1.5M–3M power to Tank Squad 1.' },
        { s: 'S3', buff: 'EW Lv 20 (+7.5% ALL Tanks per hero) stacks up to +37.5% total squad stats!' },
        { s: 'S4–S5', buff: 'Tank Tactics Cards + T11 Off-Season revitalizes Tank vs rising Missile meta.' },
        { s: 'S6', buff: s6Awaken },
        { s: 'S7', buff: s7Awaken }
      ];
    }
    if (h.type === 'Aircraft' && h.rarity === 'UR') {
      return [
        { s: 'S1', buff: 'Prep phase: Gather shards for Lucius & DVA to counter Tank-heavy servers.' },
        { s: 'S2–S3', buff: 'S+ META KING: Aircraft crushes Tank servers (+20% counter + Energy shields) + EW Lv 20.' },
        { s: 'S4–S5', buff: 'Pairs with UR Sarah, Quick March Tactics Cards & T11 Air troops.' },
        { s: 'S6', buff: s6Awaken },
        { s: 'S7', buff: s7Awaken }
      ];
    }
    if (h.type === 'Missile' && h.rarity === 'UR') {
      return [
        { s: 'S1–S2', buff: 'Hold shards early; start building Squad 2/3 anti-Air counter as servers pivot Air.' },
        { s: 'S3–S5', buff: 'S+ ANTI-AIR APEX: Tesla/Adam/Swift EW Lv 20 + UR Venom shred Aircraft servers.' },
        { s: 'S6', buff: s6Awaken },
        { s: 'S7', buff: s7Awaken }
      ];
    }
    return [
      { s: 'S1', buff: 'Early transition placeholder — replace with UR / UR-promo heroes.' },
      { s: 'S2–S7', buff: 'Gathering / utility march only — save resources for UR Squads.' }
    ];
  }

  window.LW.data.HEROES.forEach((h) => {
    h.portrait = `assets/img/hero-${h.id}.jpg`;
    h.gearKeys = getGearKeys(h.role);
    h.upgradeMeta = getUpgradeMeta(h);
    h.seasonBuffs = getSeasonBuffs(h);
  });
})();
