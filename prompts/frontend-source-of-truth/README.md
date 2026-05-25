# Frontend Source of Truth

Analisis basado exclusivamente en el codigo existente dentro de `frontend` el `2026-05-25`.

---

# Tabla de Contenido

1. [Resumen Ejecutivo](#resumen-ejecutivo)
2. [Hallazgos Criticos](#hallazgos-criticos)
3. [Mapa de Documentos](#mapa-de-documentos)
4. [Como Utilizar Esta Source of Truth](#como-utilizar-esta-source-of-truth)
5. [Workflow Recomendado para Nuevas Tareas](#workflow-recomendado-para-nuevas-tareas)
6. [Alcance y Criterios](#alcance-y-criterios)

---

# Resumen Ejecutivo

El frontend es una aplicacion `React 18` creada sobre `Create React App` con `react-scripts`, `react-router-dom`, `react-bootstrap`, `react-datepicker` y una mezcla de archivos `JS`, `TS` y `TSX`.

El dominio funcional observable es reclutamiento:
- dashboard del reclutador
- alta de candidatos
- visualizacion de posiciones

La implementacion actual es pequena y mayormente orientada a UI.

El estado se maneja de forma local con `useState`, la comunicacion con backend se hace con `fetch` contra `http://localhost:3010`, y no existe una capa transversal consistente para:
- validacion
- errores
- seguridad
- testing
- configuracion por entorno

---

# Hallazgos Criticos

| Hallazgo | Evidencia | Impacto |
| --- | --- | --- |
| Entry point ambiguo | `frontend/src/index.tsx` importa `./App`, pero existen `frontend/src/App.tsx` y `frontend/src/App.js` | Riesgo alto de que la app renderizada sea el template de CRA y no el shell con rutas |
| Shell principal del negocio no esta en el template activo | `frontend/src/App.tsx` conserva el starter de CRA; `frontend/src/App.js` define rutas reales | Inconsistencia arquitectonica y posible funcionalidad no expuesta |
| API hardcodeada | `fetch('http://localhost:3010/...')` en `AddCandidateForm.js` y `FileUploader.js` | No hay portabilidad entre entornos ni enforcement de HTTPS |
| Capa de servicios rota y no integrada | `frontend/src/services/candidateService.js` usa `axios`, pero `axios` no existe en `frontend/package.json` | Codigo muerto, deuda tecnica y posible falla si se importa |
| Testing no operativo | Script `test` apunta a `jest.config.js`, pero ese archivo no existe | La estrategia de calidad declarada no es ejecutable |
| Dependencias no instaladas en el workspace actual | `npm run build` falla con `react-scripts: command not found` | No se pudo validar build real desde este entorno |

---

# Mapa de Documentos

## Arquitectura y Stack

| Documento | Cuándo Consultarlo |
| --- | --- |
| [`architecture.md`](./architecture.md) | Arquitectura general, stack tecnologico, routing, patrones y flujo general |
| [`folder-structure.md`](./folder-structure.md) | Estructura de carpetas, ownership y responsabilidades |
| [`state-management.md`](./state-management.md) | Manejo de estado, side effects, flujos reactivos y evolucion futura |

---

## Reglas de Desarrollo

| Documento | Cuándo Consultarlo |
| --- | --- |
| [`frontend-rules.md`](./frontend-rules.md) | Reglas obligatorias para nuevas tareas frontend |
| [`engineering-playbook.md`](./engineering-playbook.md) | Guia operativa para desarrollar nuevas features |
| [`code-quality.md`](./code-quality.md) | Calidad de codigo, anti-patrones y principios de desarrollo |
| [`eslint-prettier.md`](./eslint-prettier.md) | Formato, linting, naming conventions y consistencia |

---

## UI / UX / Design System

| Documento | Cuándo Consultarlo |
| --- | --- |
| [`styling-guidelines.md`](./styling-guidelines.md) | Tokens, estilos, responsive, container queries y consistencia visual |
| [`accessibility-guidelines.md`](./accessibility-guidelines.md) | a11y, ARIA, focus management y navegacion por teclado |

---

## Seguridad y APIs

| Documento | Cuándo Consultarlo |
| --- | --- |
| [`security-guidelines.md`](./security-guidelines.md) | OWASP, XSS, CSRF, HTTPS, sanitizacion y hardening frontend |
| [`api-standards.md`](./api-standards.md) | Consumo de APIs, manejo de errores, configuracion y contratos |

---

## Performance y Escalabilidad

| Documento | Cuándo Consultarlo |
| --- | --- |
| [`performance-guidelines.md`](./performance-guidelines.md) | Lazy loading, optimizacion, rendering y performance frontend |
| [`technical-debt.md`](./technical-debt.md) | Riesgos actuales, deuda tecnica y backlog arquitectonico |

---

# Como Utilizar Esta Source of Truth

## Antes de Crear una Nueva Tarea

Consultar obligatoriamente:

1. [`frontend-rules.md`](./frontend-rules.md)
2. [`engineering-playbook.md`](./engineering-playbook.md)
3. Documento especifico relacionado al area afectada

---

## Si la Tarea Modifica UI

Consultar:

- [`styling-guidelines.md`](./styling-guidelines.md)
- [`accessibility-guidelines.md`](./accessibility-guidelines.md)

---

## Si la Tarea Consume APIs

Consultar:

- [`api-standards.md`](./api-standards.md)
- [`security-guidelines.md`](./security-guidelines.md)

---

## Si la Tarea Introduce Estado Nuevo

Consultar:

- [`state-management.md`](./state-management.md)
- [`architecture.md`](./architecture.md)

---

## Si la Tarea Modifica Arquitectura

Consultar:

- [`architecture.md`](./architecture.md)
- [`folder-structure.md`](./folder-structure.md)
- [`technical-debt.md`](./technical-debt.md)

---

## Si la Tarea Introduce Nuevos Componentes

Consultar:

- [`frontend-rules.md`](./frontend-rules.md)
- [`styling-guidelines.md`](./styling-guidelines.md)
- [`code-quality.md`](./code-quality.md)

---

# Workflow Recomendado para Nuevas Tareas
1. Leer README.md
2. Identificar area afectada
3. Consultar documentos relacionados
4. Validar reglas existentes
5. Implementar siguiendo patrones actuales
6. Evitar introducir nuevas arquitecturas innecesarias
7. Documentar desviaciones importantes
8. Validar seguridad, accesibilidad y performance

## Alcance y Criterios

- Esta documentacion no inventa capas, librerias ni flujos no presentes en `frontend`.
- Cuando una regla es una recomendacion futura, se marca como `Regla Propuesta`.
- Cuando algo no existe hoy, se documenta como `Gap`.
- Cuando una conclusion depende de la resolucion de modulos o del entorno de build no verificado, se indica como `Inferencia`.

Objetivo de Esta Source of Truth

Esta documentacion debe funcionar como:

Frontend Architecture Handbook
Engineering Playbook
Frontend Governance Document
Technical Reference
Base para refinements
Base para tareas tecnicas
Base para PR reviews
Base para onboarding tecnico

Toda nueva implementacion frontend debe alinearse con estos documentos para mantener:

consistencia
mantenibilidad
escalabilidad
seguridad
calidad tecnica