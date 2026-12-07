window.LW = window.LW || {};

// High-resolution client-side JPEG (primary) & PNG/SVG exporter for Server #1821 Infographics
window.LW.exporter = {
  buildExportSvg(svgEl, title, subtitle) {
    const vb = (svgEl.getAttribute('viewBox') || '0 0 440 240').split(/\s+/).map(Number);
    const w = vb[2] || 440;
    const h = vb[3] || 240;

    const padX = 22;
    const headerH = 54;
    const footerH = 30;
    const outW = w + padX * 2;
    const outH = h + headerH + footerH + 14;

    const inner = svgEl.innerHTML;
    const safeTitle = String(title || 'Last War Tactical Graphic').replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const safeSub = String(subtitle || 'Warzone #1821 Quick Guide').replace(/&/g, '&amp;').replace(/</g, '&lt;');

    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${outW * 4}" height="${outH * 4}" viewBox="0 0 ${outW} ${outH}">
  <defs>
    <linearGradient id="lwCardBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0b1019"/>
      <stop offset="100%" stop-color="#131d2f"/>
    </linearGradient>
    <linearGradient id="lwGoldBar" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ffd166"/>
      <stop offset="50%" stop-color="#f0b429"/>
      <stop offset="100%" stop-color="#ea580c"/>
    </linearGradient>
  </defs>
  <rect width="${outW}" height="${outH}" fill="url(#lwCardBg)"/>
  <rect x="0" y="0" width="${outW}" height="5" fill="url(#lwGoldBar)"/>
  <text x="${padX}" y="27" fill="#ffffff" font-family="system-ui,Segoe UI,Roboto,sans-serif" font-size="14" font-weight="900">${safeTitle}</text>
  <text x="${padX}" y="42" fill="#94a3b8" font-family="system-ui,Segoe UI,Roboto,sans-serif" font-size="9.5" font-weight="600">${safeSub}</text>
  <rect x="${outW - padX - 88}" y="13" width="88" height="22" rx="4" fill="#f0b429" fill-opacity="0.16" stroke="#f0b429" stroke-width="1.2"/>
  <text x="${outW - padX - 44}" y="27.5" fill="#ffd166" font-family="monospace,sans-serif" font-size="9.5" font-weight="800" text-anchor="middle">SERVER #1821</text>
  <line x1="${padX}" y1="${headerH - 4}" x2="${outW - padX}" y2="${headerH - 4}" stroke="#263348" stroke-width="1"/>
  <g transform="translate(${padX}, ${headerH + 4})">
    <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
      ${inner}
    </svg>
  </g>
  <line x1="${padX}" y1="${outH - footerH}" x2="${outW - padX}" y2="${outH - footerH}" stroke="#263348" stroke-width="1"/>
  <text x="${padX}" y="${outH - 11}" fill="#64748b" font-family="monospace,sans-serif" font-size="8.5" font-weight="700">WARZONE #1821 COMMAND HQ</text>
  <text x="${outW - padX}" y="${outH - 11}" fill="#f0b429" font-family="monospace,sans-serif" font-size="8.5" font-weight="700" text-anchor="end">LAST WAR: SURVIVAL</text>
</svg>`;
  },

  triggerBlobDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => {
      URL.revokeObjectURL(url);
      a.remove();
    }, 350);
  },

  downloadSvg(svgEl, filename, title, subtitle) {
    const fullSvg = this.buildExportSvg(svgEl, title, subtitle);
    const blob = new Blob([fullSvg], { type: 'image/svg+xml;charset=utf-8' });
    this.triggerBlobDownload(blob, `${filename}.svg`);
    if (window.LW.toast) window.LW.toast(`Saved ${filename}.svg`);
  },

  downloadRaster(svgEl, filename, title, subtitle, format) {
    const mime = format === 'png' ? 'image/png' : 'image/jpeg';
    const ext = format === 'png' ? 'png' : 'jpg';
    const fullSvg = this.buildExportSvg(svgEl, title, subtitle);
    const svgBlob = new Blob([fullSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width || 1800;
      canvas.height = img.height || 1080;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#0b1019';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);

      canvas.toBlob((blob) => {
        if (!blob) {
          this.downloadSvg(svgEl, filename, title, subtitle);
          return;
        }
        this.triggerBlobDownload(blob, `${filename}.${ext}`);
        if (window.LW.toast) window.LW.toast(`Saved ${filename}.${ext} (HD)`);
      }, mime, 0.96);
    };

    img.onerror = () => {
      URL.revokeObjectURL(url);
      this.downloadSvg(svgEl, filename, title, subtitle);
    };

    img.src = url;
  },

  downloadJpg(svgEl, filename, title, subtitle) {
    this.downloadRaster(svgEl, filename, title, subtitle, 'jpg');
  },

  downloadPng(svgEl, filename, title, subtitle) {
    this.downloadRaster(svgEl, filename, title, subtitle, 'png');
  }
};
