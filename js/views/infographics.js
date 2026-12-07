window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.infographics = function (container) {
  const ico = window.LW.icons;
  let activeCat = 'all';

  // High-Craft Detailed Pro Visual Infographics (Full HD JPEG Downloads for Server #1821!)
  const PHOTO_CHARTS = [
    {
      id: 'decorations-pro',
      cat: 'powerups',
      badge: 'DECORATIONS TIER LIST',
      title: 'UR Decorations Priority Guide (Lv 3 Rule)',
      subtitle: 'Damage Reduction → Critical Damage % → Skill Damage % → Avoid Low Priority',
      img: 'assets/img/guides/decorations-guide.jpg',
      file: 's1821-decorations-guide.jpg'
    },
    {
      id: 'gear-pip-board',
      cat: 'basic',
      badge: 'MYTHIC GEAR ORDER',
      title: '5-Hero Squad Gear & Blueprint Star-Pip Board',
      subtitle: 'Exact Lv.40 Gold vs Mythic Red Star-Pip Order for Carries & Defenders',
      img: 'assets/img/guides/gear-upgrade-board.jpg',
      file: 's1821-squad-gear-board.jpg'
    },
    {
      id: 's7-engineer-tree',
      cat: 'professions',
      badge: 'PROFESSION TREE',
      title: 'S7 Engineer Skill Tree (Green = Max, Red = 0)',
      subtitle: 'Exact Lv 1–100 skill points for fastest growth, tech & construction discounts',
      img: 'assets/img/guides/prof-engineer.jpg',
      file: 's1821-engineer-skill-tree.jpg'
    },
    {
      id: 's7-warleader-tree',
      cat: 'professions',
      badge: 'PROFESSION TREE',
      title: 'S7 War Leader Skill Tree (PvP / Capitol War)',
      subtitle: 'Exact Lv 1–100 combat skill points for rallies, march size & troop survival',
      img: 'assets/img/guides/prof-warleader.jpg',
      file: 's1821-warleader-skill-tree.jpg'
    },
    {
      id: 'survivor-hub-comp',
      cat: 'basic',
      badge: 'SURVIVOR MATH',
      title: 'Alliance Support Hub: Help Time vs Help Count',
      subtitle: 'Amanda + Emily + Michael saves 180 min (3h) vs 93m20s — almost 2× faster!',
      img: 'assets/img/guides/survivor-alliance-hub.jpg',
      file: 's1821-survivor-alliance-hub.jpg'
    },
    {
      id: 'drone-circuit-pro',
      cat: 'powerups',
      badge: 'TACTICAL DRONE',
      title: 'Tactical Drone 4-Chip Diamond Circuit Setup',
      subtitle: 'Top Attack • Center Initial Move • Left Interference • Right Defense',
      img: 'assets/img/guides/drone-tactics-board.jpg',
      file: 's1821-drone-tactics-board.jpg'
    },
    {
      id: 'vs-6day-pro',
      cat: 'events',
      badge: 'VS ALLIANCE DUEL',
      title: '6-Day VS Duel Full Icon Matrix (With Overlord)',
      subtitle: 'Every scoring item Mon–Sat including Friday Overlord Shards, Books & Badges',
      img: 'assets/img/guides/vs-6day-matrix.jpg',
      file: 's1821-vs-6day-matrix.jpg'
    },
    {
      id: 'vs-4week-rankings',
      cat: 'events',
      badge: 'VS LEAGUE STRATEGY',
      title: 'VS Duel 4-Week W/L League Rankings Chart',
      subtitle: 'Promotion (Rank 1–2) • Safe Save-Week Cycle (W-L-W-L Rank 7 / L-W-L-W Rank 10)',
      img: 'assets/img/guides/vs-duel-rankings.jpg',
      file: 's1821-vs-duel-rankings.jpg'
    }
  ];

  // Rich Structured Vector Infographics (4x HD JPEG export)
  const SVG_CHARTS = [
    {
      id: 'event-shops-svg',
      cat: 'events',
      badge: 'EVENT SHOPS',
      file: 's1821-event-shop-priority',
      title: 'EVENT SHOP #1 BEST BUYS MATRIX',
      subtitle: 'Glittering Market • Black Market • Total Mobilization • Bounty Hunter • Ammo Bonanza',
      svg: `
        <svg viewBox="0 0 460 244" xmlns="http://www.w3.org/2000/svg">
          <rect width="460" height="244" rx="10" fill="#141a2b"/>
          <rect x="10" y="10" width="440" height="28" rx="6" fill="#232c47"/>
          <text x="22" y="28" fill="#ffd166" font-size="9.5" font-weight="900">EVENT SHOP</text>
          <text x="155" y="28" fill="#4ade80" font-size="9.5" font-weight="900">#1 MUST BUY</text>
          <text x="330" y="28" fill="#fb7185" font-size="9.5" font-weight="900">HARD SKIP</text>
          ${[
            { e: 'Glittering Market', b: 'Mythic Blueprints (60c/500d)', s: 'Base Skins / RSS' },
            { e: 'Black Market', b: 'EW Shard Choice Chests', s: 'Full-Price Speedups' },
            { e: 'Total Mobilization', b: 'Skill Chips / Lv5 Drone Box', s: 'Basic RSS Packs' },
            { e: 'Bounty Hunter', b: 'Drone Chests / Overlord', s: 'Purple Gear Boxes' },
            { e: 'Ammo Bonanza', b: 'Hoard 680+ → Mythic BP', s: 'Halfway Spending' },
            { e: 'Honor Store', b: '100% UR Gear Blueprints', s: 'Everything Else!' }
          ].map((r, i) => {
            const y = 46 + i * 31;
            return `
              <rect x="10" y="${y}" width="440" height="26" rx="5" fill="${i % 2 === 0 ? '#1b2338' : '#161d30'}"/>
              <text x="22" y="${y + 17}" fill="#ffffff" font-size="9.2" font-weight="800">${r.e}</text>
              <text x="155" y="${y + 17}" fill="#4ade80" font-size="9" font-weight="800">${r.b}</text>
              <text x="330" y="${y + 17}" fill="#fca5a5" font-size="8.6">${r.s}</text>
            `;
          }).join('')}
        </svg>`
    },
    {
      id: 'gorilla-pro-svg',
      cat: 'powerups',
      badge: 'OVERLORD GORILLA',
      file: 's1821-overlord-gorilla-guide',
      title: 'OVERLORD GORILLA COMPLETE BUILD',
      subtitle: 'Rookie Partner I Costs • Exact Skill Badge Priority • Bond Ranks',
      svg: `
        <svg viewBox="0 0 460 242" xmlns="http://www.w3.org/2000/svg">
          <rect width="460" height="242" rx="10" fill="#141a2b"/>
          <rect x="12" y="12" width="436" height="70" rx="8" fill="#1d253d" stroke="#f59e0b" stroke-width="1.5"/>
          <text x="230" y="30" fill="#ffd166" font-size="10" font-weight="900" text-anchor="middle">ROOKIE PARTNER I DEPLOY GATE (ALL 3 LINES TO LV 100 EVENLY)</text>
          <rect x="24" y="40" width="128" height="32" rx="6" fill="#0f1524" stroke="#38bdf8"/>
          <text x="88" y="54" fill="#38bdf8" font-size="10" font-weight="900" text-anchor="middle">300,000</text>
          <text x="88" y="66" fill="#94a3b8" font-size="7.8" text-anchor="middle">GUIDEBOOKS</text>
          <rect x="166" y="40" width="128" height="32" rx="6" fill="#0f1524" stroke="#2ecc71"/>
          <text x="230" y="54" fill="#4ade80" font-size="10" font-weight="900" text-anchor="middle">1,800</text>
          <text x="230" y="66" fill="#94a3b8" font-size="7.8" text-anchor="middle">CERTIFICATES</text>
          <rect x="308" y="40" width="128" height="32" rx="6" fill="#0f1524" stroke="#f43f5e"/>
          <text x="372" y="54" fill="#fb7185" font-size="10" font-weight="900" text-anchor="middle">24 BOND BADGES</text>
          <text x="372" y="66" fill="#ffd166" font-size="7.8" font-weight="700" text-anchor="middle">BUY EVERY SHOP!</text>

          <text x="230" y="102" fill="#ffffff" font-size="10" font-weight="900" text-anchor="middle">OVERLORD SKILL BADGE ORDER (#1 → #4)</text>
          ${[
            { n: '#1', t: 'BRUTAL ROAR', s: 'Enemy Debuff', c: '#f59e0b', x: 12 },
            { n: '#2', t: 'OVERLORD ARMOR', s: 'Dmg Reduction', c: '#2ecc71', x: 123 },
            { n: '#3', t: 'FURIOUS HUNT', s: 'Attack Scaling', c: '#38bdf8', x: 234 },
            { n: '#4', t: 'RIOT SHOT', s: 'Upgrade Last', c: '#64748b', x: 345 }
          ].map((k) => `
            <rect x="${k.x}" y="112" width="103" height="74" rx="8" fill="#1d253d" stroke="${k.c}" stroke-width="1.8"/>
            <circle cx="${k.x + 19}" cy="130" r="10" fill="${k.c}"/>
            <text x="${k.x + 19}" y="134" fill="#0b0f17" font-size="8.5" font-weight="900" text-anchor="middle">${k.n}</text>
            <text x="${k.x + 51}" y="156" fill="#ffffff" font-size="8.5" font-weight="900" text-anchor="middle">${k.t}</text>
            <text x="${k.x + 51}" y="173" fill="#94a3b8" font-size="8" text-anchor="middle">${k.s}</text>
          `).join('')}

          <rect x="12" y="198" width="436" height="32" rx="7" fill="#102a1d" stroke="#2ecc71"/>
          <text x="230" y="218" fill="#a7f3d0" font-size="9" font-weight="800" text-anchor="middle">LV 51 AUTO: EXPERT OVERLORD • SPEND ALL OVERLORD MATS ON FRIDAY VS!</text>
        </svg>`
    },
    {
      id: 's1-s7-awaken',
      cat: 'seasons',
      badge: 'SEASONS 1–7',
      file: 's1821-seasons-1-7-roadmap',
      title: 'SEASONS 1–7 UR PROMOS & AWAKENINGS',
      subtitle: 'S1–S5 SSR→UR Promotions • S6 Carry Awakenings • S7 Defender Awakenings',
      svg: `
        <svg viewBox="0 0 460 156" xmlns="http://www.w3.org/2000/svg">
          <rect width="460" height="156" rx="10" fill="#141a2b"/>
          <line x1="28" y1="62" x2="432" y2="62" stroke="#2c3a52" stroke-width="5"/>
          ${[
            { s: 'S1', n: 'Mason', t: 'UR Promo', c: '#ef4444' },
            { s: 'S2', n: 'Violet', t: '+ Gorilla', c: '#38bdf8' },
            { s: 'S3', n: 'Scarlett', t: 'UR Promo', c: '#eab308' },
            { s: 'S4', n: 'Sarah', t: '+ Cards', c: '#a855f7' },
            { s: 'S5', n: 'Venom', t: 'UR Promo', c: '#f97316' },
            { s: 'S6', n: 'Kim/DVA/T', t: 'AWAKEN', c: '#10b981' },
            { s: 'S7', n: 'Mur/Car/M', t: 'AWAKEN', c: '#facc15' }
          ].map((item, i) => {
            const x = 36 + i * 64.5;
            return `
              <circle cx="${x}" cy="62" r="16" fill="#0f1524" stroke="${item.c}" stroke-width="3"/>
              <text x="${x}" y="66" fill="${item.c}" font-size="9.5" font-weight="900" text-anchor="middle">${item.s}</text>
              <text x="${x}" y="98" fill="#ffffff" font-size="8.8" font-weight="900" text-anchor="middle">${item.n}</text>
              <text x="${x}" y="114" fill="#94a3b8" font-size="7.8" text-anchor="middle">${item.t}</text>
            `;
          }).join('')}
          <text x="230" y="142" fill="#fdba74" font-size="8.8" font-weight="800" text-anchor="middle">EW LV 20 (+7.5% CLASS STATS) REQUIRED BEFORE S6/S7 HERO AWAKENING</text>
        </svg>`
    }
  ];

  function renderGrid() {
    const out = container.querySelector('#infographicGrid');
    const photos = activeCat === 'all' ? PHOTO_CHARTS : PHOTO_CHARTS.filter((g) => g.cat === activeCat);
    const svgs = activeCat === 'all' ? SVG_CHARTS : SVG_CHARTS.filter((g) => g.cat === activeCat);

    out.innerHTML = `
      ${photos.map((g) => `
        <article class="card">
          <div style="margin-bottom:8px;">
            <span class="badge badge-ur">${g.badge}</span>
            <h3 style="margin:5px 0 2px;font-size:1.06rem;">${g.title}</h3>
            <div class="text-xs text-muted">${g.subtitle}</div>
          </div>
          <div style="border-radius:14px;overflow:hidden;border:1px solid var(--line-strong);background:#121624;">
            <img src="${g.img}" alt="${g.title}" style="width:100%;height:auto;display:block;" loading="lazy" />
          </div>
          <div class="dl-bar">
            <span class="text-xs text-dim mono">PRO DETAILED CHART • JPEG</span>
            <a class="btn btn-primary btn-sm" href="${g.img}" download="${g.file}" style="text-decoration:none;">${ico.download} Download JPEG</a>
          </div>
        </article>
      `).join('')}

      ${svgs.map((g) => `
        <article class="card">
          <div style="margin-bottom:8px;">
            <span class="badge badge-success">${g.badge}</span>
            <h3 style="margin:5px 0 2px;font-size:1.06rem;">${g.title}</h3>
            <div class="text-xs text-muted">${g.subtitle}</div>
          </div>
          <div class="svg-frame" data-svg-wrap="${g.id}">${g.svg}</div>
          <div class="dl-bar">
            <span class="text-xs text-dim mono">4X HD JPEG • SERVER #1821</span>
            <button class="btn btn-primary btn-sm" data-dl-jpg="${g.id}">${ico.download} Download JPEG</button>
          </div>
        </article>
      `).join('')}
    `;

    out.querySelectorAll('[data-dl-jpg]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const g = SVG_CHARTS.find((x) => x.id === btn.dataset.dlJpg);
        const svgEl = out.querySelector(`[data-svg-wrap="${g.id}"] svg`);
        if (g && svgEl) window.LW.exporter.downloadJpg(svgEl, g.file, g.title, g.subtitle);
      });
    });
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">PRO VISUAL GUIDES • HD JPEG VAULT</span>
      <h1>Detailed Infographics (JPEG)</h1>
      <p>Full-detail community-grade visual charts — Decorations, Gear Star-Pips, S7 Engineer &amp; War Leader Trees, Survivor Math, Drone Circuit, VS 6-Day &amp; 4-Week Charts, and Event Shops.</p>
    </div>

    <div class="filter-bar" id="infoFilterBar" style="margin-bottom:14px;">
      <button class="chip active" data-cat="all">All (${PHOTO_CHARTS.length + SVG_CHARTS.length})</button>
      <button class="chip" data-cat="basic">Gear &amp; Survivors</button>
      <button class="chip" data-cat="professions">Engineer &amp; War Leader</button>
      <button class="chip" data-cat="powerups">Decos, Drone &amp; Gorilla</button>
      <button class="chip" data-cat="events">VS &amp; Event Shops</button>
      <button class="chip" data-cat="seasons">Seasons 1–7</button>
    </div>

    <div class="stack" id="infographicGrid"></div>
  `;

  const bar = container.querySelector('#infoFilterBar');
  bar.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.dataset.cat;
      renderGrid();
    });
  });

  renderGrid();
};
