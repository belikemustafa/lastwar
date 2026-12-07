window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.DESERT_STORM = {
  overview: {
    duration: '30 Minutes (Weekly Friday/Event)',
    roster: '20 Starters + 10 Substitutes (Team A & Team B supported)',
    troopRule: 'ZERO permanent troop deaths! All lost/wounded troops are fully restored after the match.',
    winCondition: 'Highest ALLIANCE Battlefield Points when timer hits 00:00 — NOT most kills!',
    teleportCooldown: 'Free Teleport every 2 minutes (reduced by holding Science Centers / specific nodes).'
  },
  buildings: [
    {
      id: 'C1',
      name: 'Nuclear Silo',
      zone: 'Center',
      x: 200, y: 120,
      shield: 'Opens at 10:00 min',
      points: '+300 Alliance pts/sec (HIGHEST)',
      effect: 'Massive passive Alliance Point engine. Decides 85% of matches.',
      priority: 'CRITICAL (Phase 2 & Final 60s)',
      tip: 'Do NOT tunnel-vision before 10:00. Assign your top 3 whales to rally & garrison at 10:00 sharp — or execute the Final-Minute Silo Steal if behind!'
    },
    {
      id: 'C2',
      name: 'Arsenal',
      zone: 'Center',
      x: 200, y: 55,
      shield: 'Opens at 10:00 min',
      points: '+120 Alliance pts/sec',
      effect: '+15% Attack & Defense buff to ALL alliance members across the entire map!',
      priority: 'HIGH (Phase 2)',
      tip: 'Holding Arsenal makes every single fight on the map easier for your teammates. Great target for your #2 power group.'
    },
    {
      id: 'C3',
      name: 'Mercenary Factory',
      zone: 'Center',
      x: 200, y: 185,
      shield: 'Opens at 10:00 min',
      points: '+120 Alliance pts/sec',
      effect: 'Spawns AI Mercenary waves that attack enemy-held structures and drain enemy garrison troops.',
      priority: 'HIGH (Phase 2)',
      tip: 'Forces the enemy to spend troops defending their flanks while your whales contest the Nuclear Silo.'
    },
    {
      id: 'L1',
      name: 'West Field Hospital',
      zone: 'Left Flank',
      x: 75, y: 70,
      shield: 'Open at 00:00 (Instant)',
      points: '+60 Alliance pts/sec',
      effect: 'Dramatically speeds up troop recovery/healing during battle so fighters stay full-strength.',
      priority: 'CRITICAL (Phase 1)',
      tip: 'Capture in the first 15 seconds! Running out of healthy troops loses more Desert Storm matches than low power does.'
    },
    {
      id: 'L2',
      name: 'West Oil Refinery (North)',
      zone: 'Left Flank',
      x: 110, y: 120,
      shield: 'Open at 00:00 (Instant)',
      points: '+90 Alliance pts/sec',
      effect: 'High steady passive point generator on the western lane.',
      priority: 'HIGH (Phase 1–3)',
      tip: 'Easy passive points all game. Keep 1–2 mid-power players watching it so enemies can\'t ninja-cap it.'
    },
    {
      id: 'L3',
      name: 'West Science Center',
      zone: 'Left Flank',
      x: 75, y: 170,
      shield: 'Open at 00:00 (Instant)',
      points: '+60 Alliance pts/sec',
      effect: 'Reduces Free Teleport cooldown for your entire alliance — massive mobility advantage!',
      priority: 'HIGH (Phase 1)',
      tip: 'Faster teleports = faster swarms on the Silo and faster saves when enemies try to steal flanks.'
    },
    {
      id: 'L4',
      name: 'West Info Center',
      zone: 'Left Flank',
      x: 125, y: 205,
      shield: 'Open at 00:00 (Instant)',
      points: '+75 Alliance pts/sec',
      effect: 'Steady points + first-capture bonus burst.',
      priority: 'MEDIUM',
      tip: 'Great assignment for F2P/lower-power active players who can quickly reinforce or re-capture unguarded nodes.'
    },
    {
      id: 'R1',
      name: 'East Field Hospital',
      zone: 'Right Flank',
      x: 325, y: 70,
      shield: 'Open at 00:00 (Instant)',
      points: '+60 Alliance pts/sec',
      effect: 'Boosts allied healing & troop restoration speed across the battlefield.',
      priority: 'CRITICAL (Phase 1)',
      tip: 'Secure at least ONE Field Hospital (ideally both) immediately at match start!'
    },
    {
      id: 'R2',
      name: 'East Oil Refinery',
      zone: 'Right Flank',
      x: 290, y: 120,
      shield: 'Open at 00:00 (Instant)',
      points: '+90 Alliance pts/sec',
      effect: 'Reliable passive point generation on the eastern flank.',
      priority: 'HIGH (Phase 1–3)',
      tip: 'Never leave Refineries empty! Even 1 defending march forces an enemy to waste a teleport.'
    },
    {
      id: 'R3',
      name: 'East Science Center',
      zone: 'Right Flank',
      x: 325, y: 170,
      shield: 'Open at 00:00 (Instant)',
      points: '+60 Alliance pts/sec',
      effect: 'Cuts Teleport cooldown for rapid map rotations.',
      priority: 'HIGH (Phase 1)',
      tip: 'Paired with West Science Center, your alliance can teleport almost at will.'
    },
    {
      id: 'R4',
      name: 'East Info Center',
      zone: 'Right Flank',
      x: 275, y: 205,
      shield: 'Open at 00:00 (Instant)',
      points: '+75 Alliance pts/sec',
      effect: 'Solid passive points + strategic staging point near East spawn.',
      priority: 'MEDIUM',
      tip: 'Use low-power runners to flip enemy Info Centers while their whales are tied up in the center.'
    }
  ],
  phases: [
    {
      time: '00:00 – 10:00',
      title: 'Phase 1: Flank Lock & Hospital Control',
      color: 'cyan',
      steps: [
        'Pre-assign squads before the match starts: Split 20 players into Left Team (7), Right Team (7), and Flex/Center Whales (6).',
        'At 00:00, instantly teleport & occupy BOTH Field Hospitals (L1/R1), Science Centers (L3/R3), and Oil Refineries (L2/R2).',
        'Do NOT waste troops chasing enemy bases in corners. Only fight FOR buildings!',
        'At 09:00, save your Free Teleport so all whales are ready for the 10:00 Center Shield Drop.'
      ]
    },
    {
      time: '10:00 – 26:00',
      title: 'Phase 2: The Central Scramble',
      color: 'amber',
      steps: [
        'At 10:00 sharp, shields drop on Nuclear Silo (C1), Arsenal (C2), and Mercenary Factory (C3).',
        'Top whales teleport directly next to the Nuclear Silo & Arsenal. Rally strong enemy garrisons instead of solo-suiciding!',
        'Mid/low-power players MUST hold side Oil Refineries & Hospitals and immediately ninja-cap any undefended enemy flank buildings.',
        'Watch your Drill Ground! If troops get low, recall, heal in batches, or let Substitutes rotate in.'
      ]
    },
    {
      time: '26:00 – 30:00',
      title: 'Phase 3: Oil Crates & The Final 60s Silo Steal',
      color: 'rose',
      steps: [
        'If winning: Fortify Nuclear Silo + 2 Refineries + 1 Hospital. Keep reinforcing the Silo garrison every 10 seconds.',
        'If behind against a stronger alliance: DO NOT feed kills all game. Hold side Refineries to stay within striking distance.',
        'THE COMEBACK PLAY: At 01:00 remaining, coordinate ALL 20 players to hold teleports and swarm-teleport + multi-rally the Nuclear Silo simultaneously to steal final control!',
        'Don\'t forget to send spare marches to collect spawned Oil Crates on the ground for bonus personal & alliance points.'
      ]
    }
  ],
  roles: [
    { role: 'Heavy Hitters / Whales (4–6 players)', job: 'Anchor the Nuclear Silo & Arsenal from Minute 10+. Lead rallies to evict enemy whales; never waste time guarding minor flank nodes.' },
    { role: 'Flank Anchors / Mid-Power (8–10 players)', job: 'Lock down Oil Refineries, Hospitals, and Science Centers. Reinforce whale garrisons when called in chat.' },
    { role: 'Runners / Disruptors (4–6 F2P/Lower Power)', job: 'Stay mobile! Cap empty buildings, collect Oil Crates, scout enemy empty nodes, and force enemy whales to waste teleports chasing you.' },
    { role: 'Shot Caller (1 R4/R5)', job: 'Watches the scoreboard & map timer. Calls out "Save TPs for 10:00", "Flip West Refinery", and "ALL-IN SILO AT 01:00".' }
  ],
  mistakes: [
    'Chasing random enemy bases for kills instead of holding buildings (kills give personal points, NOT alliance win points!).',
    'Sending solo marches one-by-one into a whale-garrisoned Silo instead of coordinating a simultaneous swarm or rally.',
    'Leaving Oil Refineries completely empty after capping them (an enemy runner steals it in 3 seconds).',
    'Registering inactive players in the 20 Starters list (always put guaranteed online players in Starters and backups in Subs!).',
    'Forgetting to activate War Fever / Alliance Tech / Buffs or failing to heal wounded troops in small batches.'
  ]
};
