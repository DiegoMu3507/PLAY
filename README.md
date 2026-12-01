# TEA PLAY

Juegos cortos para niñas y niños con TDAH (4–16 años) y guías claras, con fuentes, para sus familias. Se juega sin cuenta y sin conexión; la cuenta del tutor es opcional y sincroniza con Supabase.
Equipo **Los Fresitos** (Viviana Navarro Plascencia, Diego Muñoz Cisneros, Juan Carlos Gutiérrez Hernández) · CUALTOS · IL372 Laboratorio de Diseño de Software.

## Cómo correrlo

```bash
npm ci
npm run dev          # desarrollo en http://localhost:5173
npm run build && npm run preview   # build de producción (activa el uso sin conexión)
npm run test:run     # pruebas unitarias (Vitest)
```

Sin `.env` la app funciona en **modo local** (progreso en el navegador, sin inicio de sesión). Para cuentas y sincronización copia `.env.example` a `.env` con la URL y la clave anónima de tu proyecto Supabase y ejecuta `sql/schema_v1.0.sql` en su editor SQL.

## Dónde está cada cosa

| Ruta | Contenido |
|---|---|
| `docs/LOSFRESITOS_P08_DDS_v1.0.pdf` | Documento de Diseño de Software (IEEE 1016) |
| `docs/LOSFRESITOS_P02_ERS_v1.1.md` | Requisitos: RF-01…RF-08, RNF-01…RNF-08, CU, HU |
| `docs/LOSFRESITOS_P07_Trazabilidad_v1.0.csv` | Matriz de trazabilidad RF → HU → CU → clase → tabla → pantalla → prueba |
| `docs/LOSFRESITOS_P20_Estimacion_v1.0.md` | Estimación por puntos de función |
| `docs/LOSFRESITOS_S22_ActaInspeccion_v1.0.md` · `docs/LOSFRESITOS_Kanban_final_v1.0.md` | Acta de inspección y Kanban final |
| `docs/LOSFRESITOS_P08_Presentacion_v1.0.pdf` · `docs/demo/` | Diapositivas y video demo (2 min) |
| `docs/paquetes/` · `docs/evidencias/` | Paquete arquitectónico P04/P05 y evidencias de ejecución |
| `uml/` | Diagramas de clases, componentes, despliegue y E/R |
| `sql/schema_v1.0.sql` | Esquema PostgreSQL normalizado con RLS (modelo del DDS) |
| `figma-links/` | Prototipo navegable y páginas del archivo Figma |
| `src/` | App React + TypeScript (Vite, Zustand, Supabase) |

`supabase/schema.sql` es el esquema del prototipo v0 que usa hoy la sincronización; se reemplaza por `sql/schema_v1.0.sql` en el Sprint 1 (deuda DEP-09 del DDS).
