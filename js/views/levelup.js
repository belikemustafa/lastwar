window.LW = window.LW || {};
window.LW.views = window.LW.views || {};

window.LW.views.levelup = function (container) {
  const schedule = window.LW.data.VS_SCHEDULE;
  const hqPath = window.LW.data.HQ_RUSH_PATH;
  const mistakes = window.LW.data.TOP_MISTAKES;
  const shops = window.LW.data.SHOP_PRIORITY;

  const todayIdx = new Date().getDay();
  let selectedDayIdx = todayIdx;

  function renderDayDetail() {
    const d = schedule.find((x) => x.dayIndex === selectedDayIdx) || schedule[0];
    const box = container.querySelector('#vsDayDetail');
    box.innerHTML = `
      <div class="row-between">
        <div>
          <strong style="font-size:1.05rem;">${d.day} — ${d.theme}</strong>
          ${d.dayIndex === todayIdx ? '<span class="badge badge-success" style="margin-left:6px;">TODAY</span>' : ''}
        </div>
        <span class="badge badge-ur">${d.vp}</span>
      </div>

      <div class="grid-2 mt-12">
        <div class="card-subtle" style="border-top:3px solid var(--success);">
          <strong class="text-xs text-success">✅ SPEND / DO TODAY</strong>
          <ul class="text-xs text-muted" style="padding-left:15px;margin:7px 0 0;">
            ${d.spend.map((s) => `<li style="margin-bottom:4px;">${s}</li>`).join('')}
          </ul>
        </div>
        <div class="card-subtle" style="border-top:3px solid var(--danger);">
          <strong class="text-xs text-danger">🛑 HOARD / SAVE</strong>
          <ul class="text-xs text-muted" style="padding-left:15px;margin:7px 0 0;">
            ${d.hoard.map((h) => `<li style="margin-bottom:4px;">${h}</li>`).join('')}
          </ul>
        </div>
      </div>

      <div class="card-subtle mt-8" style="border-left:3px solid var(--accent);">
        <span class="text-xs"><strong>🔥 Arms Race Double-Dip:</strong> ${d.armsRaceTip}</span>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="page-head">
      <h1>Fast Level-Up & Upgrade Priority</h1>
      <p>Grow twice as fast without spending extra — master the VS Duel calendar, HQ Rush blueprint, Arms Race double-dips & smart store spending.</p>
    </div>

    <!-- Interactive 7-Day VS Calendar -->
    <div class="card">
      <div class="row-between" style="margin-bottom:10px;">
        <strong>📅 Interactive VS Alliance Duel Calendar</strong>
        <span class="text-xs text-accent">Tap any day</span>
      </div>
      <div class="filter-bar" id="vsDayBar" style="margin-bottom:12px;">
        ${schedule.map((d) => `
          <button class="chip ${d.dayIndex === selectedDayIdx ? 'active' : ''}" data-day="${d.dayIndex}">
            ${d.day.slice(0, 3)}${d.dayIndex === todayIdx ? ' •' : ''}
          </button>
        `).join('')}
      </div>
      <div id="vsDayDetail"></div>
    </div>

    <!-- HQ Rush Blueprint -->
    <h2 class="section-title">HQ Rush Blueprint (HQ 15 → 35)</h2>
    <div class="stack">
      ${hqPath.map((step) => `
        <div class="card-flat">
          <div class="row-between">
            <strong class="text-accent">${step.hq}</strong>
            <span class="badge badge-muted">Rush Prerequisites Only</span>
          </div>
          <div class="text-xs mt-8"><strong>Required Buildings:</strong> <span class="text-muted">${step.reqs}</span></div>
          <div class="text-xs mt-8"><strong>Why It Matters:</strong> <span class="text-muted">${step.goal}</span></div>
        </div>
      `).join('')}
    </div>

    <!-- Shop Buying Priority -->
    <h2 class="section-title">Store Buying Priority (F2P & Low Spender)</h2>
    <div class="card">
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Shop</th>
              <th>Must Buy</th>
              <th>Skip</th>
            </tr>
          </thead>
          <tbody>
            ${shops.map((s) => `
              <tr>
                <td><strong>${s.shop}</strong></td>
                <td class="text-success">${s.buy.join(' • ')}</td>
                <td class="text-muted">${s.skip}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Top 8 Mistakes -->
    <h2 class="section-title">Top 8 Mistakes That Kill Your Growth</h2>
    <div class="stack">
      ${mistakes.map((m, i) => `
        <details class="accordion" ${i < 2 ? 'open' : ''}>
          <summary><span>❌ ${i + 1}. ${m.title}</span></summary>
          <div class="accordion-body text-sm text-muted">
            <strong class="text-success">Fix:</strong> ${m.fix}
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
