window.LW = window.LW || {};
window.LW.engine = window.LW.engine || {};

window.LW.engine.simulateBattle = function (teamAConfig, teamBConfig) {
  const getHero = window.LW.data.getHeroById;
  const COUNTER = window.LW.data.COUNTER_RULES;

  function buildUnits(cfg, side) {
    const heroes = cfg.slots.map((s) => getHero(s.heroId)).filter(Boolean);
    const aura = window.LW.engine.computeAura(heroes);
    const est = window.LW.engine.estimateSquadPower(cfg);

    const gearMult = {
      purple: 0.80,
      gold20: 0.95,
      gold40: 1.12,
      goldStar: 1.28,
      mythic: 1.46
    }[cfg.gearTier] || 1.0;

    const troopMult = {
      T7: 0.78,
      T8: 0.89,
      T9: 1.0,
      T10: 1.22,
      T11: 1.40
    }[cfg.troopTier] || 1.0;

    const techMult = 1 + ((cfg.techBonus || 0) / 100);
    const auraMult = 1 + (aura.bonus / 100);
    const gorillaMult = cfg.hasGorilla ? 1.08 : 1.0;

    // EW Lv20 type-wide +7.5% buffs stack per hero of that type with EW >= 20
    const ew20ByType = { Tank: 0, Aircraft: 0, Missile: 0 };
    cfg.slots.forEach((s) => {
      const h = getHero(s.heroId);
      if (h && h.ew && (s.ew || 0) >= 20) {
        ew20ByType[h.type] += 0.075;
      }
    });

    const units = cfg.slots.map((s, idx) => {
      const h = getHero(s.heroId);
      if (!h) return null;
      const rarityFactor = h.rarity === 'UR' ? 1.08 : h.rarity === 'SSR' ? 0.86 : 0.62;
      const starFactor = 0.52 + (s.stars || 3) * 0.22;
      const lvFactor = 0.45 + ((s.level || 100) / 150) * 0.85;
      const ewSelf = (h.ew && s.ew > 0) ? 1 + (0.06 + s.ew * 0.008) : 1.0;
      const ewTeam = 1 + (ew20ByType[h.type] || 0);
      const totalScale = rarityFactor * starFactor * lvFactor * gearMult * troopMult * techMult * auraMult * gorillaMult * ewSelf * ewTeam;

      const maxHp = Math.round(h.baseStats.hp * 260 * totalScale);
      const atk = Math.round(h.baseStats.atk * 34 * totalScale);
      const def = Math.round(h.baseStats.def * 22 * totalScale);

      return {
        uid: `${side}-${idx}-${h.id}`,
        side,
        slotIdx: idx,
        row: idx < 2 ? 'Front' : 'Back',
        hero: h,
        stars: s.stars || 3,
        level: s.level || 100,
        ew: s.ew || 0,
        maxHp,
        hp: maxHp,
        shield: 0,
        atk,
        def,
        spd: h.baseStats.spd + (s.stars || 3) * 2,
        stunned: false,
        counterTurns: 0,
        atkBuff: 0,
        defShred: 0,
        energyResist: (h.id === 'lucius' || h.id === 'carlie') ? 0.22 : 0,
        dmgDealt: 0,
        dmgTaken: 0,
        kills: 0
      };
    }).filter(Boolean);

    return {
      name: cfg.name || (side === 'A' ? 'Team A' : 'Team B'),
      side,
      aura,
      estPowerM: est.totalMillions,
      droneLevel: cfg.droneLevel || 60,
      hasGorilla: !!cfg.hasGorilla,
      units
    };
  }

  const sideA = buildUnits(teamAConfig, 'A');
  const sideB = buildUnits(teamBConfig, 'B');

  // Seeded-like slight variance so rematches feel dynamic but realistic
  const rand = () => 0.94 + Math.random() * 0.12;

  const logs = [];
  const snapshots = [];

  logs.push({
    round: 0,
    side: 'system',
    text: `Matchup: ${sideA.name} (${sideA.estPowerM}M, ${sideA.aura.label}) vs ${sideB.name} (${sideB.estPowerM}M, ${sideB.aura.label})`
  });

  // Check dominant counter advantage for summary
  let counterNote = 'Neutral Troop Matchup';
  if (COUNTER[sideA.aura.dominantType].beats === sideB.aura.dominantType) {
    counterNote = `${sideA.name} (${sideA.aura.dominantType}) counters ${sideB.name} (${sideB.aura.dominantType}) (+20% Dmg / -20% Taken)`;
  } else if (COUNTER[sideB.aura.dominantType].beats === sideA.aura.dominantType) {
    counterNote = `${sideB.name} (${sideB.aura.dominantType}) counters ${sideA.name} (${sideA.aura.dominantType}) (+20% Dmg / -20% Taken)`;
  }
  logs.push({ round: 0, side: 'system', text: counterNote });

  // Team passive buffs (Lucius Silver Armor gives squad energy resist; Murphy/Williams reduce physical/all dmg)
  function getTeamEnergyResist(team) {
    const alive = team.units.filter((u) => u.hp > 0);
    let resist = 0;
    if (alive.some((u) => u.hero.id === 'lucius')) resist += 0.16;
    if (alive.some((u) => u.hero.id === 'carlie')) resist += 0.08;
    return Math.min(0.35, resist);
  }

  function getTeamAllDmgReduction(team) {
    const alive = team.units.filter((u) => u.hp > 0);
    let red = 0;
    if (alive.some((u) => u.hero.id === 'murphy')) red += 0.08;
    if (alive.some((u) => u.hero.id === 'williams')) red += 0.08;
    return Math.min(0.24, red);
  }

  function pickTargets(enemies, count, mode) {
    const alive = enemies.filter((u) => u.hp > 0);
    if (!alive.length) return [];
    const front = alive.filter((u) => u.row === 'Front');
    const back = alive.filter((u) => u.row === 'Back');

    if (mode === 'lowest') {
      return [...alive].sort((a, b) => (a.hp / a.maxHp) - (b.hp / b.maxHp)).slice(0, count);
    }
    if (mode === 'backline') {
      const pool = back.length ? back : alive;
      return pool.slice(0, count);
    }
    if (mode === 'all') {
      return alive;
    }
    // Default: prioritize front row, spill into back row
    const ordered = [...front, ...back];
    return ordered.slice(0, count);
  }

  function applyDamage(attacker, target, rawDmg, dmgType, enemyTeam, round) {
    if (target.hp <= 0) return 0;

    // Counter check per unit type
    let mult = 1.0;
    const cRule = COUNTER[attacker.hero.type];
    if (cRule.beats === target.hero.type) mult *= 1.20;
    else if (cRule.losesTo === target.hero.type) mult *= 0.80;

    // Defense mitigation
    const effDef = Math.max(100, target.def * (1 - target.defShred));
    const defMit = 1000 / (1000 + effDef * 0.48);

    // Team resistances
    let resist = getTeamAllDmgReduction(enemyTeam);
    if (dmgType === 'Energy') {
      resist += getTeamEnergyResist(enemyTeam) + target.energyResist * 0.5;
    }
    resist = Math.min(0.55, resist);

    let finalDmg = Math.max(120, Math.round(rawDmg * mult * defMit * (1 - resist) * rand()));

    // Absorb with shield first
    if (target.shield > 0) {
      const absorbed = Math.min(target.shield, finalDmg);
      target.shield -= absorbed;
      finalDmg -= absorbed;
    }

    const actual = Math.min(target.hp, finalDmg);
    target.hp -= actual;
    target.dmgTaken += actual;
    attacker.dmgDealt += actual;

    if (target.hp <= 0) {
      attacker.kills += 1;
      logs.push({
        round,
        side: attacker.side === 'A' ? 'team-a' : 'team-b',
        text: `💥 ${attacker.hero.name} eliminated ${target.hero.name}!`
      });
    }

    // Adam Counter-Attack trigger!
    if (target.hp > 0 && target.counterTurns > 0 && attacker.hp > 0) {
      const counterDmg = Math.round(target.atk * 0.55 * rand());
      const cActual = Math.min(attacker.hp, counterDmg);
      attacker.hp -= cActual;
      attacker.dmgTaken += cActual;
      target.dmgDealt += cActual;
    }

    return actual;
  }

  const MAX_ROUNDS = 18;
  let round = 1;

  for (; round <= MAX_ROUNDS; round++) {
    const aliveA = sideA.units.filter((u) => u.hp > 0);
    const aliveB = sideB.units.filter((u) => u.hp > 0);
    if (!aliveA.length || !aliveB.length) break;

    // Overlord Gorilla Brutal Roar & Furious Hunt on rounds 4, 8, 12, 16!
    if (round % 4 === 0) {
      [
        { team: sideA, enemy: sideB, cls: 'team-a' },
        { team: sideB, enemy: sideA, cls: 'team-b' }
      ].forEach(({ team, enemy, cls }) => {
        if (!team.hasGorilla) return;
        const targets = enemy.units.filter((u) => u.hp > 0);
        if (!targets.length) return;
        const roarDmg = Math.round((1350 + team.droneLevel * 28) * rand());
        let sum = 0;
        targets.forEach((t) => {
          t.atk = Math.max(200, Math.round(t.atk * 0.94)); // Brutal Roar debuff!
          const hit = Math.min(t.hp, roarDmg);
          t.hp -= hit;
          t.dmgTaken += hit;
          sum += hit;
        });
        logs.push({
          round,
          side: cls,
          text: `OVERLORD GORILLA (${team.name}) unleashed BRUTAL ROAR (-6% enemy ATK) & dealt ${sum.toLocaleString()} AoE shockwave damage!`
        });
      });
    }

    // Tactical Drone strikes on rounds 3, 6, 9, 12, 15
    if (round % 3 === 0) {
      [
        { team: sideA, enemy: sideB, cls: 'team-a' },
        { team: sideB, enemy: sideA, cls: 'team-b' }
      ].forEach(({ team, enemy, cls }) => {
        const targets = enemy.units.filter((u) => u.hp > 0).slice(0, 3);
        if (!targets.length) return;
        const droneDmg = Math.round((750 + team.droneLevel * 36) * rand());
        let total = 0;
        targets.forEach((t) => {
          const hit = Math.min(t.hp, droneDmg);
          t.hp -= hit;
          t.dmgTaken += hit;
          total += hit;
        });
        logs.push({
          round,
          side: cls,
          text: `🛸 ${team.name}'s Lv.${team.droneLevel} Drone dropped bombs for ${total.toLocaleString()} total damage!`
        });
      });
    }

    // Turn order sorted by speed
    const actors = [...sideA.units, ...sideB.units]
      .filter((u) => u.hp > 0)
      .sort((a, b) => b.spd - a.spd);

    for (const unit of actors) {
      if (unit.hp <= 0) continue;
      const myTeam = unit.side === 'A' ? sideA : sideB;
      const enemyTeam = unit.side === 'A' ? sideB : sideA;
      if (!enemyTeam.units.some((u) => u.hp > 0)) break;

      if (unit.stunned) {
        unit.stunned = false;
        logs.push({
          round,
          side: unit.side === 'A' ? 'team-a' : 'team-b',
          text: `⚡ ${unit.hero.name} is STUNNED and skips turn!`
        });
        continue;
      }

      if (unit.counterTurns > 0) unit.counterTurns--;

      // Tactics skill fires every 2nd round (Marshall speeds up teammates slightly via atkBuff)
      const isTactics = round % 2 === 0;
      const effectiveAtk = unit.atk * (1 + unit.atkBuff);
      const cls = unit.side === 'A' ? 'team-a' : 'team-b';

      if (isTactics) {
        const tag = unit.hero.combatTag;
        if (tag === 'team_shield' || tag === 'energy_shield' || tag === 'shield_tank' || tag === 'stun_tank' || tag === 'taunt_tank') {
          const shieldAmt = Math.round(unit.maxHp * (unit.hero.rarity === 'UR' ? 0.16 : 0.11));
          const allies = myTeam.units.filter((u) => u.hp > 0 && (u.row === 'Front' || unit.ew >= 10));
          allies.forEach((a) => { a.shield += shieldAmt; });
          const target = pickTargets(enemyTeam.units, 1, 'front')[0];
          const dealt = target ? applyDamage(unit, target, effectiveAtk * 1.15, unit.hero.dmgType, enemyTeam, round) : 0;
          if (tag === 'stun_tank' && target && Math.random() < 0.35) target.stunned = true;
          logs.push({
            round,
            side: cls,
            text: `🛡️ ${unit.hero.name} cast ${unit.hero.skills[1].name} (+${shieldAmt.toLocaleString()} shield) & hit for ${dealt.toLocaleString()}.`
          });
        } else if (tag === 'team_buff') {
          const buffVal = unit.hero.id === 'marshall' ? 0.24 : 0.15;
          myTeam.units.filter((u) => u.hp > 0).forEach((a) => { a.atkBuff = Math.min(0.45, a.atkBuff + buffVal); });
          const target = pickTargets(enemyTeam.units, 1, 'front')[0];
          const dealt = target ? applyDamage(unit, target, effectiveAtk * 1.1, unit.hero.dmgType, enemyTeam, round) : 0;
          logs.push({
            round,
            side: cls,
            text: `📣 ${unit.hero.name} cast ${unit.hero.skills[1].name} (+${Math.round(buffVal * 100)}% Squad ATK) & dealt ${dealt.toLocaleString()}.`
          });
        } else if (tag === 'counter_tank') {
          myTeam.units.filter((u) => u.hp > 0 && u.row === 'Front').forEach((a) => { a.counterTurns = 2; });
          const target = pickTargets(enemyTeam.units, 1, 'front')[0];
          const dealt = target ? applyDamage(unit, target, effectiveAtk * 1.35, 'Physical', enemyTeam, round) : 0;
          logs.push({
            round,
            side: cls,
            text: `🔁 ${unit.hero.name} activated Counter Defense (frontline retaliates!) & dealt ${dealt.toLocaleString()}.`
          });
        } else if (tag === 'backline_stun') {
          const targets = pickTargets(enemyTeam.units, 2, 'backline');
          let sum = 0;
          let stunnedName = '';
          targets.forEach((t, idx) => {
            sum += applyDamage(unit, t, effectiveAtk * 1.45, unit.hero.dmgType, enemyTeam, round);
            if (idx === 0 && t.hp > 0 && Math.random() < 0.65) {
              t.stunned = true;
              stunnedName = t.hero.name;
            }
          });
          logs.push({
            round,
            side: cls,
            text: `⚡ ${unit.hero.name} cast Blast Frenzy on backline for ${sum.toLocaleString()}${stunnedName ? ` & STUNNED ${stunnedName}!` : '!'}`
          });
        } else if (tag === 'execute_sniper') {
          const target = pickTargets(enemyTeam.units, 1, 'lowest')[0];
          if (target) {
            const lowBonus = target.hp < target.maxHp * 0.5 ? 1.35 : 1.0;
            const dealt = applyDamage(unit, target, effectiveAtk * 2.1 * lowBonus, 'Physical', enemyTeam, round);
            logs.push({
              round,
              side: cls,
              text: `🎯 ${unit.hero.name} sniped ${target.hero.name} (Weakness Targeting) for ${dealt.toLocaleString()}!`
            });
          }
        } else if (tag === 'armor_shred') {
          const targets = pickTargets(enemyTeam.units, 2, 'front');
          let sum = 0;
          targets.forEach((t) => {
            t.defShred = Math.min(0.4, t.defShred + 0.18);
            sum += applyDamage(unit, t, effectiveAtk * 1.65, 'Physical', enemyTeam, round);
          });
          logs.push({
            round,
            side: cls,
            text: `🔫 ${unit.hero.name} shredded enemy armor (-18% DEF) & dealt ${sum.toLocaleString()}!`
          });
        } else {
          // AoE burst / Crit AoE / Chain lightning
          const targets = pickTargets(enemyTeam.units, 3, 'front');
          const critMult = (tag === 'crit_aoe' || Math.random() < 0.25) ? 1.28 : 1.0;
          let sum = 0;
          targets.forEach((t) => {
            sum += applyDamage(unit, t, effectiveAtk * 1.42 * critMult, unit.hero.dmgType, enemyTeam, round);
          });
          logs.push({
            round,
            side: cls,
            text: `🔥 ${unit.hero.name} cast ${unit.hero.skills[1].name} across ${targets.length} enemies for ${sum.toLocaleString()}!`
          });
        }
      } else {
        // Auto attack
        const target = pickTargets(enemyTeam.units, 1, 'front')[0];
        if (target) {
          applyDamage(unit, target, effectiveAtk * 1.0, unit.hero.dmgType, enemyTeam, round);
        }
      }
    }

    snapshots.push({
      round,
      aHpPct: Math.round((sideA.units.reduce((s, u) => s + Math.max(0, u.hp), 0) / sideA.units.reduce((s, u) => s + u.maxHp, 0)) * 100),
      bHpPct: Math.round((sideB.units.reduce((s, u) => s + Math.max(0, u.hp), 0) / sideB.units.reduce((s, u) => s + u.maxHp, 0)) * 100)
    });
  }

  const aTotalHp = sideA.units.reduce((s, u) => s + Math.max(0, u.hp), 0);
  const bTotalHp = sideB.units.reduce((s, u) => s + Math.max(0, u.hp), 0);
  const aMaxHp = sideA.units.reduce((s, u) => s + u.maxHp, 0);
  const bMaxHp = sideB.units.reduce((s, u) => s + u.maxHp, 0);
  const aPct = Math.round((aTotalHp / aMaxHp) * 100);
  const bPct = Math.round((bTotalHp / bMaxHp) * 100);

  let winner = 'Draw';
  if (aPct > bPct) winner = 'A';
  else if (bPct > aPct) winner = 'B';

  const allUnits = [...sideA.units, ...sideB.units];
  const mvp = [...allUnits].sort((a, b) => b.dmgDealt - a.dmgDealt)[0];

  return {
    winner,
    roundsPlayed: Math.min(round, MAX_ROUNDS),
    counterNote,
    sideA: { ...sideA, hpPct: aPct },
    sideB: { ...sideB, hpPct: bPct },
    mvp,
    logs,
    snapshots
  };
};
