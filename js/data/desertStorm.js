window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.DESERT_STORM = {
  overview: {
    duration: '30 Minutes (Weekly Alliance Event)',
    roster: '20 Starters + 10 Substitutes (Team A & Team B)',
    troopRule: 'ZERO permanent troop deaths! All troops auto-restore after the battle.',
    winCondition: 'Highest ALLIANCE Points when timer reaches 00:00 — hold buildings, not random kills!',
    teleportCooldown: 'Free Teleport every 2 min (reduced by holding Info/Tech Centers).'
  },
  // Exact 11-building positions & generation rates matching the official Desert Storm map
  buildings: [
    { id: 'NW1', code: 'INFO NW', name: 'NW Info Center', kind: 'info', zone: 'Left Flank', rx: 0.30, ry: 0.16, rate: '+10/s', shield: 'Open 00:00', defaultTeam: 'blue', priority: 'MEDIUM', effect: 'Faster scouting & teleport utility on North-West lane.', tip: 'Assign 1–2 fast runners to lock early.' },
    { id: 'W1', code: 'OIL WEST', name: 'West Oil Refinery', kind: 'refinery', zone: 'Left Flank', rx: 0.14, ry: 0.36, rate: '+50/s', shield: 'Open 00:00', defaultTeam: 'blue', priority: 'CRITICAL (Phase 1)', effect: 'Huge +50/s passive point generator available at 00:00!', tip: 'Must capture in first 10 seconds and never leave empty.' },
    { id: 'W2', code: 'HOSP W1', name: 'West Field Hospital', kind: 'hospital', zone: 'Left Flank', rx: 0.14, ry: 0.61, rate: '+30/s', shield: 'Open 00:00', defaultTeam: 'green', priority: 'HIGH (Phase 1)', effect: '+30/s points & speeds up wounded troop recovery during combat.', tip: 'Keep active fighters holding Hospitals so troops stay healthy.' },
    { id: 'SW1', code: 'HOSP SW', name: 'SW Field Hospital', kind: 'hospital', zone: 'Left Flank', rx: 0.30, ry: 0.82, rate: '+30/s', shield: 'Open 00:00', defaultTeam: 'green', priority: 'HIGH (Phase 1)', effect: '+30/s points + faster hospital healing for southern flank.', tip: 'Great anchor for mid-power defenders.' },

    { id: 'C2', code: 'TECH HUB', name: 'Tech / Science Center', kind: 'tech', zone: 'Center', rx: 0.50, ry: 0.25, rate: '+10/s', shield: 'Shield 10:00', defaultTeam: 'gold', priority: 'HIGH (Phase 2)', effect: 'Cuts Alliance Teleport Cooldown & boosts tactical mobility.', tip: 'Opens at 10:00 — lets your alliance swarm objectives faster.' },
    { id: 'C1', code: 'NUCLEAR SILO', name: 'Nuclear Silo', kind: 'silo', zone: 'Center', rx: 0.50, ry: 0.50, rate: '+80/s', shield: 'Shield 10:00', defaultTeam: 'gold', priority: 'CRITICAL (+80/s)', effect: 'HIGHEST point building on the map (+80/s). Decides the match!', tip: 'Put your top 3–5 Whales here at 10:00 sharp, or mass-steal in Final 60s!' },
    { id: 'C3', code: 'ARSENAL', name: 'Arsenal / Merc Factory', kind: 'arsenal', zone: 'Center', rx: 0.50, ry: 0.74, rate: '+10/s', shield: 'Shield 10:00', defaultTeam: 'gold', priority: 'HIGH (Phase 2)', effect: 'Grants massive map-wide Attack/Defense buff & mercenary pressure.', tip: 'Makes every alliance fight easier once controlled at 10:00.' },

    { id: 'NE1', code: 'HOSP NE', name: 'NE Field Hospital', kind: 'hospital', zone: 'Right Flank', rx: 0.70, ry: 0.16, rate: '+30/s', shield: 'Open 00:00', defaultTeam: 'red', priority: 'HIGH (Phase 1)', effect: '+30/s points & troop healing acceleration on NE side.', tip: 'Flip enemy hospital if left unguarded.' },
    { id: 'E1', code: 'HOSP E2', name: 'East Field Hospital', kind: 'hospital', zone: 'Right Flank', rx: 0.86, ry: 0.38, rate: '+30/s', shield: 'Open 00:00', defaultTeam: 'red', priority: 'HIGH (Phase 1)', effect: '+30/s points & troop healing speed on East flank.', tip: 'Pressure enemy east side to split their whales.' },
    { id: 'E2', code: 'OIL EAST', name: 'East Oil Refinery', kind: 'refinery', zone: 'Right Flank', rx: 0.86, ry: 0.62, rate: '+50/s', shield: 'Open 00:00', defaultTeam: 'red', priority: 'CRITICAL (+50/s)', effect: 'Massive +50/s point engine! Holding BOTH Refineries (+100/s) beats the Silo alone!', tip: 'If enemy whales camp Silo, steal BOTH Oil Refineries (+100/s vs +80/s)!' },
    { id: 'SE1', code: 'INFO SE', name: 'SE Info Center', kind: 'info', zone: 'Right Flank', rx: 0.70, ry: 0.82, rate: '+10/s', shield: 'Open 00:00', defaultTeam: 'red', priority: 'MEDIUM', effect: 'Utility points & backdoor pressure near enemy spawn.', tip: 'Send 1 agile runner to ninja-cap whenever empty.' }
  ],
  phases: [
    {
      time: '00:00 – 10:00',
      title: 'Phase 1: Lock Oil Refineries (+50/s) & Hospitals (+30/s)',
      color: 'cyan',
      steps: [
        'Immediately capture West Oil Refinery (+50/s), West/SW Hospitals (+30/s each), and contest East Oil Refinery (+50/s).',
        'Holding BOTH Oil Refineries generates +100/s — MORE than the Nuclear Silo (+80/s)!',
        'At 09:00, stop teleporting so whales have Free Teleports ready for the 10:00 Center Shield drop.'
      ]
    },
    {
      time: '10:00 – 26:00',
      title: 'Phase 2: Nuclear Silo (+80/s) & Center Control',
      color: 'amber',
      steps: [
        'At 10:00 sharp, shields drop on Nuclear Silo (+80/s), Tech Hub (+10/s), and Arsenal (+10/s).',
        'Top whales teleport next to Silo & Arsenal; always rally strong enemy garrisons instead of solo-feeding.',
        'Mid/F2P players guard Refineries & Hospitals and immediately ninja-cap any undefended enemy flank.'
      ]
    },
    {
      time: '26:00 – 30:00',
      title: 'Phase 3: Final 60s Silo Steal & Oil Crates',
      color: 'rose',
      steps: [
        'If ahead: Keep reinforcing Nuclear Silo + 1 Oil Refinery + 2 Hospitals nonstop.',
        'If behind vs stronger whales: Save teleports and swarm-teleport + multi-rally the Nuclear Silo at 01:00 left to steal victory!',
        'Use spare marches to scoop up spawned Oil Crates for extra points.'
      ]
    }
  ],
  mistakes: [
    'Ignoring the two +50/s Oil Refineries while tunnel-visioning on random base kills.',
    'Solo-attacking a whale-garrisoned Nuclear Silo instead of rallying or flipping undefended +50/s / +30/s flanks.',
    'Leaving Oil Refineries empty after capping — an enemy runner steals it in 3 seconds.',
    'Putting inactive members in the 20 Starters list instead of Subs.'
  ]
};
