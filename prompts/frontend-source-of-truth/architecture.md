# Frontend Architecture Reference

## Tabla de Contenido

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Aplicacion y Modulos](#aplicacion-y-modulos)
4. [Routing y Entry Points](#routing-y-entry-points)
5. [Patrones Arquitectonicos](#patrones-arquitectonicos)
6. [Build y Runtime](#build-y-runtime)
7. [Hallazgos y Riesgos](#hallazgos-y-riesgos)

## Project Overview

### Objetivo observable

El frontend implementa una interfaz de reclutamiento con tres piezas funcionales visibles en codigo:

- `RecruiterDashboard`: landing del reclutador con accesos principales.
- `AddCandidateForm`: formulario de captura de candidato con CV, educacion y experiencia laboral.
- `Positions`: listado de posiciones con filtros visuales y datos mock.

### Tipo de aplicacion

- `SPA` cliente-renderizada.
- Sin `SSR`.
- Sin `state store` global.
- Sin autenticacion o sesion visible en el frontend.

## Tech Stack

| Categoria | Implementacion observada | Evidencia |
| --- | --- | --- |
| Framework principal | React 18 | `frontend/package.json` |
| Bootstrap de app | Create React App con `react-scripts@5.0.1` | `frontend/package.json` |
| Lenguaje | Mixto `JS`, `TS`, `TSX` | `frontend/src` |
| Routing | `react-router-dom@6` | `frontend/src/App.js` |
| UI library | `react-bootstrap`, `bootstrap`, `react-bootstrap-icons` | `frontend/package.json` |
| Formularios | Inputs controlados manualmente con `useState` | `frontend/src/components/AddCandidateForm.js` |
| Date input | `react-datepicker` | `frontend/src/components/AddCandidateForm.js` |
| API layer | `fetch` directo; servicio `axios` no integrado | `AddCandidateForm.js`, `FileUploader.js`, `services/candidateService.js` |
| Estado | Local por componente con `useState` | `AddCandidateForm.js`, `FileUploader.js` |
| Styling | Bootstrap utility classes + CSS global de CRA | `App.js`, `App.css`, `index.css` |
| Build | `react-scripts build` | `frontend/package.json` |
| Testing declarado | `@testing-library/*`, `jest` types | `frontend/package.json` |
| Testing operativo | No verificado; script roto por falta de `jest.config.js` | `frontend/package.json` |
| Linting | `eslintConfig` heredado de CRA | `frontend/package.json` |
| Formatting | No hay Prettier configurado | ausencia de config en `frontend` |
| Variables de entorno | `dotenv` declarado pero no usado en el codigo fuente | `frontend/package.json`, ausencia de `process.env` |
| Guards/interceptors | No existen | ausencia de wrappers de ruta o capa HTTP transversal |
| CI/CD frontend | No detectado | ausencia de `.github`, pipelines o scripts dedicados |
| Performance metrics | `web-vitals` con import dinamico opcional | `frontend/src/reportWebVitals.ts` |
| Package manager | `npm` | `package-lock.json` |
| Monorepo/workspaces | No hay workspaces; repo con carpetas hermanas `frontend` y `backend` | raiz del repositorio |

## Aplicacion y Modulos

### Dashboard del reclutador

- Archivo: `frontend/src/components/RecruiterDashboard.js`
- Responsabilidad: menu de entrada con accesos a alta de candidato y posiciones.
- Dependencias: `react-bootstrap`, `Link`, logo local.

### Alta de candidatos

- Archivo: `frontend/src/components/AddCandidateForm.js`
- Responsabilidad: captura de datos personales, CV, educacion y experiencia.
- Estado: objeto `candidate`, `error`, `successMessage`.
- Side effects:
  - subida de CV via `FileUploader`
  - POST a `/candidates`
  - formateo manual de fechas a `YYYY-MM-DD`

### Posiciones

- Archivo: `frontend/src/components/Positions.tsx`
- Responsabilidad: vista de posiciones.
- Estado real: sin estado local ni integracion backend.
- Datos: arreglo `mockPositions` embebido en el componente.

## Routing y Entry Points

### Routing intencional

`frontend/src/App.js` define:

- `/` -> `RecruiterDashboard`
- `/add-candidate` -> `AddCandidateForm`
- `/positions` -> `Positions`

### Entry point real observado

`frontend/src/index.tsx` hace:

```tsx
import App from './App';
```

Existen simultaneamente:

- `frontend/src/App.tsx`
- `frontend/src/App.js`

### Inferencia importante

Dado que el proyecto compila con TypeScript y `index.tsx` importa `./App` sin extension, la resolucion esperable es que `App.tsx` tenga prioridad sobre `App.js`. Eso implica que la interfaz activa podria ser el template por defecto de CRA en lugar del shell funcional con rutas. No se pudo validar por ejecucion porque el workspace no tiene dependencias instaladas.

## Patrones Arquitectonicos

| Patron | Estado | Como se usa hoy | Cuando usarlo |
| --- | --- | --- | --- |
| Feature-based architecture | Parcial | `components` concentra vistas y widgets sin separacion por feature | Regla propuesta: separar por feature cuando el proyecto crezca |
| Smart components | Si | `AddCandidateForm` y `FileUploader` mezclan UI, estado y side effects | Mantener solo en features pequenas; extraer logica al escalar |
| Presentational components | Parcial | `RecruiterDashboard` y `Positions` son mayormente visuales | Usar para vistas sin fetch ni logica compleja |
| Custom hooks | No | No hay hooks reutilizables | Introducirlos para formularios, API y errores repetidos |
| Service layer | Parcial y rota | existe `candidateService.js`, pero no se consume | Reusar solo si se consolida una capa unica |
| Repository / facade | No | No presente | No introducir hasta tener mas de un backend o contratos complejos |
| Signals / observables | No | No presente | No requerido con el estado actual |
| Lazy loading | No | No presente en rutas | Introducir en modulos de pagina cuando exista shell estable |

### Patrones a evitar en este proyecto

- Mezclar template base y shell de negocio bajo el mismo import sin resolver conflicto.
- Duplicar capa de red con `fetch` y `axios` a la vez.
- Mantener datos mock en componentes de pagina una vez exista API real.

## Build y Runtime

### Estado observado

- Script de arranque: `react-scripts start`
- Script de build: `react-scripts build`
- Script de test: `jest --config jest.config.js`
- `tsconfig.json`:
  - `strict: true`
  - `allowJs: true`
  - `noEmit: true`

### Implicaciones

- El proyecto aspira a tipado estricto, pero el codigo funcional principal sigue en `JS`.
- `allowJs` facilita la convivencia mixta, pero reduce la efectividad del tipado integral.
- El build no se pudo ejecutar en este entorno porque faltan dependencias instaladas.

## Hallazgos y Riesgos

1. `Riesgo critico`: la app funcional y el entrypoint no estan alineados.
2. `Riesgo alto`: la arquitectura no separa pagina, logica de formulario y capa de datos.
3. `Riesgo alto`: no existe configuracion por entorno para URLs del backend.
4. `Riesgo medio`: el stack mezcla TypeScript estricto con componentes criticos en JavaScript sin tipado.
5. `Riesgo medio`: el proyecto aun conserva metadatos, estilos y contenido del template de CRA.
