# Acta de inspección (S22) · TEA PLAY

**Objeto inspeccionado:** DDS v0.5 (30/11/2026), repositorio `DiegoMu3507/PLAY` (rama `main`, commit `caf1189`), `schema_v1.0.sql` y paquete P04/P05.
**Técnica:** inspección de Fagan (1976) con lista de verificación R4: coherencia de IDs, verificabilidad de RF/RNF, ejecución del .sql y de la app, y trazabilidad RF → prueba.
**Fecha:** 30/11/2026 · **Moderador:** Diego Muñoz Cisneros

## Issues

| # | Ubicación (sección / archivo) | Issue | Severidad | Propuesta | Dueño | Estado |
|---|---|---|---|---|---|---|
| 1 | ERS v1.0 §3–§4 | Las tablas de RF y RNF están vacías (solo la fila de ejemplo); P04 usa RF-01…RF-08 y el Figma RF-1.1…RF-6.4, y no hay fuente única de IDs. | Alta | Publicar ERS v1.1 con RF, RNF, CU y HU congelados y una tabla de equivalencias. | Diego Muñoz | Cerrado (ERS v1.1) |
| 2 | `src/lib/supabase.ts` | Sin `.env`, la app lanza una excepción al iniciar y muestra una pantalla en blanco: contradice RF-01 (jugar sin cuenta). | Alta | Modo local: si faltan las variables, avisar en consola y seguir sin nube. | Diego Muñoz | Cerrado (probado: la app inicia sin `.env`) |
| 3 | DDS §2.2 RNF-06 / app | Sin red, al cambiar de pantalla la app queda en blanco (carga diferida sin caché) y no abre al recargar: RNF-06 no se cumple. | Alta | Service worker con caché de la app y precarga de pantallas tras la primera visita. | Diego Muñoz | Cerrado (probado: navegar, jugar, recargar y abrir pestaña nueva sin red) |
| 4 | `supabase/schema.sql` frente a P05 | El esquema del prototipo conserva `progress.skill_category` (violación de 2FN corregida en P05) y no tiene CHECK ni catálogo de logros; la sincronización del código escribe esa columna. | Media | Usar `sql/schema_v1.0.sql` como modelo del DDS; alinear `useProgressSync` y sembrar catálogos en el Sprint 1. | Equipo (Sprint 1) | Justificado: deuda DEP-09 con historia técnica en el Sprint 1 |
| 5 | DDS §4.5 / P05 §7 | El .sql del paquete tiene la línea del avatar desordenada en el PDF y requiere descomentar líneas para correr en PostgreSQL local; no declara RLS aunque RNF-02 la exige. | Media | Corregir la línea, crear el esquema `auth` mínimo de forma condicional y agregar políticas RLS. | Diego Muñoz | Cerrado (corre en limpio; RLS probada con 2 cuentas) |
| 6 | App (`Navbar`, `Footer`, `index.html`) | La app se presenta como «MenteFocal» y el diseño y los documentos como «TEA PLAY». | Baja | Unificar el nombre visible a TEA PLAY. | Diego Muñoz | Cerrado |
| 7 | DDS §1 y RF-05 | El DDS decía «8 jugables»; el código tiene 10 juegos jugables de 50. | Baja | Ajustar el alcance a 10 jugables. | Diego Muñoz | Cerrado (DDS v1.0) |

## Verificación del cierre

- [x] Los 7 issues tienen ubicación, severidad y propuesta.
- [x] 6 cerrados en esta versión y 1 justificado como deuda declarada (DEP-09).
- [x] Evidencia en `docs/evidencias/` (ejecución del .sql, prueba RLS, medición de carga, prueba sin red).

## Firmas

| Rol | Nombre | Firma |
|---|---|---|
| Moderador | Diego Muñoz Cisneros | |
| Autora del ERS | Viviana Navarro Plascencia | |
| Lector | Juan Carlos Gutiérrez Hernández | |
| Revisor par (equipo invitado) | | |
