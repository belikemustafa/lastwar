window.LW = window.LW || {};

// Unified crisp tactical SVG icon set (replaces emoji clutter)
window.LW.icons = {
  hub: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/></svg>',
  heroes: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l7 3.5v5.5c0 4.8-3 8.8-7 10.5-4-1.7-7-5.7-7-10.5V5.5L12 2z"/><path d="M12 7v8M8.5 11h7"/></svg>',
  formations: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="7" height="7" rx="1.5"/><rect x="14" y="4" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="5" height="6" rx="1.2"/><rect x="9.5" y="14" width="5" height="6" rx="1.2"/><rect x="16" y="14" width="5" height="6" rx="1.2"/></svg>',
  advisor: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3"/></svg>',
  battle: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5L3 6V3h3l11.5 11.5"/><path d="M13 19l6-6"/><path d="M16 16l4 4"/><path d="M19 21l2-2"/><path d="M9.5 17.5L21 6V3h-3L6.5 14.5"/><path d="M11 19l-6-6"/><path d="M8 16l-4 4"/></svg>',
  powerups: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  infographics: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  desert: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/></svg>',
  seasons: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18"/></svg>',
  levelup: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
  download: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
  tank: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15h16l1 3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2l1-3z"/><path d="M7 15l1.5-5h7L17 15"/><path d="M15 10h6"/><circle cx="7" cy="17.5" r="0.8" fill="currentColor"/><circle cx="12" cy="17.5" r="0.8" fill="currentColor"/><circle cx="17" cy="17.5" r="0.8" fill="currentColor"/></svg>',
  aircraft: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.5 7.5L22 12l-7.5 2.5L13 21l-1-1.5L11 21l-1.5-6.5L2 12l7.5-2.5L12 2z"/></svg>',
  missile: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 5c-4 0-8 2-11 5l-3 3 4 4 3-3c3-3 5-7 5-11z"/><path d="M9 10l5 5"/><path d="M5 19l-2 2"/><path d="M14 5l5 5"/></svg>',
  search: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
  more: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  star: '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  check: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  alert: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>'
};

window.LW.typeIcon = function (type) {
  if (type === 'Tank') return window.LW.icons.tank;
  if (type === 'Aircraft') return window.LW.icons.aircraft;
  return window.LW.icons.missile;
};

// Last War Server Time (Apocalypse Time = UTC-2)
window.LW.getServerTime = function () {
  const nowUtcMs = Date.now();
  const stDate = new Date(nowUtcMs - 2 * 3600 * 1000);

  const hh = stDate.getUTCHours();
  const mm = stDate.getUTCMinutes();
  const ss = stDate.getUTCSeconds();
  const dayIndex = stDate.getUTCDay(); // 0=Sun..6=Sat
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const fullDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  const pad = (n) => String(n).padStart(2, '0');
  const timeStr = `${pad(hh)}:${pad(mm)}:${pad(ss)}`;

  // Time remaining until 00:00 Server Time (Daily Reset)
  const secsSinceMidnight = hh * 3600 + mm * 60 + ss;
  const resetRem = 86400 - secsSinceMidnight;
  const rH = Math.floor(resetRem / 3600);
  const rM = Math.floor((resetRem % 3600) / 60);
  const rS = resetRem % 60;
  const resetStr = `${pad(rH)}h ${pad(rM)}m ${pad(rS)}s`;

  // 4-hour Arms Race block (00, 04, 08, 12, 16, 20 ST — exact 6-block rotation)
  const blockIdx = Math.floor(hh / 4);
  const blockSchedule = [
    { label: 'Hero Advancement', short: 'Hero', time: '00:00' },
    { label: 'Base Building', short: 'Build', time: '04:00' },
    { label: 'Unit Progression', short: 'Units', time: '08:00' },
    { label: 'Tech Research', short: 'Tech', time: '12:00' },
    { label: 'Drone Boost', short: 'Drone', time: '16:00' },
    { label: 'Hero Advancement', short: 'Hero', time: '20:00' }
  ];
  const blockElapsed = secsSinceMidnight - (blockIdx * 4 * 3600);
  const blockPct = Math.min(100, Math.round((blockElapsed / (4 * 3600)) * 100));
  const nextBlockSecs = ((blockIdx + 1) * 4 * 3600) - secsSinceMidnight;
  const aH = Math.floor(nextBlockSecs / 3600);
  const aM = Math.floor((nextBlockSecs % 3600) / 60);
  const aS = nextBlockSecs % 60;
  const armsRaceRem = `${pad(aH)}h ${pad(aM)}m ${pad(aS)}s`;

  // Local time equivalent of 00:00 ST (= 02:00 UTC)
  const nextResetLocal = new Date(Date.now() + resetRem * 1000);
  const localResetStr = nextResetLocal.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  return {
    timeStr,
    dayShort: days[dayIndex],
    dayFull: fullDays[dayIndex],
    dayIndex,
    resetStr,
    localResetStr,
    armsRaceBlock: blockSchedule[blockIdx].label,
    armsRaceIdx: blockIdx,
    armsRacePct: blockPct,
    armsRaceSchedule: blockSchedule,
    armsRaceRem
  };
};
