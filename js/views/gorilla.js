window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.gorilla = function (container) {
  const g = window.LW.data.GORILLA;

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">SEASON 2+ COMBAT COMPANION</span>
      <h1>Overlord Gorilla Guide</h1>
      <p>Complete training roadmap, exact Rookie Partner I material cost, Bond Badge strategy, and strict Skill Badge upgrade order.</p>
    </div>

    <!-- Hero Spotlight Card with Gorilla Artwork -->
    <div class="card" style="border-color:rgba(240,180,41,0.45);">
      <div class="gorilla-hero-row">
        <img src="${g.image}" alt="Overlord Gorilla" class="gorilla-portrait" loading="eager" />
        <div style="flex:1;min-width:0;">
          <div class="row-wrap" style="gap:6px;margin-bottom:6px;">
            <span class="badge badge-ur">OVERLORD</span>
            <span class="badge badge-success">SQUAD 1 COMPANION</span>
          </div>
          <h2 style="margin:0 0 4px;font-family:var(--font-display);font-size:1.35rem;text-transform:uppercase;">${g.name}</h2>
          <p class="text-xs text-muted mt-0 mb-0">${g.subtitle}</p>
          <div class="grid-2 mt-12">
            <div class="card-subtle">
              <div class="tele-label">Unlock Timing</div>
              <div class="tele-val" style="font-size:0.76rem;">Late Season 2</div>
            </div>
            <div class="card-subtle">
              <div class="tele-label">Deploy Gate</div>
              <div class="tele-val text-accent" style="font-size:0.76rem;">Rookie Partner I</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Skill Upgrade Priority (With Artwork Photos) -->
    <h2 class="section-title"><span class="st-text">Skill Upgrade Priority</span> <small>STRICT BADGE ORDER</small></h2>
    <div class="stack">
      ${g.skills.map((sk) => `
        <div class="card-flat skill-art-card" style="border-left:3px solid ${sk.priority === 1 ? 'var(--gold)' : sk.priority === 2 ? 'var(--success)' : sk.priority === 3 ? 'var(--info)' : 'var(--line-strong)'};">
          <img src="${sk.icon}" alt="${sk.name}" class="skill-thumb" loading="lazy" />
          <div style="flex:1;min-width:0;">
            <div class="row-between">
              <strong style="font-family:var(--font-display);font-size:0.98rem;text-transform:uppercase;">${sk.name}</strong>
              <span class="badge ${sk.priority === 1 ? 'badge-ur' : sk.priority === 2 ? 'badge-success' : 'badge-muted'}">${sk.tag}</span>
            </div>
            <div class="text-xs text-accent" style="margin-top:2px;">${sk.type}</div>
            <p class="text-xs text-muted mt-8 mb-0">${sk.desc}</p>
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Training Lines & Material Costs -->
    <h2 class="section-title"><span class="st-text">Rookie Partner I Training Requirements</span></h2>
    <div class="card">
      <p class="text-xs text-muted mt-0">Train all 3 lines <strong>EVENLY to Level 100</strong> to unlock Squad 1 deployment (+1.5M–2.5M instant squad power).</p>
      <div class="grid-3" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;">
        ${g.trainingLines.map((t) => `
          <div class="card-subtle" style="border-top:2px solid var(--gold);">
            <strong class="text-xs" style="font-family:var(--font-display);text-transform:uppercase;display:block;">${t.name}</strong>
            <div class="text-accent mono" style="font-size:0.85rem;font-weight:800;margin:4px 0;">${t.target}</div>
            <div class="text-xs text-muted">${t.rule}</div>
          </div>
        `).join('')}
      </div>

      <div class="table-wrap mt-12">
        <table class="data-table">
          <thead>
            <tr>
              <th>Material</th>
              <th>Deploy Cost</th>
              <th>Where to Farm</th>
            </tr>
          </thead>
          <tbody>
            ${g.deployRequirements.map((r) => `
              <tr>
                <td><strong>${r.item}</strong></td>
                <td class="text-accent mono"><strong>${r.qty}</strong></td>
                <td class="text-muted">${r.source}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Bond Promotion Ladder -->
    <h2 class="section-title"><span class="st-text">Bond Rank Ladder</span> <small>BUY EVERY BOND BADGE</small></h2>
    <div class="card">
      <div class="stack" style="gap:7px;">
        ${g.bondTiers.map((b, i) => `
          <div class="card-subtle row-between" style="${i === 1 ? 'border-color:var(--gold);' : ''}">
            <div>
              <strong style="font-family:var(--font-display);text-transform:uppercase;font-size:0.88rem;">${i + 1}. ${b.tier}</strong>
              <div class="text-xs text-muted">${b.note}</div>
            </div>
            <span class="badge ${i === 1 ? 'badge-ur' : 'badge-muted'}">${b.status}</span>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Pro Rules -->
    <h2 class="section-title"><span class="st-text">Golden Gorilla Rules</span></h2>
    <div class="card">
      <div class="stack" style="gap:7px;">
        ${g.proRules.map((r, i) => `<div class="card-subtle text-xs"><strong class="text-accent mono">0${i + 1}</strong> — ${r}</div>`).join('')}
      </div>
    </div>
  `;
};
