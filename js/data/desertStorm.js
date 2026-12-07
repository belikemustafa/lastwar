window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.DESERT_STORM = {
  overview: {
    duration: '30 Minutes (Weekly Alliance War)',
    roster: '20 Starters + 10 Substitutes (Team A & Team B)',
    troopRule: 'ZERO permanent troop deaths — all troops auto-restore after the match.',
    winCondition: 'Highest ALLIANCE Battlefield Points at 00:00 — prioritize +80/s Silo & +50/s Refineries!'
  },
  sprites: {
    info: 'assets/img/ds-info.png',
    refinery: 'assets/img/ds-refinery.png',
    hospital: 'assets/img/ds-hospital.png',
    arsenal: 'assets/img/ds-arsenal.png',
    silo: 'assets/img/ds-silo.png',
    mercenary: 'assets/img/ds-mercenary.png',
    science: 'assets/img/ds-science.png'
  },
  // Exact 11-building names, sprites, positions & rates matching official Desert Storm map
  buildings: [
    { id: 'NW1', code: 'INFO CENTER', name: 'Info Center (NW)', kind: 'info', zone: 'Left Flank', rx: 0.28, ry: 0.14, rate: '+10/s', shield: 'Open 00:00', defaultTeam: 'blue', priority: 'MEDIUM', effect: 'Faster intel & flank utility on North-West lane.', tip: 'Assign 1 fast runner to cap at 00:00.' },
    { id: 'W1', code: 'OIL REFINERY', name: 'West Oil Refinery', kind: 'refinery', zone: 'Left Flank', rx: 0.14, ry: 0.36, rate: '+50/s', shield: 'Open 00:00', defaultTeam: 'blue', priority: 'CRITICAL (+50/s)', effect: 'Massive +50/s passive point engine available at 00:00!', tip: 'Capture in first 10 seconds & never leave unguarded.' },
    { id: 'W2', code: 'FIELD HOSPITAL', name: 'West Field Hospital', kind: 'hospital', zone: 'Left Flank', rx: 0.14, ry: 0.62, rate: '+30/s', shield: 'Open 00:00', defaultTeam: 'green', priority: 'HIGH (+30/s)', effect: '+30/s points & accelerates wounded troop recovery.', tip: 'Essential early hold so fighters stay full strength.' },
    { id: 'SW1', code: 'FIELD HOSPITAL', name: 'SW Field Hospital', kind: 'hospital', zone: 'Left Flank', rx: 0.28, ry: 0.84, rate: '+30/s', shield: 'Open 00:00', defaultTeam: 'green', priority: 'HIGH (+30/s)', effect: '+30/s points & southern flank healing acceleration.', tip: 'Reliable mid-power anchor node.' },

    { id: 'C2', code: 'ARSENAL', name: 'Arsenal', kind: 'arsenal', zone: 'Center', rx: 0.50, ry: 0.23, rate: '+10/s', shield: '+10m Shield', defaultTeam: 'gold', priority: 'HIGH (+10m)', effect: '+15% Attack & Defense buff to ALL alliance members map-wide!', tip: 'Opens at 10:00 — huge combat edge across every lane.' },
    { id: 'C1', code: 'NUCLEAR SILO', name: 'Nuclear Silo', kind: 'silo', zone: 'Center', rx: 0.50, ry: 0.50, rate: '+80/s', shield: '+10m Shield', defaultTeam: 'gold', priority: 'CRITICAL (+80/s)', effect: 'HIGHEST point generator on the map (+80/s). Wins matches!', tip: 'Assign your top 3–5 Whales here at 10:00 sharp or mass-steal in Final 60s!' },
    { id: 'C3', code: 'MERCENARY', name: 'Mercenary Factory', kind: 'mercenary', zone: 'Center', rx: 0.50, ry: 0.74, rate: '+10/s', shield: '+10m Shield', defaultTeam: 'gold', priority: 'HIGH (+10m)', effect: 'Spawns AI Mercenary waves that attack enemy buildings & drain garrisons.', tip: 'Forces enemies to defend flanks while you hold Silo.' },

    { id: 'NE1', code: 'FIELD HOSPITAL', name: 'NE Field Hospital', kind: 'hospital', zone: 'Right Flank', rx: 0.72, ry: 0.14, rate: '+30/s', shield: 'Open 00:00', defaultTeam: 'red', priority: 'HIGH (+30/s)', effect: '+30/s points & fast healing on North-East lane.', tip: 'Steal early to starve enemy healing speed.' },
    { id: 'E1', code: 'FIELD HOSPITAL', name: 'East Field Hospital', kind: 'hospital', zone: 'Right Flank', rx: 0.86, ry: 0.38, rate: '+30/s', shield: 'Open 00:00', defaultTeam: 'red', priority: 'HIGH (+30/s)', effect: '+30/s points & eastern flank healing.', tip: 'Great pressure point to split enemy defenders.' },
    { id: 'E2', code: 'OIL REFINERY', name: 'East Oil Refinery', kind: 'refinery', zone: 'Right Flank', rx: 0.86, ry: 0.62, rate: '+50/s', shield: 'Open 00:00', defaultTeam: 'red', priority: 'CRITICAL (+50/s)', effect: 'Massive +50/s point engine! Both Refineries (+100/s) outscore Silo (+80/s)!', tip: 'Always send strong flankers to contest East Refinery.' },
    { id: 'SE1', code: 'SCIENCE HUB', name: 'Science Hub', kind: 'science', zone: 'Right Flank', rx: 0.72, ry: 0.84, rate: '+10/s', shield: 'Open 00:00', defaultTeam: 'red', priority: 'HIGH (TP CD)', effect: 'Reduces Free Teleport Cooldown for your entire alliance!', tip: 'Faster teleports = faster swarms on Silo & Refineries.' }
  ],
  phases: [
    {
      time: '00:00 – 10:00',
      title: 'Phase 1: Oil Refineries (+50/s), Science Hub & Hospitals',
      color: 'cyan',
      steps: [
        'Instant lock at 00:00: West Oil Refinery (+50/s), East Oil Refinery (+50/s), Science Hub (TP cooldown!), and Hospitals (+30/s).',
        'Both Oil Refineries together earn +100/s — MORE than the Nuclear Silo (+80/s)!',
        'At 09:00, stop teleporting so Center Whales have Free Teleports ready for 10:00.'
      ]
    },
    {
      time: '10:00 – 26:00',
      title: 'Phase 2: Nuclear Silo (+80/s), Arsenal & Mercenary',
      color: 'amber',
      steps: [
        'At 10:00 sharp, shields drop on Nuclear Silo (+80/s), Arsenal (+15% ATK/DEF), and Mercenary Factory.',
        'Whales teleport tight around Silo & Arsenal; coordinate rallies instead of solo-feeding.',
        'Flank Anchors hold Refineries & Hospitals and ninja-cap empty enemy nodes.'
      ]
    },
    {
      time: '26:00 – 30:00',
      title: 'Phase 3: Final 60s Silo Steal & Oil Crates',
      color: 'rose',
      steps: [
        'If ahead: Keep reinforcing Silo + 1 Refinery + 2 Hospitals nonstop.',
        'If trailing: Save teleports and mass-swarm the Nuclear Silo with 60 seconds left for a comeback steal!',
        'Collect spawned Oil Crates with spare marches for bonus points.'
      ]
    }
  ]
};
