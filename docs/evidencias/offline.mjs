import { chromium } from 'playwright-core';
const BASE = 'http://localhost:4173';
const b = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await b.newContext({ viewport: { width: 1200, height: 800 } });
const p = await ctx.newPage();
p.on('pageerror', e => console.log('pageerror:', e.message.slice(0, 150)));
await p.goto(BASE + '/', { waitUntil: 'networkidle' });
await p.waitForTimeout(2500); // SW instala y precarga pantallas
const sw = await p.evaluate(async () => !!navigator.serviceWorker.controller);
const cached = await p.evaluate(async () => (await (await caches.open('teaplay-v1')).keys()).length);
console.log('SW controla:', sw, '· archivos en caché:', cached);
await ctx.setOffline(true);
const out = [];
for (const href of ['/juegos', '/informacion', '/recompensas', '/']) {
  await p.locator(`a[href="${href}"]:visible`).first().click(); await p.waitForTimeout(700);
  const t = (await p.innerText('main')).replace(/\s+/g, ' ').slice(0, 60);
  out.push(`${href}: ${t ? 'OK «' + t + '»' : 'VACÍA'}`);
}
await p.locator('a[href="/juegos"]:visible').first().click(); await p.waitForTimeout(500);
await p.locator('a[href="/juegos/memory-match"]').first().click(); await p.waitForTimeout(800);
out.push('/juegos/memory-match: ' + ((await p.innerText('main')).replace(/\s+/g, ' ').slice(0, 60) || 'VACÍA'));
await p.reload(); await p.waitForTimeout(1000);
out.push('recarga sin red: ' + ((await p.innerText('main')).replace(/\s+/g, ' ').slice(0, 60) || 'VACÍA'));
const p2 = await ctx.newPage(); await p2.goto(BASE + '/informacion'); await p2.waitForTimeout(1000);
out.push('pestaña nueva sin red /informacion: ' + ((await p2.innerText('main')).replace(/\s+/g, ' ').slice(0, 60) || 'VACÍA'));
console.log(out.join('\n'));
await b.close();
