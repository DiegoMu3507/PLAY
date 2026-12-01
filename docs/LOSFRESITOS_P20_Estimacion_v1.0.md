# Estimación · TEA PLAY · v1.0 (P20/P21)

**Método:** Puntos de Función de Albrecht (1979) con pesos IFPUG (EI 3/4/6 · EO 4/5/7 · EQ 3/4/6 · ILF 7/10/15 · EIF 5/7/10).
**Alcance:** RF-01…RF-08 sin RF-06 (retirado). Toda cifra es **estimación**, no medición.

## 1. Conteo

| Tipo | Elemento | Complejidad | PF | Módulo |
|---|---|---|---|---|
| EI | Registrar cuenta | media | 4 | Sesión y perfiles |
| EI | Iniciar sesión con correo | baja | 3 | Sesión y perfiles |
| EI | Iniciar sesión con Google | media | 4 | Sesión y perfiles |
| EI | Cerrar sesión | baja | 3 | Sesión y perfiles |
| EI | Crear perfil de hijo | media | 4 | Sesión y perfiles |
| EI | Editar perfil de hijo | baja | 3 | Sesión y perfiles |
| EI | Eliminar perfil de hijo | baja | 3 | Sesión y perfiles |
| EI | Editar cuenta | baja | 3 | Sesión y perfiles |
| EI | Guardar preferencias | baja | 3 | Sesión y perfiles |
| EI | Registrar respuesta de la ronda | media | 4 | Juegos y sincronización |
| EI | Guardar resultado de partida | media | 4 | Juegos y sincronización |
| EI | Sincronizar con la nube | alta | 6 | Juegos y sincronización |
| EI | Desbloquear logro | media | 4 | Puntos y logros |
| EQ | Lista de perfiles | baja | 3 | Sesión y perfiles |
| EQ | Ver cuenta | baja | 3 | Sesión y perfiles |
| EQ | Catálogo con filtros | media | 4 | Juegos y sincronización |
| EQ | Abrir juego | baja | 3 | Juegos y sincronización |
| EQ | Lista de guías | media | 4 | Portal informativo |
| EQ | Búsqueda de guías | media | 4 | Portal informativo |
| EQ | Detalle de guía | baja | 3 | Portal informativo |
| EO | Recompensa con total calculado | media | 5 | Juegos y sincronización |
| EO | Recompensas con racha y nivel | media | 5 | Puntos y logros |
| EO | Progreso por habilidad | baja | 4 | Puntos y logros |
| ILF | user_profiles | baja | 7 | Sesión y perfiles |
| ILF | child_profiles | baja | 7 | Sesión y perfiles |
| ILF | game_sessions | baja | 7 | Juegos y sincronización |
| ILF | progress | baja | 7 | Juegos y sincronización |
| ILF | user_achievements | baja | 7 | Puntos y logros |
| EIF | auth.users (Supabase) | baja | 5 | Sesión y perfiles |
| EIF | games (catálogo) | baja | 5 | Juegos y sincronización |
| EIF | achievements (catálogo) | baja | 5 | Puntos y logros |
| EIF | articles (catálogo) | baja | 5 | Portal informativo |

**Totales:** EI 13 = 48 · EQ 7 = 24 · EO 3 = 14 · ILF 5 = 35 · EIF 4 = 20 → **141 PF sin ajustar**.
**Factor de ajuste:** suma de las 14 características generales = 35 → VAF = 0.65 + 0.01 × 35 = **1.00** → **141 PF ajustados**.

## 2. Esfuerzo y costo

| Módulo | PF | Persona-mes (PF ÷ 12) | Costo (× MXN 28,000) |
|---|---|---|---|
| Sesión, cuentas y perfiles (RF-01, RF-07) | 55 | 4.6 | MXN 128,300 |
| Juegos, partidas y sincronización (RF-02, RF-05, RF-08) | 45 | 3.8 | MXN 105,000 |
| Puntos y logros (RF-04) | 25 | 2.1 | MXN 58,300 |
| Portal informativo (RF-03) | 16 | 1.3 | MXN 37,300 |
| **Total** | **141** | **11.75** | **MXN 329,000** |

Con 15 % de contingencia: **MXN 378,350**. Rango (±25 %): **8.8 a 14.7 persona-mes**; con 3 personas, 3 a 5 meses de calendario.
Infraestructura del piloto: MXN 0 (planes gratuitos). Si se supera el plan: Supabase Pro ≈ 25 USD/mes.

## 3. Supuestos

| Supuesto | Valor | Justificación |
|---|---|---|
| Tamaño del equipo | 3 personas | Equipo Los Fresitos |
| Productividad | 12 PF/persona-mes | SPA con backend administrado: no hay código de servidor propio. |
| Costo por persona-mes | MXN 28,000 | Desarrollador junior en México con prestaciones. |
| Contingencia | 15 % | Dependencia de 3 proveedores y prueba con niños pendiente de repetir. |
| Confianza | ±25 % | Conteo hecho sobre el diseño, con código base parcial. |

## 4. Contraste con el código existente

El repositorio ya implementa el portal (16 guías), el catálogo (50 entradas, 10 juegos jugables), el progreso local y el inicio de sesión. Equivale aproximadamente a los módulos «Portal informativo» y parte de «Juegos» (≈ 40 PF). El Sprint 1 (HU-07, HU-03, HU-04, HU-01, HU-02 y la tarea técnica de alinear el esquema, DEP-09) cubre ≈ 30 PF ≈ 2.5 persona-mes.
