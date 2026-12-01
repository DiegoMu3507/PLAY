# ERS · TEA PLAY · v1.1

**Equipo:** Los Fresitos — Viviana Navarro Plascencia, Diego Muñoz Cisneros, Juan Carlos Gutiérrez Hernández
**Materia:** CUALTOS · IL372 Laboratorio de Diseño de Software · Mtro. Miguel Angel Sanabria Valdez
**Revisora par (v1.0):** María Obdulia González Fernández
**Base:** ERS v1.0 (29/09/2026) · Paquete arquitectónico P04/P05 v1.0 · Paquete UI/UX P06 v1.0 (diseño v1.2)

| Versión | Fecha | Cambio |
|---|---|---|
| v1.0 | 29/09/2026 | Propósito, stakeholders y persona validados por par. Las tablas de RF, RNF y CU quedaron como plantilla. |
| v1.1 | 30/11/2026 | Se consolidan RF-01…RF-08, RNF-01…RNF-08, CU-01…CU-07 y HU-01…HU-11 a partir de P04, P05, P06 y del código. IDs congelados para DDS, matriz P07, UML, BD y Figma. |

## 1. Propósito y alcance

**Problema.** Los niños con TDAH abandonan las actividades de práctica largas, que castigan el error o exigen registro; sus familias no encuentran información confiable y con fuentes.

**Objetivos medibles**
1. El niño completa una ronda de juego y dice sus puntos sin ayuda en ≤ 90 s, con éxito ≥ 90 %.
2. El tutor abre una guía en ≤ 45 s y reconoce que no sustituye una evaluación profesional.
3. SUS ≥ 68 en el piloto.

**Incluido en v1:** portal de 16 guías en 5 categorías; catálogo de 50 juegos (10 jugables, el resto «Muy pronto»); puntos, rachas y logros en el dispositivo y sin red; perfiles de hijos y cuenta opcional con sincronización.
**Excluido de v1:** mascota interactiva, foro de preguntas, Amigo IA «Foki» (RF-06, pasa a v2), panel de administración.

**Glosario:** TDAH · perfil infantil · racha (días seguidos con al menos una partida) · logro (meta que se desbloquea una vez) · modo sin cuenta (datos solo en el dispositivo).

## 2. Stakeholders y personas

Sin cambios respecto a v1.0: niños con TDAH (usuarios finales), tutores, docentes, psicólogos, equipo de desarrollo y asesor académico. Persona v1.0: Alejandro, 10 años («No quiero hacer tarea de terapia, quiero jugar»). Proto-persona del paquete UI/UX: Alex, 7 años, y su tutor.

## 3. Requisitos funcionales

| ID | Requisito | MoSCoW | CU | Criterio de aceptación | IDs detallados (Figma / Sesión 09) |
|---|---|---|---|---|---|
| RF-01 | El sistema debe permitir jugar sin cuenta y, si el tutor quiere, registrarse e iniciar o cerrar sesión con correo o Google. | Must | CU-06 | Dado un visitante nuevo, cuando abre la app, entonces juega T1–T5 sin iniciar sesión; con cuenta demo entra y sale en ≤ 30 s. | RF-1.1…RF-1.4, RF-1.6, RF-1.7 |
| RF-02 | El sistema debe guardar puntaje, duración y estado de cada partida en el dispositivo al terminarla, sin red. | Must | CU-01 | Al terminar una ronda el resultado persiste al recargar; un error no resta puntos. | RF-3.4, RF-3.5, RF-4.1…RF-4.3 |
| RF-03 | El sistema debe mostrar guías sobre TDAH por categoría, con fuentes y descargo profesional. | Must | CU-05 | El tutor abre una guía en ≤ 45 s y ve el descargo. | RF-2.1…RF-2.5 |
| RF-04 | El sistema debe sumar puntos, calcular la racha y desbloquear logros al terminar cada partida. | Must | CU-04 | Recompensas muestra puntos y racha en ≤ 30 s; un logro se registra una sola vez. | RF-5.1…RF-5.8 |
| RF-05 | El sistema debe listar los 50 juegos filtrables por edad y habilidad, marcar «Muy pronto» los no jugables y explicar con acción si el catálogo falla o queda vacío. | Must | CU-02 | Con 2 filtros abre un juego en ≤ 60 s; ante 0 resultados usa «Limpiar filtros»; ante error usa «Reintentar» en ≤ 30 s. | RF-3.1…RF-3.3, RF-4.4 |
| RF-06 | El sistema debe conversar con el niño por voz o texto (Amigo IA «Foki»). | Could | CU-03 | — | — (**Retirado de v1.0**, ver §7) |
| RF-07 | El sistema debe permitir al tutor crear, editar, elegir y eliminar perfiles de hijo con nombre y avatar. | Should | CU-07 | Crea un perfil en ≤ 90 s sin errores; un nombre repetido en la misma cuenta se rechaza. | RF-1.5 |
| RF-08 | El sistema debe sincronizar progreso y logros con la nube si hay cuenta y red, sin bloquear el juego. | Should | CU-01 | Con red, la fila llega a `progress` en ≤ 10 s; sin red sincroniza al reconectar. | RF-4.1…RF-4.3 (sincronización) |

Requisitos transversales de interfaz (navegación persistente, descargo y página 404): RF-6.1…RF-6.4 del documento de requerimientos; se verifican en todas las pantallas UI-01…UI-11.

## 4. Requisitos no funcionales

| ID | Categoría | Redacción medible | Métrica / verificación |
|---|---|---|---|
| RNF-01 | Desempeño | Cada pantalla carga en < 2 s en red 4G lenta. | Medición con Chrome (Slow 4G, CPU ×4), 3 corridas. |
| RNF-02 | Seguridad y privacidad | Sin cuenta, los datos del niño no salen del dispositivo; con cuenta, RLS `auth.uid() = user_id`; PIN de 4 dígitos para la zona del tutor; HTTPS. | Prueba de RLS con 2 cuentas; revisión de configuración. |
| RNF-03 | Usabilidad | ≥ 90 % de éxito sin ayuda en tareas críticas y SUS ≥ 68 (piloto de 5 niños y 5 tutores). | Prueba moderada T1–T6 con SEQ y SUS. |
| RNF-04 | Sustentabilidad / energía | Primera carga ≤ 2 MB; visitas siguientes ≤ 300 KB; ≤ 0.5 Wh por sesión de 10 min. | DevTools (red) + estimación declarada. |
| RNF-05 | Portabilidad | Funciona en 320, 600 y 1120 px, en Chrome y Safari móviles y en un navegador de escritorio. | Matriz de pruebas en 3 dispositivos. |
| RNF-06 | Disponibilidad sin red | Tras la primera visita, la app abre, navega y permite jugar sin conexión. | Modo sin conexión en Chrome. |
| RNF-07 | Despliegue y costo | Archivos estáticos por HTTPS desde CDN y backend administrado; costo de operación del piloto = MXN 0. | Revisión de la configuración. |
| RNF-08 | Accesibilidad | WCAG 2.2 AA: contraste ≥ 4.5:1, objetivos táctiles ≥ 44 px, texto ≥ 12 px, el color nunca es la única señal. | Auditoría en Figma y en la app. |

## 5. Restricciones y viabilidad

- **Técnica:** SPA React + TypeScript (Vite), Zustand con persistencia en `localStorage`, Supabase (Auth, PostgREST, PostgreSQL). Sin servidor propio.
- **Económica:** planes gratuitos; Supabase gratuito limita la base a 500 MB y pausa el proyecto tras 7 días sin uso; Supabase Pro ≈ 25 USD/mes.
- **Operativa:** lo opera el equipo; se usa en casa o escuela, con un adulto cerca.
- **Riesgo mayor + mitigación:** pausa del plan gratuito durante la demo → funcionamiento sin red (RNF-06) y reactivación 48 h antes.

## 6. Casos de uso e historias

| CU | Nombre | RF |
|---|---|---|
| CU-01 | Jugar una partida y guardar el progreso | RF-02, RF-08 |
| CU-02 | Explorar y filtrar el catálogo de juegos | RF-05 |
| CU-03 | Conversar con Foki (retirado de v1.0) | RF-06 |
| CU-04 | Ganar puntos y logros | RF-04 |
| CU-05 | Consultar guías por categoría | RF-03 |
| CU-06 | Iniciar y cerrar sesión (cuenta opcional) | RF-01 |
| CU-07 | Administrar perfiles de hijos | RF-07 |

| HU | Historia | RF |
|---|---|---|
| HU-01 | Como niño, quiero jugar «Caza estrellas» y ganar puntos. | RF-02, RF-04 |
| HU-02 | Como niño, quiero equivocarme sin perder puntos. | RF-02 |
| HU-03 | Como niño o tutor, quiero buscar juegos por edad y habilidad. | RF-05 |
| HU-04 | Como usuario, quiero saber qué hacer si el catálogo no carga. | RF-05 |
| HU-05 | Como tutor, quiero informarme sobre TDAH sin juicios. | RF-03 |
| HU-06 | Como tutor, quiero añadir un perfil para cada hijo. | RF-07 |
| HU-07 | Como familia, quiero probar sin crear cuenta. | RF-01 |
| HU-08 | Como niño, quiero ver mis puntos y logros. | RF-04 |
| HU-09 | Como niño, quiero saber qué juegos aún no están listos. | RF-05 |
| HU-10 | Como usuario, quiero moverme entre secciones. | transversal (RF-6.x) |
| HU-11 | Como tutor, quiero cerrar sesión y controlar mis datos. | RF-01, RF-08 |

## 7. Control de cambios

| ID | Cambio | Motivo | Aprobó | Fecha |
|---|---|---|---|---|
| RF-06 | Retirado de v1.0; pasa a v2. | Sin diseño de interfaz ni prueba; el modelo gemini-1.5-flash fue dado de baja (P04 §1.5). | Equipo Los Fresitos | 30/11/2026 |
| RNF-01…RNF-08 | Redacción medible definitiva (v1.0 tenía solo ejemplos de plantilla). | Verificabilidad (R1). | Equipo Los Fresitos | 30/11/2026 |
| HU-01…HU-11 | Se adoptan las historias del paquete UI/UX como numeración única; mascota y foro quedan fuera de alcance sin ID de historia. | Un solo juego de IDs en todos los artefactos. | Equipo Los Fresitos | 30/11/2026 |
| HU-11 | Exportar datos, privacidad y eliminar cuenta se cubren con RF-01/RF-08 y se proponen como RF-09 en v2. | La UI ya los muestra como ventanas de demostración. | Equipo Los Fresitos | 30/11/2026 |
