window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.levelup = function (container) {
  const schedule = window.LW.data.VS_SCHEDULE;
  const hqPath = window.LW.data.HQ_RUSH_PATH;
  const mistakes = window.LW.data.TOP_MISTAKES;
  const shops = window.LW.data.SHOP_PRIORITY;

  // Synced to Server #1821 Time (UTC-2)!
  const st = window.LW.getServerTime();
  let selectedDayIdx = st.dayIndex;

  function renderDayDetail() {
    const d = schedule.find((x) => x.dayIndex === selectedDayIdx) || schedule[0];
    const box = container.querySelector('#vsDayDetail');
    box.innerHTML = `
      <div class="row-between">
        <div>
          <strong style="font-family:var(--font-display);font-size:1.08rem;text-transform:uppercase;">${d.day} — ${d.theme}</strong>
          ${d.dayIndex === st.dayIndex ? '<span class="badge badge-success" style="margin-left:6px;">ACTIVE (S1821)</span>' : ''}
        </div>
        <span class="badge badge-ur mono">${d.vp}</span>
      </div>

      <div class="grid-2 grid-stack-xs mt-12">
        <div class="card-subtle" style="border-top:2px solid var(--success);">
          <strong class="text-xs text-success" style="font-family:var(--font-display);letter-spacing:0.05em;">SPEND / EXECUTE TODAY</strong>
          <ul class="text-xs text-muted" style="padding-left:15px;margin:7px 0 0;">
            ${d.spend.map((s) => `<li style="margin-bottom:4px;">${s}</li>`).join('')}
          </ul>
        </div>
        <div class="card-subtle" style="border-top:2px solid var(--danger);">
          <strong class="text-xs text-danger" style="font-family:var(--font-display);letter-spacing:0.05em;">HOARD / HOLD FOR LATER</strong>
          <ul class="text-xs text-muted" style="padding-left:15px;margin:7px 0 0;">
            ${d.hoard.map((h) => `<li style="margin-bottom:4px;">${h}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="card-subtle mt-8" style="border-left:3px solid var(--gold);">
        <span class="text-xs"><strong>Arms Race Double-Dip:</strong> ${d.armsRaceTip}</span>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="page-head">
      <span class="eyebrow">ACCELERATED PROGRESSION • SERVER #1821</span>
      <h1>Fast Level-Up &amp; Upgrade Priority</h1>
      <p>Master the Server #1821 VS Alliance Duel calendar (synced to UTC-2), HQ Rush prerequisites, and store buying rules.</p>
    </div>

    <div class="card">
      <div class="row-between" style="margin-bottom:10px;">
        <strong style="font-family:var(--font-display);text-transform:uppercase;">VS Alliance Duel 7-Day Planner</strong>
        <span class="text-xs text-accent mono">SYNCED TO S1821 TIME</span>
      </div>
      <div class="filter-bar" id="vsDayBar" style="margin-bottom:12px;">
        ${schedule.map((d) => `
          <button class="chip ${d.dayIndex === selectedDayIdx ? 'active' : ''}" data-day="${d.dayIndex}">
            ${d.day.slice(0, 3)}${d.dayIndex === st.dayIndex ? ' •' : ''}
          </button>
        `).join('')}
      </div>
      <div id="vsDayDetail"></div>
    </div>

    <h2 class="section-title"><span class="st-text">HQ Rush Blueprint (HQ 15 → 35)</span></h2>
    <div class="stack">
      ${hqPath.map((step) => `
        <div class="card-flat">
          <div class="row-between">
            <strong class="text-accent mono">${step.hq}</strong>
            <span class="badge badge-muted">Prerequisites Only</span>
          </div>
          <div class="text-xs mt-8"><strong>Required Buildings:</strong> <span class="text-muted">${step.reqs}</span></div>
          <div class="text-xs mt-8"><strong>Milestone Payoff:</strong> <span class="text-muted">${step.goal}</span></div>
        </div>
      `).join('')}
    </div>

    <h2 class="section-title"><span class="st-text">Store Buying Priority</span></h2>
    <div class="card">
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Shop</th>
              <th>Priority Buy</th>
              <th>Skip</th>
            </tr>
          </thead>
          <tbody>
            ${shops.map((s) => `
              <tr>
                <td><strong style="font-family:var(--font-display);text-transform:uppercase;">${s.shop}</strong></td>
                <td class="text-success">${s.buy.join(' • ')}</td>
                <td class="text-muted">${s.skip}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <h2 class="section-title"><span class="st-text">Top 8 Mistakes That Stall Growth</span></h2>
    <div class="stack">
      ${mistakes.map((m, i) => `
        <details class="accordion" ${i < 2 ? 'open' : ''}>
          <summary><span>0${i + 1} • ${m.title}</span></summary>
          <div class="accordion-body text-sm text-muted">
            <strong class="text-success">Optimal Fix:</strong> ${m.fix}
          </div>
        </details>
      `).join('')}
    </div>
  `;

  const bar = container.querySelector('#vsDayBar');
  bar.querySelectorAll('.chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      bar.querySelectorAll('.chip').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedDayIdx = Number(btn.dataset.day);
      renderDayDetail();
    });
  });

  renderDayDetail();
};
