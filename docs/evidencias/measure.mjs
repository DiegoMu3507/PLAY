// Mide carga por pantalla (RNF-01) y transferencia (RNF-08) con Chrome real y red 4G lenta emulada.
import { chromium } from 'playwright-core';
const BASE = 'http://localhost:4173';
const ROUTES = ['/', '/juegos', '/informacion', '/recompensas'];
const RUNS = 3;
// Perfil "Slow 4G" de Lighthouse: RTT 150 ms, 1.6 Mbps bajada, 750 Kbps subida, CPU x4.
const NET = { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 };

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = [];
for (const route of ROUTES) {
  for (let run = 1; run <= RUNS; run++) {
    for (const cache of ['fria', 'caliente']) {
      const ctx = await browser.newContext({ viewport: { width: 360, height: 740 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
      const page = await ctx.newPage();
      const cdp = await ctx.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', NET);
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      if (cache === 'caliente') { await page.goto(BASE + route, { waitUntil: 'load' }); }
      let bytes = 0;
      cdp.on('Network.loadingFinished', e => { bytes += e.encodedDataLength; });
      const t0 = Date.now();
      await page.goto(BASE + route, { waitUntil: 'load' });
      const loadMs = Date.now() - t0;
      await page.waitForLoadState('networkidle');
      const idleMs = Date.now() - t0 - 500; // networkidle espera 500 ms sin peticiones
      const fcp = await page.evaluate(() => { const e = performance.getEntriesByName('first-contentful-paint')[0]; return e ? Math.round(e.startTime) : null; });
      results.push({ route, run, cache, loadMs, idleMs, fcpMs: fcp, kB: +(bytes / 1024).toFixed(1) });
      await ctx.close();
    }
  }
}
await browser.close();
console.log(JSON.stringify(results));
