// Video demo de respaldo (≈2 min) grabado sobre la app real (build de producción, modo sin cuenta).
import { chromium } from 'playwright-core';
const BASE = 'http://localhost:4173';
const OUT = process.argv[2];
const b = await chromium.launch({ channel: 'chrome', headless: true });
const ctx = await b.newContext({ viewport: { width: 1280, height: 720 }, recordVideo: { dir: OUT, size: { width: 1280, height: 720 } } });
const p = await ctx.newPage();
const wait = (ms) => p.waitForTimeout(ms);

async function rotulo(texto) {
  await p.evaluate((t) => {
    let el = document.getElementById('demo-rotulo');
    if (!el) {
      el = document.createElement('div'); el.id = 'demo-rotulo';
      el.style.cssText = 'position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:99999;background:rgba(15,23,42,.88);color:#fff;font:600 20px/1.35 system-ui,sans-serif;padding:12px 22px;border-radius:14px;max-width:1100px;text-align:center;box-shadow:0 6px 24px rgba(0,0,0,.25)';
      document.body.appendChild(el);
    }
    el.textContent = t;
  }, texto);
}
async function ir(href) {
  const a = p.locator(`a[href="${href}"]:visible`).first();
  if (await a.count()) await a.click(); else await p.goto(BASE + href);
  await wait(900);
}
async function bajar(px, pasos = 4) { for (let i = 0; i < pasos; i++) { await p.mouse.wheel(0, px / pasos); await wait(350); } }

await p.goto(BASE + '/', { waitUntil: 'networkidle' });
await rotulo('TEA PLAY · demo de respaldo · modo sin cuenta (RF-01): se entra y se juega sin registrarse');
await wait(6000);
await bajar(700); await rotulo('Inicio: juegos por edad (4–16 años) y guías para familias'); await wait(5000);
await p.mouse.wheel(0, -2000); await wait(800);

await rotulo('FL-01 · El niño toca «Jugar ahora»'); await wait(2500);
await ir('/juegos');
await rotulo('Catálogo de 50 juegos (RF-05): filtra por edad y habilidad'); await wait(3500);
await p.getByRole('button', { name: '7-9 años' }).click(); await wait(1500);
await p.getByRole('button', { name: 'Memoria', exact: true }).click(); await wait(2500);
await rotulo('Filtros 7–9 años + Memoria → elige «Memoria Visual»'); await wait(3000);
await p.locator('a[href="/juegos/memory-match"]').first().click(); await wait(2000);

await rotulo('Juego: sin límite de tiempo; equivocarse no resta puntos'); await wait(3000);
const cartas = p.locator('main .grid.grid-cols-4 > div');
const contenido = await cartas.evaluateAll((els) => els.map((e) => e.textContent.trim()));
const pares = {}; contenido.forEach((c, i) => (pares[c] ??= []).push(i));
const grupos = Object.values(pares).filter((g) => g.length === 2); console.error('pares:', grupos.length);
// Un intento fallido a propósito (FL-02: error amable)
await cartas.nth(grupos[0][0]).click(); await wait(600); await cartas.nth(grupos[1][0]).click();
await rotulo('FL-02 · Un intento fallido: las cartas se voltean y el juego sigue'); await wait(2600);
for (const [i, j] of grupos) { await cartas.nth(i).click(); await wait(550); await cartas.nth(j).click(); await wait(1100); }
await rotulo('¡Ronda completada! El progreso se guarda al instante en el dispositivo (RF-02)'); await wait(6000);

await ir('/recompensas');
await rotulo('Recompensas: puntos, medallas y rachas (RF-04)'); await wait(4000); await bajar(500); await wait(3500);

await ir('/informacion');
await rotulo('Información para familias: 16 guías con fuentes, por categoría (RF-03)'); await wait(4500);
await p.locator('main article').first().click(); await wait(1800);
await rotulo('Cada guía cita sus fuentes y no sustituye una evaluación profesional'); await wait(3000); await bajar(1200, 6); await wait(3000);

await ctx.setOffline(true);
await rotulo('RNF-06 · Se corta la red: la app sigue funcionando'); await wait(3000);
await ir('/juegos'); await rotulo('Sin conexión: el catálogo abre desde la caché del dispositivo'); await wait(3500);
await p.locator('a[href="/juegos/calm-breath"]').first().click(); await wait(1500);
await rotulo('Sin conexión: los juegos se pueden jugar igual'); await wait(5000);
await p.reload(); await wait(1500);
await rotulo('Sin conexión: incluso al recargar la página'); await wait(4500);
await ctx.setOffline(false);
await ir('/');
await rotulo('TEA PLAY · Equipo Los Fresitos · github.com/DiegoMu3507/PLAY'); await wait(5000);

const video = p.video();
await ctx.close(); await b.close();
console.log(await video.path());
