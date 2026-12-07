window.LW = window.LW || {};
window.LW.data = window.LW.data || {};

window.LW.data.DECORATIONS = {
  goldenRule: 'THE LEVEL 3 RULE: Every UR decoration unlocks its special combat stat (Damage Reduction / Skill Damage / Crit Damage) at Level 3. Push ALL S-Tier & A-Tier UR decos to Lv 3 before taking ANY deco to Lv 4+! Buffs apply globally even when stored in inventory.',
  tiers: [
    {
      tier: 'S+',
      stat: 'Damage Reduction %',
      priority: 'PRIORITY #1 — MAX TO LV 3 FIRST',
      why: 'Multiplicative mitigation that cuts ALL incoming PvP & PvE damage across your entire squad. Scales infinitely better into endgame than raw attack or crit.',
      examples: ['Win in 2025', 'Win in 2026', 'Torch Relay', 'Rock The End (Zombie Guitarist)', 'Joyful Bunny'],
      action: 'Spend 100% of Universal Decor Components & Selection Chests here until every Damage Reduction UR decoration you own reaches Lv 3!'
    },
    {
      tier: 'A',
      stat: 'Skill Damage %',
      priority: 'PRIORITY #2 — LV 3 SECOND',
      why: 'Directly multiplies Tactics Skill output (Kimberly rockets, DVA barrages, Tesla chains) every single cast with zero RNG.',
      examples: ['Tower of Victory', 'Eternal Pyramid', 'Celebration / Festival Skill UR Decos'],
      action: 'Once all Damage Reduction UR decos hit Lv 3, bring Skill Damage UR decorations to Lv 3 next.'
    },
    {
      tier: 'B',
      stat: 'Critical Damage %',
      priority: 'PRIORITY #3 — AFTER DR & SKILL',
      why: 'Only activates when a hero lands a critical hit, making it less consistent than Damage Reduction or Skill Damage.',
      examples: ['Cheese / Holiday Crit UR Decos', 'Crit Trophy Sculptures'],
      action: 'Upgrade to Lv 3 only AFTER your Damage Reduction & Skill Damage UR decorations are at Lv 3.'
    },
    {
      tier: 'C',
      stat: 'Purple / Blue & Flat Utility Decos',
      priority: 'NEVER USE UNIVERSAL COMPONENTS',
      why: 'Tiny flat stat bonuses with zero multiplicative endgame scaling.',
      examples: ['SSR Purple Decos', 'SR Blue Decos', 'Gathering/Resource Decos'],
      action: 'Only upgrade these with duplicate copies dropped naturally — NEVER spend Universal Decor Components on non-UR decorations!'
    }
  ],
  quickSteps: [
    '1. Unlock missing S-Tier Damage Reduction UR decorations first (even Lv 1 gives permanent global base stats).',
    '2. Push every owned Damage Reduction UR deco to Level 3 (broad, not one to Lv 5).',
    '3. Push every owned Skill Damage UR deco to Level 3.',
    '4. Push Crit Damage UR decos to Level 3, then push top Damage Reduction decos to Lv 4+.'
  ]
};
