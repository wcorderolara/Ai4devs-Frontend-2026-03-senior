# Prompt de Generacion de Analisis de Codigo Existente
# CONTEXT

Necesito que analices exhaustivamente el código fuente dentro del folder `/frontend` para generar una documentación técnica estructurada que funcione como la **Source of Truth** oficial del proyecto frontend.

Toda la documentación, archivos generados, reportes y entregables DEBEN crearse y guardarse dentro del folder:

`/prompts`

El objetivo es convertir el estado actual del código en documentación tipo PRD + Engineering Guidelines + Frontend Architecture Reference, permitiendo que futuros desarrollos, refinements, tareas técnicas y PRs mantengan consistencia arquitectónica, visual y técnica.

La documentación debe basarse ÚNICAMENTE en el análisis real del código existente, evitando asumir implementaciones inexistentes.

Debes inspeccionar:

- Arquitectura general del frontend
- Estructura de carpetas
- Convenciones de naming
- Patrones reutilizables
- Flujos principales
- Librerías y frameworks utilizados
- Configuración de tooling
- Manejo de estados
- Routing
- APIs e integración backend
- Manejo de errores
- Guards/interceptors/middlewares
- Tokens de diseño
- Sistema de componentes
- Estrategias de estilos
- Accesibilidad
- Seguridad frontend
- Testing
- Build system
- CI/CD frontend si existe
- Configuración de ESLint/Prettier
- Estrategias responsive
- Container Queries
- Performance optimizations
- Lazy loading
- Code splitting
- Convenciones de PRs o commits si pueden inferirse

# GOAL

Generar documentación técnica clara, concreta y accionable que sirva como:

- Fuente oficial de referencia técnica del frontend
- Base para refinements futuros
- Base para creación de tareas
- Guía de onboarding
- Guía de arquitectura frontend
- Guía de estándares de calidad
- Guía de seguridad frontend
- Guía de buenas prácticas
- Guía de consistencia del Design System
- Guía de escalabilidad

El resultado debe permitir que cualquier desarrollador nuevo pueda entender:

1. Cómo está construido el frontend
2. Cómo debe desarrollarse código nuevo
3. Qué reglas deben respetarse
4. Qué decisiones arquitectónicas existen
5. Qué patrones deben seguirse
6. Qué anti-patrones deben evitarse

# FILE GENERATION RULES

Toda salida debe generarse dentro de:

`/prompts`

Estructura esperada sugerida:


/prompts
  /frontend-source-of-truth
    README.md
    architecture.md
    folder-structure.md
    frontend-rules.md
    security-guidelines.md
    styling-guidelines.md
    accessibility-guidelines.md
    performance-guidelines.md
    state-management.md
    api-standards.md
    code-quality.md
    eslint-prettier.md
    technical-debt.md
    engineering-playbook.md


Si durante el análisis detectas que la estructura debe adaptarse, puedes mejorarla manteniendo todo dentro de `/prompts`.

# ANALYSIS REQUIREMENTS

Analiza y documenta como mínimo:

## 1. Project Overview

* Objetivo del frontend
* Tipo de aplicación
* Principales módulos
* Flujo general del sistema
* Dependencias críticas

---

## 2. Tech Stack

Detecta y documenta:

* Framework principal
* Lenguaje
* State management
* UI libraries
* CSS strategy
* Routing
* API layer
* Build tools
* Package manager
* Testing frameworks
* Linting
* Formatting
* Utilities
* Animations
* Accessibility libraries
* SSR/CSR strategy
* Monorepo setup si existe

---

## 3. Folder Structure

Explica:

* Estructura de carpetas
* Responsabilidad de cada folder
* Convenciones
* Separación de concerns
* Qué debe vivir en cada capa

Incluye ejemplos concretos encontrados en el proyecto.

---

## 4. Architecture Patterns

Detecta y documenta:

* Atomic Design
* Feature-based architecture
* Smart/Dumb components
* Container/Presenter
* Composition patterns
* Dependency Injection
* Facades
* Repository pattern
* Adapter pattern
* Strategy pattern
* Reactive patterns
* Signals/Observables
* Hooks/composables/custom abstractions

Explica:

* Cómo se usan
* Cuándo deben usarse
* Cuándo NO deben usarse

---

## 5. Component Standards

Documenta:

* Cómo se crean componentes
* Convenciones de inputs/outputs/props
* Naming conventions
* Reutilización
* Encapsulación
* Comunicación entre componentes
* Control de side effects
* Uso correcto de state

---

## 6. Styling Standards

Documenta:

* Estrategia CSS
* Tailwind usage
* CSS architecture
* Tokens
* Semantic tokens
* Variables
* Responsive design
* Container Queries
* Spacing rules
* Typography rules
* Elevation/shadows
* Theming
* Dark mode si existe

Incluye reglas concretas para mantener consistencia visual.

---

## 7. API & Security Standards

Documenta reglas obligatorias para:

* Consumo de APIs
* HTTPS enforcement
* OWASP frontend recommendations
* Sanitización de inputs
* Prevención XSS
* Prevención CSRF
* Prevención Clickjacking
* Escape de contenido
* Manejo de tokens
* Storage seguro
* Headers importantes
* Validaciones frontend
* Rate limiting awareness
* Error exposure prevention

Explica cómo debe implementarse seguridad frontend correctamente en este proyecto.

---

## 8. Validation Standards

Documenta:

* Estrategias de validación
* Validación reactiva
* Validación sincrónica/asíncrona
* Manejo de formularios
* UX de errores
* Sanitización de datos

---

## 9. Code Quality Rules

Genera una sección oficial de calidad de código incluyendo:

* KISS (Keep It Simple, Stupid)
* SOLID aplicado al frontend
* DRY
* Clean Code
* Separation of concerns
* Composition over inheritance
* Avoid over-engineering
* Predictable components
* Readability first
* Escalabilidad

Incluye:

* Anti-patterns detectados
* Recomendaciones
* Riesgos técnicos

---

## 10. ESLint + Prettier Standards

Documenta:

* Configuración actual
* Reglas importantes
* Convenciones automáticas
* Formato esperado
* Naming conventions
* Import ordering
* File naming
* Max complexity si existe

Y genera recomendaciones profesionales si faltan reglas importantes.

---

## 11. Accessibility (a11y)

Documenta:

* Uso de ARIA
* Semantic HTML
* Keyboard navigation
* Focus management
* Color contrast
* Screen readers
* Interactive elements
* Accessibility testing

Indica gaps encontrados y mejoras sugeridas.

---

## 12. Performance Standards

Documenta:

* Lazy loading
* Bundle optimization
* Tree shaking
* Rendering optimizations
* Change detection optimization
* Memoization
* Caching
* Virtualization
* Asset optimization
* Image optimization

---

## 13. State Management

Documenta:

* Cómo se maneja el estado
* Estrategia global/local
* Flujo de datos
* Side effects
* Reactive flows
* Async handling

---

## 14. Frontend Engineering Rules

Genera una sección oficial con reglas obligatorias para futuros desarrollos.

Incluye:

* Qué sí hacer
* Qué NO hacer
* Reglas de PRs
* Reglas de componentes
* Reglas de arquitectura
* Reglas de estilos
* Reglas de seguridad
* Reglas de performance

---

## 15. Documentation Style

La documentación debe:

* Ser concreta
* Ser técnica
* Evitar verbosidad innecesaria
* Tener ejemplos reales
* Tener tablas cuando ayuden
* Tener secciones claras
* Tener bullets accionables
* Ser fácil de consultar
* Ser escalable

# OUTPUT

Genera la documentación en formato Markdown estructurado.

Debe incluir:

* Tabla de contenido
* Headers jerárquicos
* Tablas técnicas
* Reglas destacadas
* Ejemplos de código cuando sea necesario
* Recomendaciones accionables
* Hallazgos importantes
* Riesgos técnicos detectados
* Technical debt identificada
* Buenas prácticas oficiales propuestas

El resultado final debe sentirse como:

* Frontend Architecture Handbook
* Engineering Playbook
* Frontend PRD técnico
* Frontend Governance Document
* Frontend Source of Truth

# IMPORTANT RULES

* NO inventes información
* TODO debe derivarse del análisis real del código en `/frontend`
* NO crear documentación genérica sin respaldo del código
* SIEMPRE referenciar implementaciones reales encontradas
* Mantener consistencia técnica en todos los documentos
* Priorizar claridad y mantenibilidad
* Toda la salida debe persistirse dentro de `/prompts`

---

# PROMPTS de Desarrollo

## Prompt 1 -- Crear Routing y Navegación a `position`

### CONTEXT

Antes de realizar cualquier implementación, consumir obligatoriamente:

- `prompts/frontend-source-of-truth/README.md`
- `prompts/frontend-source-of-truth/architecture.md`
- `prompts/frontend-source-of-truth/folder-structure.md`
- `prompts/frontend-source-of-truth/frontend-rules.md`

Necesitamos habilitar la navegación desde la página `positions` hacia la nueva vista `position`.

Actualmente existe una lista de posiciones con un botón "Ver proceso".

### GOAL

Implementar el routing necesario para navegar hacia:

`/positions/:id`

Al hacer clic en "Ver proceso".

### REQUIREMENTS

- Mantener consistencia con el routing actual
- NO crear arquitectura nueva
- Reutilizar patrones existentes
- Evitar hardcodear navegación
- Mantener KISS
- Mantener compatibilidad responsive

### IMPLEMENTATION TASKS

1. Identificar el router principal
2. Identificar cómo se definen rutas actualmente
3. Crear nueva ruta:
   - `/positions/:id`
4. Actualizar botón "Ver proceso"
5. Navegar usando el mecanismo oficial del proyecto
6. Validar que el ID de la posición viaje correctamente

### OUTPUT

Generar:
- Routing funcional
- Navegación funcional
- Código limpio
- Comentarios mínimos y útiles

NO implementar todavía:
- API calls
- kanban
- drag and drop
- candidate cards

## Prompt 2 — Crear Shell Base de `position`
### CONTEXT

Consumir previamente:

- `prompts/frontend-source-of-truth/README.md`
- `prompts/frontend-source-of-truth/styling-guidelines.md`
- `prompts/frontend-source-of-truth/frontend-rules.md`
- `prompts/frontend-source-of-truth/accessibility-guidelines.md`

Necesitamos crear la estructura base visual de la página `position`.

### GOAL

Crear el shell/layout base de la página.

### REQUIREMENTS

La página debe incluir:

- Flecha de regreso
- Título de la posición
- Contenedor principal del kanban
- Layout responsive
- Compatibilidad mobile-first

NO implementar aún:
- API integrations
- Drag and drop
- Persistencia
- Candidate cards dinámicas

### IMPLEMENTATION TASKS

1. Crear componente/page `Position`
2. Agregar botón de regreso
3. Agregar título placeholder
4. Crear estructura principal del kanban
5. Crear layout responsive:
   - Desktop → horizontal
   - Mobile → vertical
6. Mantener consistencia visual actual

### OUTPUT

Generar:
- Shell funcional
- Layout responsive
- Estructura limpia y escalable

## Prompt 3 — Integrar API `GET /positions/:id/interviewFlow`

### CONTEXT

Consumir previamente:

- `prompts/frontend-source-of-truth/README.md`
- `prompts/frontend-source-of-truth/api-standards.md`
- `prompts/frontend-source-of-truth/security-guidelines.md`
- `prompts/frontend-source-of-truth/state-management.md`

Necesitamos obtener dinámicamente las fases del proceso.

### GOAL

Consumir:

`GET /positions/:id/interviewFlow`

y renderizar:
- título de la posición
- columnas dinámicas del flujo

### REQUIREMENTS

- NO hardcodear columnas
- Mantener tipado consistente
- Manejar loading/error states básicos
- Seguir reglas OWASP frontend
- Mantener código desacoplado

### IMPLEMENTATION TASKS

1. Crear integración API
2. Obtener positionId desde route params
3. Obtener:
   - positionName
   - interviewSteps
4. Ordenar por `orderIndex`
5. Renderizar columnas dinámicamente
6. Actualizar título superior

### OUTPUT

Generar:
- integración API limpia
- render dinámico de columnas
- loading/error básico

## Prompt 4 — Integrar API `GET /positions/:id/candidates`
### CONTEXT

Consumir previamente:

- `prompts/frontend-source-of-truth/README.md`
- `prompts/frontend-source-of-truth/state-management.md`
- `prompts/frontend-source-of-truth/api-standards.md`
- `prompts/frontend-source-of-truth/code-quality.md`

Necesitamos obtener los candidatos asociados a la posición.

### GOAL

Consumir:

`GET /positions/:id/candidates`

y mapear candidatos hacia sus columnas correspondientes.

### REQUIREMENTS

- NO hardcodear candidatos
- Mantener separación de responsabilidades
- Mantener render predecible
- Evitar lógica compleja en JSX

### IMPLEMENTATION TASKS

1. Crear integración candidatos
2. Obtener lista de candidatos
3. Agrupar candidatos por `currentInterviewStep`
4. Vincular candidatos a columnas correctas
5. Preparar estructura para drag & drop futuro

### OUTPUT

Generar:
- estado organizado
- mapping limpio
- render dinámico correcto

## Prompt 5 — Crear Candidate Card Component

### CONTEXT

Consumir previamente:

- `prompts/frontend-source-of-truth/README.md`
- `prompts/frontend-source-of-truth/styling-guidelines.md`
- `prompts/frontend-source-of-truth/accessibility-guidelines.md`
- `prompts/frontend-source-of-truth/frontend-rules.md`

Necesitamos desacoplar la tarjeta de candidato.

### GOAL

Crear componente reutilizable `CandidateCard`.

### REQUIREMENTS

Debe mostrar:
- nombre completo
- averageScore

Debe:
- ser reutilizable
- ser accesible
- mantener consistencia visual
- soportar drag & drop futuro

### IMPLEMENTATION TASKS

1. Crear componente reusable
2. Agregar score visual
3. Mantener layout responsive
4. Preparar soporte draggable
5. Evitar lógica innecesaria

### OUTPUT

Generar:
- componente desacoplado
- reusable
- accesible
- limpio

## Prompt 6 — Implementar Kanban Render Final
### CONTEXT

Consumir previamente:

- `prompts/frontend-source-of-truth/README.md`
- `prompts/frontend-source-of-truth/architecture.md`
- `prompts/frontend-source-of-truth/styling-guidelines.md`

Ya existen:
- columnas dinámicas
- candidatos dinámicos
- candidate cards

### GOAL

Construir render completo del kanban.

### REQUIREMENTS

- Cada columna representa una fase
- Cada card debe aparecer correctamente
- Mantener separación de componentes
- Mantener performance razonable

### IMPLEMENTATION TASKS

1. Renderizar columnas dinámicas
2. Renderizar cards por columna
3. Manejar columnas vacías
4. Mantener responsive
5. Mantener consistencia visual

### OUTPUT

Generar:
- kanban funcional
- render estable
- estructura mantenible

## Prompt 7 — Implementar Drag & Drop
### CONTEXT

Consumir previamente:

- `prompts/frontend-source-of-truth/README.md`
- `prompts/frontend-source-of-truth/performance-guidelines.md`
- `prompts/frontend-source-of-truth/code-quality.md`
- `prompts/frontend-source-of-truth/accessibility-guidelines.md`

Necesitamos mover candidatos entre fases usando drag & drop.

### GOAL

Implementar drag & drop para mover candidatos entre columnas.

### REQUIREMENTS

- Mantener UX fluida
- Evitar rerenders innecesarios
- Mantener accesibilidad razonable
- Mantener estado consistente

### IMPLEMENTATION TASKS

1. Seleccionar estrategia DnD compatible con el proyecto
2. Implementar draggable cards
3. Implementar droppable columns
4. Actualizar estado local al mover
5. Manejar edge cases

### OUTPUT

Generar:
- drag and drop funcional
- estado consistente
- UX estable

## Prompt 8 — Persistencia `PUT /candidates/:id/stage`
### CONTEXT

Consumir previamente:

- `prompts/frontend-source-of-truth/README.md`
- `prompts/frontend-source-of-truth/api-standards.md`
- `prompts/frontend-source-of-truth/security-guidelines.md`
- `prompts/frontend-source-of-truth/state-management.md`

Necesitamos persistir el movimiento del candidato.

### GOAL

Consumir:

`PUT /candidates/:id/stage`

al mover una tarjeta.

### REQUIREMENTS

- Actualización optimista controlada
- Rollback en error
- Manejo de errores
- NO duplicar requests
- Mantener consistencia UI/API

### IMPLEMENTATION TASKS

1. Detectar cambio de columna
2. Construir payload correcto
3. Ejecutar PUT
4. Manejar loading/error
5. Implementar rollback si falla

### OUTPUT

Generar:
- persistencia funcional
- manejo de errores estable
- estado sincronizado

## Prompt 9 — Loading, Empty & Error States
### CONTEXT

Consumir previamente:

- `prompts/frontend-source-of-truth/README.md`
- `prompts/frontend-source-of-truth/frontend-rules.md`
- `prompts/frontend-source-of-truth/accessibility-guidelines.md`

Necesitamos mejorar UX.

### GOAL

Implementar:
- loading states
- empty states
- error states

### REQUIREMENTS

- UX consistente
- Accesibilidad
- Estados reutilizables
- NO hardcodear mensajes innecesarios

### IMPLEMENTATION TASKS

1. Loading del kanban
2. Empty columns
3. Error fetching APIs
4. Retry UX si aplica
5. Estados visualmente consistentes

### OUTPUT

Generar:
- UX robusta
- estados claros
- render resiliente

## Prompt 10 — Responsive + Mobile Optimization
### CONTEXT

Consumir previamente:

- `prompts/frontend-source-of-truth/README.md`
- `prompts/frontend-source-of-truth/styling-guidelines.md`
- `prompts/frontend-source-of-truth/performance-guidelines.md`

Necesitamos optimizar experiencia móvil.

### GOAL

Adaptar el kanban correctamente a mobile.

### REQUIREMENTS

- Mobile-first
- Columnas verticales
- Scroll usable
- Cards legibles
- Touch-friendly

### IMPLEMENTATION TASKS

1. Revisar breakpoints
2. Optimizar columnas mobile
3. Optimizar cards mobile
4. Validar touch interactions
5. Evitar overflow roto

### OUTPUT

Generar:
- responsive estable
- mobile UX usable
- layout consistente

## Prompt 11 — Accessibility Hardening

### CONTEXT

Consumir previamente:

- `prompts/frontend-source-of-truth/README.md`
- `prompts/frontend-source-of-truth/accessibility-guidelines.md`

Necesitamos validar accesibilidad de la feature.

### GOAL

Mejorar accesibilidad del kanban.

### REQUIREMENTS

- Keyboard navigation
- ARIA labels
- Focus management
- Semantic HTML
- Screen reader support

### IMPLEMENTATION TASKS

1. Revisar navegación teclado
2. Revisar focus states
3. Agregar ARIA necesarios
4. Revisar contraste
5. Revisar semantic structure

### OUTPUT

Generar:
- feature más accesible
- navegación mejorada
- compliance básica a11y

---

# Code Review - Prompt
# CONTEXT

Se realizaron múltiples tareas relacionadas con la nueva feature `position` (kanban de candidatos para procesos de contratación).

Tu misión es realizar un Code Review técnico, arquitectónico, visual y funcional COMPLETO sobre TODOS los cambios implementados.

Antes de iniciar el review, consumir obligatoriamente TODA la Source of Truth ubicada en:

`prompts/frontend-source-of-truth`

Especialmente:

- `README.md`
- `architecture.md`
- `frontend-rules.md`
- `code-quality.md`
- `styling-guidelines.md`
- `security-guidelines.md`
- `api-standards.md`
- `performance-guidelines.md`
- `accessibility-guidelines.md`
- `state-management.md`
- `eslint-prettier.md`
- `engineering-playbook.md`
- `technical-debt.md`

# FEATURE CONTEXT

La feature implementada incluye:

1. Routing hacia `/positions/:id`
2. Shell/layout de página `position`
3. Integración API:
   - `GET /positions/:id/interviewFlow`
   - `GET /positions/:id/candidates`
   - `PUT /candidates/:id/stage`
4. Render dinámico del kanban
5. Candidate cards
6. Drag & Drop
7. Persistencia de cambios
8. Loading/error/empty states
9. Responsive mobile
10. Accessibility improvements
11. Cleanup/refactor final

# GOAL

Realizar un review profundo para detectar:

- Bugs
- Riesgos técnicos
- Problemas arquitectónicos
- Anti-patterns
- Violaciones a la Source of Truth
- Problemas de accesibilidad
- Problemas de performance
- Riesgos de seguridad
- Problemas responsive
- Código duplicado
- Problemas de mantenibilidad
- Violaciones KISS
- Problemas de separación de responsabilidades
- Riesgos futuros de escalabilidad

# REVIEW REQUIREMENTS

El review debe analizar:

---

## 1. Arquitectura

Validar:

- Consistencia con arquitectura existente
- Separación de concerns
- Escalabilidad
- Reutilización
- Responsabilidades correctas
- Acoplamiento
- Cohesión
- Predictibilidad

Identificar:
- Over-engineering
- Under-engineering
- Código muerto
- Smells arquitectónicos

---

## 2. Routing

Validar:

- Navegación correcta
- Uso correcto del router
- Manejo de params
- Back navigation
- Deep linking
- URLs consistentes

---

## 3. API Layer

Validar:

- Manejo correcto de requests
- Manejo de errores
- Race conditions
- Duplicación de lógica
- Hardcoded URLs
- Manejo de loading
- Cancelación de requests si aplica
- Payload correctness

---

## 4. State Management

Validar:

- Flujo de datos
- Estado derivado innecesario
- Side effects
- Re-renders
- Optimización básica
- Estado local vs global
- Predictibilidad

---

## 5. Drag & Drop

Validar:

- UX
- Performance
- Consistencia visual
- Manejo de edge cases
- Estado corrupto
- Persistencia correcta
- Rollbacks
- Re-renders innecesarios

---

## 6. Component Design

Validar:

- Reusabilidad
- Props limpias
- Componentes demasiado grandes
- Separación UI/lógica
- Naming
- Encapsulación
- Legibilidad

---

## 7. Styling & Responsive

Validar:

- Responsive real
- Mobile-first
- Overflow issues
- Scroll issues
- Container behavior
- Consistencia visual
- Reutilización de estilos
- Violaciones al Design System

---

## 8. Accessibility (a11y)

Validar:

- Keyboard navigation
- Focus management
- Semantic HTML
- ARIA labels
- Screen reader support
- Contraste
- Touch targets
- Drag & drop accessibility

---

## 9. Security

Validar:

- XSS risks
- Inputs inseguros
- Hardcoded endpoints
- Sanitización
- Manejo de datos inseguros
- Exposición innecesaria de errores
- Riesgos OWASP frontend

---

## 10. Performance

Validar:

- Re-renders innecesarios
- Componentes pesados
- Memoization innecesaria o faltante
- Keys incorrectas
- Expensive computations
- Bundle impact
- Lazy loading opportunities

---

## 11. Code Quality

Validar:

- Clean code
- KISS
- DRY
- SOLID frontend
- Readability
- Maintainability
- Dead code
- Duplicaciones
- ESLint violations
- Prettier consistency

---

## 12. UX

Validar:

- Estados vacíos
- Estados de error
- Feedback visual
- Smooth interactions
- UX del drag & drop
- UX mobile
- Consistencia visual

# OUTPUT FORMAT

El review debe entregarse en formato estructurado Markdown.

Usar esta estructura:

# Executive Summary

- Estado general
- Riesgo general
- Calidad general
- Recomendación general

---

# Critical Issues

Problemas bloqueantes o peligrosos.

Formato:

| Severidad | Archivo | Problema | Impacto | Recomendación |
|---|---|---|---|---|

---

# Major Issues

Problemas importantes no bloqueantes.

---

# Minor Issues

Problemas menores o mejoras recomendadas.

---

# Architecture Review

Evaluación arquitectónica completa.

---

# Security Review

Evaluación OWASP frontend.

---

# Accessibility Review

Evaluación a11y.

---

# Performance Review

Evaluación performance.

---

# Responsive Review

Evaluación mobile/responsive.

---

# Code Quality Review

Evaluación clean code.

---

# Positive Findings

Buenas decisiones encontradas.

---

# Technical Debt Detected

Nueva deuda técnica introducida.

---

# Final Recommendation

Clasificar el resultado final como:

- APPROVED
- APPROVED WITH CHANGES
- REQUEST CHANGES

y justificar detalladamente.

# IMPORTANT RULES

- NO inventar problemas inexistentes
- Basarse SOLO en código real
- Ser extremadamente técnico
- Ser específico
- Referenciar archivos concretos
- Referenciar patrones concretos
- Referenciar riesgos reales
- NO dar feedback genérico
- Priorizar mantenibilidad y escalabilidad
- Mantener objetividad técnica