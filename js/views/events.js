window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.events = function (container) {
  const ico = window.LW.icons;

  const EVENTS = [
    {
      name: 'Glittering Market',
      cadence: 'Rotating Hot Deals • Coins CARRY OVER!',
      badge: 'S+ VALUE',
      bestBuy: 'Mythic Gear Blueprints (300 Coins) — #1 Priority!',
      secondBuy: 'UR Hero Choice Chests / Luxury Choice Chests (if starring Squad 1)',
      skip: 'Base Skins (terrible stat-per-coin for F2P/low spenders), basic Speedups & RSS chests.',
      strategy: 'GOLDEN RULE: Buy the 60 Glitter Coins for 500 Diamonds EVERY SINGLE DAY the shop is open! Coins carry over forever — save across 2–3 events to claim guaranteed Mythic Blueprints!'
    },
    {
      name: 'Black Market (Post-Season)',
      cadence: 'Off-Season Celebration • Cash CARRIES OVER!',
      badge: 'S+ VALUE',
      bestBuy: 'Exclusive Weapon (EW) Shard Choice Chests — WEAPONS FIRST!',
      secondBuy: 'Universal Decor Components & Discounted Blueprints (after EW shards)',
      skip: 'Full-price Ore, standard Speedups, and common RSS boxes that drain your EW fund.',
      strategy: 'Always claim your FREE daily item before hitting refresh! Unspent Black Market Cash rolls over into the next season, so never panic-spend on bad slots.'
    },
    {
      name: 'Total Mobilization',
      cadence: 'Token / Grid Event',
      badge: 'S TIER',
      bestBuy: 'Skill Chip Materials & Lv 5 Drone Component Chests',
      secondBuy: 'Mythic Gear Blueprints (if your Drone Chips are already ★5+)',
      skip: 'General Speedups, basic building mats, and ordinary Food/Iron/Gold packs.',
      strategy: 'Drone Skill Chips and Lv 5 Components are the hardest items to farm organically — treat Total Mobilization as your dedicated Drone & Chip upgrade event.'
    },
    {
      name: 'Bounty Hunter',
      cadence: 'Rotating Voucher Event',
      badge: 'S TIER',
      bestBuy: 'Drone Component Chests & Overlord Gorilla Shards / Bond Badges',
      secondBuy: 'Drone Parts & Combat Data (if stuck on a Drone level gate)',
      skip: 'Generic Resource Packs and Purple Gear boxes.',
      strategy: 'Second only to Glittering Market for Drone power growth. Always check for Overlord Gorilla Bond Badges or Shards whenever available.'
    },
    {
      name: 'Ammo Bonanza / Bullseye Loot',
      cadence: 'Monthly Rotating • Ammo CARRIES OVER!',
      badge: 'HOARD EVENT',
      bestBuy: '10× Mythic Gear Blueprints (Milestone Grand Prize)',
      secondBuy: 'UR Gear Blueprints & Drone Components along the path',
      skip: 'NEVER spend 50–100 bullets every rotation and stop halfway!',
      strategy: 'HOARD ALL FREE AMMO across multiple rotations until you bank ~680+ bullets, then dump everything in ONE event to hit the Mythic Blueprints grand milestone cleanly!'
    },
    {
      name: 'Zombie Invasion (Golden Zombies)',
      cadence: 'Bi-Weekly PvE World Event',
      badge: 'BEST GOLD FARM',
      bestBuy: 'Stamina, Drone Parts, Universal UR Shards, Gear Upgrade Ore & Valor Badges',
      secondBuy: 'Gold Coin Chests (crucial for T10 Special Forces!)',
      skip: 'Low-tier EXP chests or Blue/Purple shards.',
      strategy: 'Put Monica (maxed Treasure Hunter) in your rally march and rally Golden Zombie Bosses non-stop with your alliance for massive Gold and Trade Store medals!'
    },
    {
      name: 'Honor Store (Desert Storm / Winter Storm)',
      cadence: 'Weekly PvP Reward Store',
      badge: '100% BLUEPRINTS',
      bestBuy: 'UR Gear Blueprints — SPEND 100% OF HONOR POINTS HERE!',
      secondBuy: 'Mythic Blueprints (when unlocked in seasonal editions)',
      skip: 'LITERALLY EVERYTHING ELSE! Never buy shards, speedups, or decorations with Honor Points.',
      strategy: 'Blueprints are the #1 bottleneck for Gold 2★/4★ and Mythic Red gear. Every single Honor Point should buy Gear Blueprints.'
    },
    {
      name: 'Summon Supplies / Lucky Wheel',
      cadence: 'Hero Release & Key Event',
      badge: 'F2P SMART',
      bestBuy: 'Unlock New Meta UR Heroes (Lucius, Stetmann, Williams, Morrison, Schuyler, Tesla, Adam)',
      secondBuy: '50-spin milestone chests for bonus shards',
      skip: 'Random spins without hitting a milestone chest threshold.',
      strategy: 'Save Diamonds specifically to unlock missing core UR heroes for your main squad type.'
    }
  ];

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">WARZONE #1821 BUYER'S PLAYBOOK</span>
      <h1>Event Guide &amp; Best Shop Buys</h1>
      <p>Exact #1 priority item to buy (and what traps to skip) in Glittering Market, Black Market, Total Mobilization, Bounty Hunter, Ammo Bonanza &amp; VS Duel.</p>
    </div>

    <!-- Quick Comparison Table -->
    <div class="card">
      <strong style="display:block;margin-bottom:10px;">Quick Event Shop Cheat Sheet</strong>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>Event</th><th>#1 Best Buy</th><th>Hard Skip</th></tr></thead>
          <tbody>
            ${EVENTS.slice(0, 6).map((e) => `
              <tr>
                <td><strong>${e.name}</strong></td>
                <td class="text-success"><strong>${e.bestBuy.split('—')[0].trim()}</strong></td>
                <td class="text-danger">${e.skip.split(',')[0]}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Detailed Event Cards -->
    <h2 class="section-title"><span class="st-text">Detailed Event Strategies</span> <small>${EVENTS.length} EVENTS</small></h2>
    <div class="stack">
      ${EVENTS.map((e) => `
        <article class="card">
          <div class="row-between">
            <div>
              <span class="badge badge-ur">${e.badge}</span>
              <h3 style="margin:5px 0 2px;font-size:1.08rem;">${e.name}</h3>
              <div class="text-xs text-muted">${e.cadence}</div>
            </div>
          </div>
          <div class="grid-2 grid-stack-xs mt-12">
            <div class="card-subtle" style="border-top:3px solid var(--success);">
              <div class="text-xs text-success" style="font-weight:800;">#1 BEST BUY</div>
              <div class="text-xs mt-8"><strong>${e.bestBuy}</strong></div>
              <div class="text-xs text-muted mt-8"><strong>#2:</strong> ${e.secondBuy}</div>
            </div>
            <div class="card-subtle" style="border-top:3px solid var(--danger);">
              <div class="text-xs text-danger" style="font-weight:800;">AVOID / TRAP</div>
              <div class="text-xs text-muted mt-8">${e.skip}</div>
            </div>
          </div>
          <div class="card-subtle mt-8" style="border-left:3px solid var(--accent);">
            <span class="text-xs"><strong>Strategy:</strong> ${e.strategy}</span>
          </div>
        </article>
      `).join('')}
    </div>

    <!-- Visual VS Duel 4-Week Rankings & 6-Day Overlord Icon Matrix -->
    <h2 class="section-title"><span class="st-text">VS Duel 4-Week League Strategy &amp; 6-Day Matrix</span></h2>
    <div class="grid-2 grid-stack-xs">
      <article class="card">
        <span class="badge badge-ur">4-WEEK LEAGUE MATH</span>
        <h3 style="margin:6px 0 6px;font-size:1.02rem;">VS Duel Rankings (W-L-W-L Strategy)</h3>
        <p class="text-xs text-muted mt-0">2+ wins keep your alliance safe from demotion. Aim for <strong>W-L-W-L (Rank 7)</strong> or <strong>L-W-L-W (Rank 10)</strong> to alternate push weeks &amp; save weeks!</p>
        <img src="assets/img/guides/vs-duel-rankings.jpg" alt="VS Duel 4-Week Rankings Chart" style="width:100%;border-radius:12px;margin-top:8px;" loading="lazy" />
        <div class="dl-bar">
          <a class="btn btn-primary btn-sm" href="assets/img/guides/vs-duel-rankings.jpg" download="s1821-vs-duel-rankings.jpg" style="text-decoration:none;">${ico.download} Download JPEG</a>
        </div>
      </article>

      <article class="card">
        <span class="badge badge-success">INCLUDES FRIDAY OVERLORD</span>
        <h3 style="margin:6px 0 6px;font-size:1.02rem;">6-Day VS Duel Full Icon Matrix</h3>
        <p class="text-xs text-muted mt-0">Exact scoring items every day — note that <strong>Overlord Shards, Guidebooks, Certificates, Bond Badges &amp; Skill Badges</strong> score big on <strong>Friday (Day 5)</strong>!</p>
        <img src="assets/img/guides/vs-6day-matrix.jpg" alt="VS Duel 6-Day Matrix" style="width:100%;border-radius:12px;margin-top:8px;" loading="lazy" />
        <div class="dl-bar">
          <a class="btn btn-primary btn-sm" href="assets/img/guides/vs-6day-matrix.jpg" download="s1821-vs-6day-matrix.jpg" style="text-decoration:none;">${ico.download} Download JPEG</a>
        </div>
      </article>
    </div>
  `;
};
