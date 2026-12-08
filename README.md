# Conference Expense Planner — planificador de gastos de eventos

[![CI](https://github.com/MaggiePeru/conference_event_planner/actions/workflows/ci.yml/badge.svg)](https://github.com/MaggiePeru/conference_event_planner/actions)
![React](https://img.shields.io/badge/React-18-61dafb)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-2-764abc)

**Demo:** https://maggieperu.github.io/conference_event_planner/ *(disponible cuando GitHub Pages esté activado)*

Aplicación en **React + Redux Toolkit** para presupuestar un evento: eliges **salones**, **equipos de audio y video** y **comidas** (según el número de asistentes) y obtienes el desglose y el costo total. Proyecto del curso de React de IBM (Coursera).

> **English summary:** Event budgeting app built with React 18, Vite and Redux Toolkit. Pick venues (auditorium capped at 3), AV add-ons and meals priced per attendee; see a detailed breakdown and the grand total. Cost logic lives in a pure module covered by Vitest tests; CI lints, tests and builds on every push.

## Funciones

- **Salones** con cantidad por tipo (el Auditorio tiene un máximo de 3).
- **Add-ons** de audio y video con cantidad.
- **Comidas** que se multiplican por el número de personas.
- Vista de **detalle** con tabla de ítems, subtotales y total del evento.

## Qué demuestra

- Estado global con tres slices de Redux Toolkit (`venue`, `av`, `meals`).
- Lógica de costos separada de la interfaz (`src/costs.js`) y probada.
- Componentes React con hooks y `PropTypes`; ESLint sin errores.
- CI con GitHub Actions y publicación en GitHub Pages.

## Cómo ejecutarlo

```bash
npm install
npm run dev      # http://localhost:5173
npm test
npm run build
```

## Estructura

```
src/
├── ConferenceEvent.jsx   # pantalla principal y detalle
├── TotalCost.jsx         # resumen del total
├── costs.js              # cálculo de costos (lógica pura)
├── venueSlice.js, avSlice.js, mealsSlice.js, store.js
tests/                    # Vitest
```

## Autora

Madeleine — [@MaggiePeru](https://github.com/MaggiePeru)
