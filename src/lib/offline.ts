// RNF-06: deja la app lista para usarse sin conexión después de la primera visita.
// Registra el service worker (solo en producción) y, cuando ya controla la página,
// precarga en segundo plano las pantallas que se cargan bajo demanda para que queden en caché.

const pantallas = [
  () => import('../pages/Home'),
  () => import('../pages/GamesPage'),
  () => import('../pages/GamePlayer'),
  () => import('../pages/InfoHub'),
  () => import('../pages/InfoArticle'),
  () => import('../pages/RewardsPage'),
  () => import('../pages/ProfilePage'),
  () => import('../pages/Login'),
  () => import('../pages/NotFound'),
]

async function esperarControl(): Promise<void> {
  if (navigator.serviceWorker.controller) return
  await new Promise<void>((resolve) =>
    navigator.serviceWorker.addEventListener('controllerchange', () => resolve(), { once: true })
  )
}

export function prepararModoSinConexion(): void {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return
  window.addEventListener('load', async () => {
    try {
      await navigator.serviceWorker.register('/sw.js')
      await navigator.serviceWorker.ready
      await esperarControl()
      await Promise.all(pantallas.map((cargar) => cargar()))
    } catch (err) {
      console.warn('No se pudo preparar el modo sin conexión:', err)
    }
  })
}
