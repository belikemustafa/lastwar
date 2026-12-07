window.LW = window.LW || {};
window.LW.engine = window.LW.engine || {};

window.LW.engine.computeAura = function (heroes) {
  const counts = { Tank: 0, Aircraft: 0, Missile: 0 };
  heroes.forEach((h) => {
    if (h && counts[h.type] !== undefined) counts[h.type]++;
  });
  const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const [dominantType, maxCount] = sorted[0];
  const secondCount = sorted[1][1];

  let bonus = 0;
  let label = 'Mixed (0% Aura)';
  if (maxCount === 5) {
    bonus = 20;
    label = `5 ${dominantType} (+20% HP/ATK/DEF)`;
  } else if (maxCount === 4) {
    bonus = 15;
    label = `4 ${dominantType} (+15% HP/ATK/DEF)`;
  } else if (maxCount === 3 && secondCount === 2) {
    bonus = 15;
    label = `3 ${dominantType} + 2 ${sorted[1][0]} (+15% All)`;
  } else if (maxCount === 3) {
    bonus = 10;
    label = `3 ${dominantType} (+10% HP/ATK/DEF)`;
  }

  return { counts, dominantType, maxCount, bonus, label };
};

window.LW.engine.estimateSquadPower = function (config) {
  const getHero = window.LW.data.getHeroById;
  const heroes = config.slots.map((s) => getHero(s.heroId)).filter(Boolean);
  const aura = window.LW.engine.computeAura(heroes);

  const gearMult = {
    purple: 0.78,
    gold20: 0.94,
    gold40: 1.12,
    goldStar: 1.28,
    mythic: 1.48
  }[config.gearTier] || 1.0;

  const troopMult = {
    T7: 0.72,
    T8: 0.85,
    T9: 1.0,
    T10: 1.24,
    T11: 1.45
  }[config.troopTier] || 1.0;

  let heroSum = 0;
  config.slots.forEach((slot) => {
    const h = getHero(slot.heroId);
    if (!h) return;
    const rarityBase = h.rarity === 'UR' ? 1.0 : h.rarity === 'SSR' ? 0.78 : 0.52;
    const starScale = 0.45 + (slot.stars || 3) * 0.24;
    const lvScale = 0.35 + ((slot.level || 100) / 150) * 0.95;
    const ewBonus = h.ew && slot.ew > 0 ? 0.42 + slot.ew * 0.032 : 0;
    heroSum += (1.75 * rarityBase * starScale * lvScale * gearMult) + ewBonus;
  });

  const dronePower = (config.droneLevel || 60) * 0.042;
  const gorillaPower = config.hasGorilla ? 1.85 : 0;
  const hqFactor = 0.75 + Math.min(config.hqLevel || 24, 35) * 0.015;

  const totalM = (heroSum * troopMult * hqFactor * (1 + aura.bonus / 100)) + dronePower + gorillaPower;
  return {
    totalMillions: Math.max(1.2, Number(totalM.toFixed(2))),
    aura
  };
};

window.LW.engine.analyzeTeam = function (config) {
  const getHero = window.LW.data.getHeroById;
  const slots = config.slots.map((s, idx) => ({
    ...s,
    index: idx,
    position: idx < 2 ? 'Front' : 'Back',
    hero: getHero(s.heroId)
  }));
  const heroes = slots.map((s) => s.hero).filter(Boolean);
  const { totalMillions, aura } = window.LW.engine.estimateSquadPower(config);

  const recs = [];
  const strengths = [];
  let score = 55;

  // 1. Check Duplicate Heroes
  const idSet = new Set();
  let hasDupe = false;
  slots.forEach((s) => {
    if (s.hero) {
      if (idSet.has(s.hero.id)) hasDupe = true;
      idSet.add(s.hero.id);
    }
  });
  if (hasDupe) {
    score -= 20;
    recs.push({
      priority: 'CRITICAL',
      category: 'Squad Validity',
      title: 'Remove Duplicate Hero',
      detail: 'You selected the same hero twice. Replace the duplicate with a matching-type hero to maximize your squad synergy.'
    });
  }

  // 2. Check Formation Aura
  if (aura.bonus === 20) {
    score += 14;
    strengths.push(`Full Mono-${aura.dominantType} synergy (+20% HP, Attack & Defense).`);
  } else if (aura.bonus === 15) {
    const isLuciusHybrid = aura.dominantType === 'Tank' && heroes.some((h) => h.id === 'lucius');
    if (isLuciusHybrid) {
      score += 12;
      strengths.push('Smart 4-Tank + Lucius hybrid! Lucius\'s energy shield compensates for the 5% aura drop in Tank mirrors.');
    } else {
      score += 5;
      recs.push({
        priority: 'HIGH',
        category: 'Synergy',
        title: `Complete 5-${aura.dominantType} Mono Formation (+5% Free Stats)`,
        detail: `You currently get +15% aura. Swapping your off-type hero to a ${aura.dominantType} hero gives +20% HP, Attack & Defense across all 5 heroes.`
      });
    }
  } else {
    score -= 14;
    recs.push({
      priority: 'CRITICAL',
      category: 'Synergy',
      title: `Fix Mixed Squad Immediately (Losing ${20 - aura.bonus}% All Stats!)`,
      detail: `Running mixed types costs you up to 20% total HP, Attack, and Defense. Pick ONE primary type (recommended: ${aura.dominantType}) and run 5 heroes of that type.`
    });
  }

  // 3. Check Positioning (2 Defenders Front / 3 Attackers or Supports Back)
  const frontWrong = slots.filter((s) => s.position === 'Front' && s.hero && s.hero.role !== 'Defense');
  const backDefenders = slots.filter((s) => s.position === 'Back' && s.hero && s.hero.role === 'Defense');

  if (config.goal !== 'boss') {
    if (frontWrong.length > 0) {
      score -= 8 * frontWrong.length;
      const names = frontWrong.map((s) => s.hero.name).join(', ');
      const isAdamSwiftTech = heroes.some((h) => h.id === 'adam') && frontWrong.every((s) => s.hero.id === 'swift' || s.hero.id === 'tesla');
      if (isAdamSwiftTech) {
        score += 6;
        strengths.push('Advanced Missile Counter-Frontline detected (Adam + front-row DPS)! Great vs Aircraft once Adam EW is high.');
      } else {
        recs.push({
          priority: 'CRITICAL',
          category: 'Positioning',
          title: `Move ${names} to the Back Row`,
          detail: `${names} ${frontWrong.length > 1 ? 'are squishy backline heroes' : 'is a squishy backline hero'} taking frontline focus fire. Put 2 Defense heroes in the Front Row so your carries survive to cast Tactics!`
        });
      }
    } else {
      score += 8;
      strengths.push('Proper 2-Defender Front Row protecting 3 Back-Row carries/supports.');
    }

    if (backDefenders.length > 0) {
      score -= 6;
      const names = backDefenders.map((s) => s.hero.name).join(', ');
      recs.push({
        priority: 'HIGH',
        category: 'Positioning',
        title: `Move Defender (${names}) to Front Row or Swap for DPS`,
        detail: `Keeping ${names} in the Back Row wastes a precious damage slot. Put defenders in Front and pack 2 Attackers + 1 Support (or 3 Attackers) in Back.`
      });
    }
  } else {
    const frontDefCount = slots.filter((s) => s.hero && s.hero.role === 'Defense').length;
    if (frontDefCount > 0) {
      recs.push({
        priority: 'HIGH',
        category: 'World Boss Optimization',
        title: 'Drop Defenders for World Bosses!',
        detail: 'Wanted Code World Bosses don\'t wipe your front row quickly. Replace Defense heroes with extra Attackers + Mason/Marshall to jump 20–40% in boss damage!'
      });
    } else {
      strengths.push('All-offense World Boss lineup — maximizes damage milestone chests!');
    }
  }

  // 4. Rarity & Hero Swaps
  const srHeroes = slots.filter((s) => s.hero && s.hero.rarity === 'SR');
  if (srHeroes.length > 0) {
    score -= 10 * srHeroes.length;
    recs.push({
      priority: 'CRITICAL',
      category: 'Hero Upgrades',
      title: `Replace SR Hero${srHeroes.length > 1 ? 'es' : ''}: ${srHeroes.map((s) => s.hero.name).join(', ')}`,
      detail: 'SR heroes have terrible stat caps and should never receive skill medals. Swap immediately for SSR (Mason, Violet, Scarlett) or UR heroes.'
    });
  }

  const weakSsr = slots.filter((s) => s.hero && ['monica', 'richard', 'farhad', 'cage', 'elsa', 'braz'].includes(s.hero.id));
  if (weakSsr.length > 0 && config.goal === 'pvp') {
    score -= 6;
    const swapHint = aura.dominantType === 'Tank'
      ? 'Murphy, Williams, Kimberly, Stetmann, Marshall (or Mason/Violet/Scarlett F2P)'
      : aura.dominantType === 'Aircraft'
        ? 'Lucius, Carlie, DVA, Schuyler, Morrison'
        : 'Adam, McGregor, Tesla, Fiona, Swift';
    recs.push({
      priority: 'HIGH',
      category: 'Meta Roster',
      title: `Phase Out Early SSR Placeholder (${weakSsr.map((s) => s.hero.name).join(', ')})`,
      detail: `Great early on (keep Monica in your Zombie Rally squad!), but for PvP work toward your core UR roster: ${swapHint}.`
    });
  }

  // Check if missing the #1 carry of dominant type
  const coreCarry = aura.dominantType === 'Tank' ? 'kimberly' : aura.dominantType === 'Aircraft' ? 'dva' : 'tesla';
  const carryObj = getHero(coreCarry);
  const carrySlot = slots.find((s) => s.hero && s.hero.id === coreCarry);
  if (!carrySlot) {
    score -= 8;
    recs.push({
      priority: 'HIGH',
      category: 'Core Carry',
      title: `Recruit & Build ${carryObj.name} (${aura.dominantType} #1 Carry)`,
      detail: `${carryObj.name} is the main damage engine for ${aura.dominantType} squads. Prioritize unlocking and funneling universal UR shards into ${carryObj.name}.`
    });
  } else {
    if (carrySlot.stars < 5) {
      recs.push({
        priority: 'HIGH',
        category: 'Star Priority',
        title: `Push ${carryObj.name} from ${carrySlot.stars}★ → 5★ FIRST`,
        detail: `Taking ${carryObj.name} to 5★ unlocks Lv 30 skills, huge base stats, and Exclusive Weapon eligibility. Spend all universal UR shards here on Thursday VS!`
      });
    } else {
      score += 8;
      strengths.push(`5★ ${carryObj.name} anchors your backline DPS!`);
    }
    if (carrySlot.stars === 5 && (!carrySlot.ew || carrySlot.ew === 0)) {
      recs.push({
        priority: 'HIGH',
        category: 'Exclusive Weapon',
        title: `Unlock ${carryObj.name}'s Exclusive Weapon (Lv 1 → Lv 20)`,
        detail: `Lv 1 immediately upgrades Tactics; Lv 20 grants a permanent +7.5% HP/ATK/DEF buff to ALL ${aura.dominantType} heroes!`
      });
    } else if (carrySlot.ew > 0 && carrySlot.ew < 20) {
      recs.push({
        priority: 'MEDIUM',
        category: 'Exclusive Weapon',
        title: `Push ${carryObj.name} Exclusive Weapon from Lv ${carrySlot.ew} → Lv 20`,
        detail: `Hitting the Lv 20 EW milestone unlocks the team-wide +7.5% All-Stat buff for every ${aura.dominantType} hero.`
      });
    }
  }

  // 5. Star Balance Check (Under 4 stars on UR heroes)
  const lowStarUris = slots.filter((s) => s.hero && s.hero.rarity === 'UR' && s.stars < 4);
  if (lowStarUris.length > 0) {
    recs.push({
      priority: 'HIGH',
      category: 'Star Breakpoint',
      title: `Get ${lowStarUris.map((s) => s.hero.name).join(', ')} to 4★ Minimum`,
      detail: '4★ is the single biggest mid-game jump (~+40% stats + Lv 20 skill cap). Push each UR hero to 4★ before pushing secondary supports to 5★.'
    });
  }

  // 6. Gear Check
  if (config.gearTier === 'purple') {
    score -= 10;
    recs.push({
      priority: 'CRITICAL',
      category: 'Hero Gear',
      title: 'Stop Leveling Purple Gear — Craft Gold (UR) Gear!',
      detail: 'Dismantle unused purple gear for Ceramic and craft Gold Railguns & Data Chips for your carries, then Gold Radars & Armors for your front row.'
    });
  } else if (config.gearTier === 'gold20') {
    recs.push({
      priority: 'HIGH',
      category: 'Hero Gear',
      title: 'Push Carry Railguns & Frontline Radars to Gold Lv 40',
      detail: 'Bring your main carry\'s Railgun + Chip to Lv 40 first, then front-row Radar + Armor to Lv 40. Buy Blueprints in Honor Store!'
    });
  } else if (config.gearTier === 'gold40') {
    recs.push({
      priority: 'MEDIUM',
      category: 'Mythic Gear',
      title: 'Promote Carry Railgun & Frontline Radar to 2★–4★ → Mythic (Red)',
      detail: 'Spend 100% of Honor Points on Blueprints and aim for Mythic Railgun (DPS) or Mythic Radar (Frontline Energy Reduction).'
    });
  } else {
    score += 7;
    strengths.push('High-tier Starred/Mythic Gold Gear giving huge combat multipliers.');
  }

  // 7. Drone Check
  if (config.droneLevel < 75) {
    recs.push({
      priority: 'HIGH',
      category: 'Tactical Drone',
      title: `Level Drone from Lv ${config.droneLevel} → Lv 100+ & Match Skill Chips`,
      detail: 'Buy out Drone Parts in Campaign & Alliance stores weekly. Ensure all 4 Skill Chips match your squad type (' + aura.dominantType + ') and push them to ★2 / ★5.'
    });
  } else if (config.droneLevel < 120) {
    recs.push({
      priority: 'MEDIUM',
      category: 'Tactical Drone',
      title: `Push Drone to Lv 125 Breakpoint & Lv 8+ Components`,
      detail: 'Open Drone Component chests ONLY on Wednesday VS. Prioritize right-side Attack/Missile components and ★5 Gold Skill Chips.'
    });
  } else {
    score += 6;
    strengths.push(`Strong Lv ${config.droneLevel} Tactical Drone boosting every squad.`);
  }

  // 8. HQ & Troop Tier Check
  if (config.hqLevel < 27) {
    recs.push({
      priority: 'HIGH',
      category: 'HQ & Troops',
      title: `Rush HQ ${config.hqLevel} → HQ 27 (T9) & HQ 30 (T10 Path)`,
      detail: 'Stop upgrading non-essential mines! Every HQ level scales your level-tied Resource Chests and unlocks higher Hero Level caps.'
    });
  } else if (config.hqLevel >= 27 && (config.troopTier === 'T7' || config.troopTier === 'T8' || config.troopTier === 'T9')) {
    recs.push({
      priority: 'HIGH',
      category: 'T10 Troops',
      title: 'Focus Special Forces Tech → Unlock T10 Troops',
      detail: 'T10 Troops + Morale tech is the single largest PvP spike in Last War (+25–35% real combat power). Save Gold and spend Valor Badges on Wednesday VS!'
    });
  } else if (config.troopTier === 'T10' || config.troopTier === 'T11') {
    score += 8;
    strengths.push(`${config.troopTier} Troops unlocked — elite combat foundation!`);
  }

  // 9. Gorilla Check
  if (!config.hasGorilla && config.hqLevel >= 28) {
    recs.push({
      priority: 'MEDIUM',
      category: 'Overlord Gorilla',
      title: 'Unlock & Deploy Overlord Gorilla (Season 2+)',
      detail: 'Farm Training Certificates and Bond Badges from Gorilla Armed Trucks & VS to reach Rookie Partner and add 1.5M–3M+ combat power to Squad 1.'
    });
  }

  // Sort recommendations by priority
  const order = { CRITICAL: 0, HIGH: 1, MEDIUM: 2 };
  recs.sort((a, b) => order[a.priority] - order[b.priority]);

  // Final clamped score & grade
  score = Math.max(15, Math.min(100, Math.round(score)));
  let grade = 'C';
  if (score >= 92) grade = 'S+';
  else if (score >= 82) grade = 'S';
  else if (score >= 70) grade = 'A';
  else if (score >= 55) grade = 'B';

  const counterInfo = window.LW.data.COUNTER_RULES[aura.dominantType];

  return {
    score,
    grade,
    totalMillions,
    aura,
    counterInfo,
    strengths,
    recommendations: recs
  };
};
