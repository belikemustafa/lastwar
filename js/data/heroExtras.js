window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

// Enriches all 31 heroes with portrait photos, Mythic gear & skill art, upgrade priority, and Season 1-5 hero buffs
(function () {
  const PORTRAIT_MAP = {
    kimberly: 'assets/img/hero-kimberly.jpg',
    dva: 'assets/img/hero-dva.jpg',
    schuyler: 'assets/img/hero-schuyler.jpg',
    morrison: 'assets/img/hero-morrison.jpg',
    tesla: 'assets/img/hero-tesla.jpg',
    fiona: 'assets/img/hero-fiona.jpg',
    adam: 'assets/img/hero-adam.jpg',
    mcgregor: 'assets/img/hero-mcgregor.jpg',
    mason: 'assets/img/hero-mason.jpg'
  };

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

  // Generates a crisp tactical game portrait card for heroes without a separate raster file
  window.LW.data.renderHeroPortrait = function (h, cls = 'hero-photo') {
    if (h.portrait) {
      return `<img src="${h.portrait}" alt="${h.name}" class="${cls}" loading="lazy" />`;
    }
    const palette = h.type === 'Tank'
      ? { bg1: '#113322', bg2: '#09131c', acc: '#2ecc71', rim: h.rarity === 'UR' ? '#f0b429' : h.rarity === 'SSR' ? '#b06bf9' : '#4d94ff' }
      : h.type === 'Aircraft'
        ? { bg1: '#0c304a', bg2: '#09131c', acc: '#38bdf8', rim: h.rarity === 'UR' ? '#f0b429' : h.rarity === 'SSR' ? '#b06bf9' : '#4d94ff' }
        : { bg1: '#3b0c1b', bg2: '#09131c', acc: '#f43f5e', rim: h.rarity === 'UR' ? '#f0b429' : h.rarity === 'SSR' ? '#b06bf9' : '#4d94ff' };
    const initials = h.name.slice(0, 2).toUpperCase();
    const roleTag = h.role === 'Defense' ? 'SHIELD' : h.role === 'Support' ? 'BUFF' : 'STRIKE';
    return `
      <div class="${cls} hero-svg-portrait" style="background:radial-gradient(circle at 50% 28%, ${palette.bg1}, ${palette.bg2});border-color:${palette.rim};">
        <svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg" aria-label="${h.name}">
          <circle cx="60" cy="40" r="20" fill="${palette.acc}" fill-opacity="0.22" stroke="${palette.rim}" stroke-width="2.2"/>
          <path d="M44 37 H76 L72 45 H48 Z" fill="${palette.rim}" fill-opacity="0.85"/>
          <path d="M22 108 C24 76, 40 66, 60 66 C80 66, 96 76, 98 108 Z" fill="${palette.acc}" fill-opacity="0.2" stroke="${palette.acc}" stroke-width="2"/>
          <polygon points="60,72 72,82 60,96 48,82" fill="${palette.rim}" fill-opacity="0.28" stroke="${palette.rim}" stroke-width="1.6"/>
          <text x="60" y="86" fill="#ffffff" font-family="monospace,sans-serif" font-size="11" font-weight="900" text-anchor="middle">${initials}</text>
          <text x="60" y="114" fill="${palette.acc}" font-family="monospace,sans-serif" font-size="8.5" font-weight="800" text-anchor="middle">${roleTag}</text>
        </svg>
      </div>
    `;
  };

  function getGearKeys(role) {
    if (role === 'Attack') return ['railgun', 'chip', 'radar', 'armor'];
    return ['radar', 'armor', 'chip', 'railgun'];
  }

  function getUpgradeMeta(h) {
    if (h.id === 'kimberly') return { rank: '#1 TANK CARRY', starTarget: '5★ + EW 20', badgeCls: 'badge-ur' };
    if (h.id === 'dva') return { rank: '#1 AIR CARRY', starTarget: '5★ + EW 20', badgeCls: 'badge-ur' };
    if (h.id === 'lucius') return { rank: '#1 AIR / HYBRID TANK', starTarget: '5★ + EW 20', badgeCls: 'badge-ur' };
    if (h.id === 'murphy') return { rank: '#1 TANK DEFENDER', starTarget: '5★ + EW 20', badgeCls: 'badge-ur' };
    if (h.id === 'tesla') return { rank: '#1 MISSILE CARRY', starTarget: '5★ + EW 20', badgeCls: 'badge-ur' };
    if (h.id === 'adam') return { rank: '#1 MISSILE TANK', starTarget: '5★ + EW 20', badgeCls: 'badge-ur' };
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
        { s: 'S2', buff: 'Stays #1 World Boss Tank backline buffer alongside Kimberly & Marshall.' },
        { s: 'S3', buff: 'Top Spice / Wanted Boss damage booster (use Stetmann for PvP).' },
        { s: 'S4', buff: 'Pairs with PvE Purgatory Tactics Cards for massive boss milestone chests.' },
        { s: 'S5', buff: 'Permanent World Boss & Squad 2 Tank staple.' }
      ];
    }
    if (h.id === 'violet') {
      return [
        { s: 'S1', buff: 'Best F2P Tank frontline next to Murphy; strong anti-zombie DoT.' },
        { s: 'S2', buff: 'UR PROMOTION UNLOCKED — Major HP/DEF stat jump & stronger barrier.' },
        { s: 'S3', buff: 'Solid Squad 2 Tank defender once Williams / UR Scarlett anchor Squad 1.' },
        { s: 'S4', buff: 'Scales with Tank Garrison Tactics Cards & Virus Resistance buffs.' },
        { s: 'S5', buff: 'Reliable secondary Tank frontline.' }
      ];
    }
    if (h.id === 'scarlett') {
      return [
        { s: 'S1', buff: 'Strongest early SSR PvP shield tank before 4★ Williams.' },
        { s: 'S2', buff: 'Prep 5★ Scarlett + Legendary Hero Badge for Season 3.' },
        { s: 'S3', buff: 'UR PROMOTION UNLOCKED — Top-tier frontline shield scaling in PvP!' },
        { s: 'S4', buff: 'Great synergy with Bloody Recovery / Garrison Tactics Cards.' },
        { s: 'S5', buff: 'Endgame-viable Tank frontline defender.' }
      ];
    }
    if (h.id === 'sarah') {
      return [
        { s: 'S1', buff: 'Early Aircraft support placeholder.' },
        { s: 'S2', buff: 'Helpful Aircraft World Boss damage booster.' },
        { s: 'S3', buff: 'Prep 5★ Sarah + Legendary Hero Badge for Season 4.' },
        { s: 'S4', buff: 'UR PROMOTION UNLOCKED — Big Aircraft support & Boss/PvE buff spike.' },
        { s: 'S5', buff: 'Core Aircraft PvE Boss & secondary Air march booster.' }
      ];
    }
    if (h.id === 'venom') {
      return [
        { s: 'S1', buff: 'Early Missile DoT filler for Squad 3.' },
        { s: 'S2', buff: 'Bench while building Tank/Air.' },
        { s: 'S3', buff: 'Secondary Missile attacker.' },
        { s: 'S4', buff: 'Prep 5★ Venom + Legendary Hero Badge for Season 5.' },
        { s: 'S5', buff: 'UR PROMOTION UNLOCKED (Wild West) — Massive Missile DoT & stat boost.' }
      ];
    }
    if (h.type === 'Tank' && h.rarity === 'UR') {
      return [
        { s: 'S1', buff: 'S+ Peak Meta: Mono-Tank dominates Crimson Plague PvP & Doom Walkers; EW Lv 1–20 starts.' },
        { s: 'S2', buff: 'Overlord Gorilla deployment adds +1.5M–3M power to Tank Squad 1.' },
        { s: 'S3', buff: 'EW Lv 20 (+7.5% ALL Tanks per hero) stacks up to +37.5% squad stats!' },
        { s: 'S4', buff: 'Tank ATK% / Garrison Tactics Cards + T11 Off-Season revitalizes Tank PvP.' },
        { s: 'S5', buff: 'Hard-counters Season 5 Missile meta (+20% counter advantage).' }
      ];
    }
    if (h.type === 'Aircraft' && h.rarity === 'UR') {
      return [
        { s: 'S1', buff: 'Prep phase: Gather shards for Lucius & DVA to counter Tank servers.' },
        { s: 'S2', buff: 'S+ META TAKEOVER: Aircraft shreds Tank servers (+20% counter + Energy shields).' },
        { s: 'S3', buff: 'PvP King: Lucius & DVA EW Lv 20 (+7.5% All Air) dominate Spice Wars & Desert Storm.' },
        { s: 'S4', buff: 'Pairs with UR Sarah, Quick March Tactics Cards & T11 Air troops.' },
        { s: 'S5', buff: 'Elite vs Tanks; scout carefully to dodge whale Missile marches.' }
      ];
    }
    if (h.type === 'Missile' && h.rarity === 'UR') {
      return [
        { s: 'S1', buff: 'Low early priority — loses to Tank meta; hold shards quietly.' },
        { s: 'S2', buff: 'Build as Squad 2/3 anti-Air counter as whales pivot to Aircraft.' },
        { s: 'S3', buff: 'HUGE SPIKE: Tesla/Adam/Swift EW Lv 20 deletes Air servers in Spice Wars!' },
        { s: 'S4', buff: 'Missile Tactics Cards + T11 unlock pushes Missile into top whale tier.' },
        { s: 'S5', buff: 'S+ Endgame Apex: Wild West meta + UR Venom synergy rules Air-heavy warzones.' }
      ];
    }
    return [
      { s: 'S1', buff: 'Early placeholder — replace with UR / UR-promo heroes.' },
      { s: 'S2', buff: 'Gathering / Squad 3 utility only.' },
      { s: 'S3', buff: 'Gathering march only.' },
      { s: 'S4', buff: 'Keep low investment.' },
      { s: 'S5', buff: 'Gathering march only.' }
    ];
  }

  window.LW.data.HEROES.forEach((h) => {
    h.portrait = PORTRAIT_MAP[h.id] || null;
    h.gearKeys = getGearKeys(h.role);
    h.upgradeMeta = getUpgradeMeta(h);
    h.seasonBuffs = getSeasonBuffs(h);
  });
})();
