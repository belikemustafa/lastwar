window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.DESERT_STORM = {
  overview: {
    duration: '30 Minutes (Weekly Alliance War)',
    roster: '20 Starters + 10 Substitutes (Team A & Team B)',
    troopRule: 'ZERO permanent troop deaths — all troops auto-restore after the match.',
    winCondition: 'Highest ALLIANCE Points at 00:00 — prioritize Nuclear Silo (+80/s) & Oil Refineries I & II (+50/s each)!'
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
  // Proper official Hospital I-IV & Oil Refinery I-II names matching Image 6!
  buildings: [
    { id: 'NW1', code: 'Info Center', name: 'Info Center', kind: 'info', zone: 'Left Lane', rx: 0.27, ry: 0.14, rate: '+10/s', shield: '', defaultTeam: 'blue', priority: 'MEDIUM', effect: 'Utility points & scouting control on Left Lane.', tip: 'Assign 1 agile runner to cap at 00:00.' },
    { id: 'W1', code: 'Oil Refinery I', name: 'Oil Refinery I', kind: 'refinery', zone: 'Left Lane', rx: 0.14, ry: 0.36, rate: '+50/s', shield: '', defaultTeam: 'blue', priority: 'CRITICAL (+50/s)', effect: 'Massive +50/s point generator open at 00:00!', tip: 'Lock within 10 seconds & never leave empty.' },
    { id: 'W2', code: 'Field Hospital I', name: 'Field Hospital I', kind: 'hospital', zone: 'Left Lane', rx: 0.14, ry: 0.61, rate: '+30/s', shield: '', defaultTeam: 'green', priority: 'HIGH (+30/s)', effect: '+30/s points & accelerates troop recovery on Left Lane.', tip: 'Key early hold so frontline troops stay healthy.' },
    { id: 'SW1', code: 'Field Hospital III', name: 'Field Hospital III', kind: 'hospital', zone: 'Left Lane', rx: 0.27, ry: 0.84, rate: '+30/s', shield: '', defaultTeam: 'green', priority: 'HIGH (+30/s)', effect: '+30/s points & healing boost on South-West corner.', tip: 'Great anchor for mid-power defenders.' },

    { id: 'C2', code: 'Arsenal', name: 'Arsenal', kind: 'arsenal', zone: 'Center', rx: 0.50, ry: 0.23, rate: '+10/s', shield: '+10m', defaultTeam: 'gold', priority: 'HIGH (+10m)', effect: '+15% Attack & Defense buff map-wide to ALL alliance members!', tip: 'Opens at 10:00 — huge edge in every lane fight.' },
    { id: 'C1', code: 'Nuclear Silo', name: 'Nuclear Silo', kind: 'silo', zone: 'Center', rx: 0.50, ry: 0.50, rate: '+80/s', shield: '+10m', defaultTeam: 'gold', priority: 'CRITICAL (+80/s)', effect: 'HIGHEST point building (+80/s). Decides the battle!', tip: 'Put top 3–5 Whales here at 10:00 or swarm-steal in final 60s!' },
    { id: 'C3', code: 'Mercenary Factory', name: 'Mercenary Factory', kind: 'mercenary', zone: 'Center', rx: 0.50, ry: 0.75, rate: '+10/s', shield: '+10m', defaultTeam: 'gold', priority: 'HIGH (+10m)', effect: 'Spawns AI Mercenaries that pressure enemy-held nodes.', tip: 'Drains enemy garrisons while whales lock Nuclear Silo.' },

    { id: 'NE1', code: 'Field Hospital IV', name: 'Field Hospital IV', kind: 'hospital', zone: 'Right Lane', rx: 0.73, ry: 0.14, rate: '+30/s', shield: '', defaultTeam: 'red', priority: 'HIGH (+30/s)', effect: '+30/s points & healing boost on North-East lane.', tip: 'Steal early to disrupt enemy healing momentum.' },
    { id: 'E1', code: 'Field Hospital II', name: 'Field Hospital II', kind: 'hospital', zone: 'Right Lane', rx: 0.86, ry: 0.37, rate: '+30/s', shield: '', defaultTeam: 'red', priority: 'HIGH (+30/s)', effect: '+30/s points & troop healing on Right Lane.', tip: 'Pressure point to force enemy whales out of Center.' },
    { id: 'E2', code: 'Oil Refinery II', name: 'Oil Refinery II', kind: 'refinery', zone: 'Right Lane', rx: 0.86, ry: 0.62, rate: '+50/s', shield: '', defaultTeam: 'red', priority: 'CRITICAL (+50/s)', effect: 'Massive +50/s point engine! Oil Refinery I + II (+100/s) outscore Silo (+80/s)!', tip: 'Send strong flankers to steal & guard Oil Refinery II.' },
    { id: 'SE1', code: 'Science Hub', name: 'Science Hub', kind: 'science', zone: 'Right Lane', rx: 0.73, ry: 0.84, rate: '+10/s', shield: '', defaultTeam: 'red', priority: 'HIGH (TP CD)', effect: 'Reduces Free Teleport Cooldown for your entire alliance!', tip: 'Faster teleports = faster swarms on Silo & Refineries.' }
  ],
  defaultTactics: [
    { time: '00:00 – 10:00', title: 'Phase 1: Oil Refineries I & II (+50/s), Science Hub & Hospitals I–IV', notes: 'Capture Oil Refinery I & II immediately (+100/s combined > Silo!). Secure Science Hub for fast teleport cooldown and Hospitals I–IV to keep troops healthy. Save Free Teleports at 09:00.' },
    { time: '10:00 – 26:00', title: 'Phase 2: Nuclear Silo (+80/s), Arsenal & Mercenary Factory', notes: 'At 10:00 shields drop! Whales teleport around Nuclear Silo & Arsenal. Always RALLY strong garrisons instead of solo-suiciding. Flankers hold Refineries & ninja-cap empty nodes.' },
    { time: '26:00 – 30:00', title: 'Phase 3: Final 60s Silo Steal & Oil Crates', notes: 'If leading: Reinforce Nuclear Silo + 1 Oil Refinery + 2 Hospitals non-stop. If trailing: Hold teleports and mass-swarm Nuclear Silo at 01:00 left! Scoop Oil Crates with spare marches.' }
  ]
};
