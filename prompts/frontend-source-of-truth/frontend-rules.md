# Frontend Engineering Rules

Estas reglas combinan el estado real del proyecto con guardrails obligatorios para cualquier cambio nuevo.

## Reglas de Arquitectura

### Hacer

- Resolver primero el conflicto entre `App.tsx` y `App.js` antes de agregar nuevas paginas.
- Mantener una sola fuente para el router.
- Centralizar toda llamada HTTP de una feature en una capa de servicio o hook.
- Modelar datos de dominio con tipos compartidos cuando una feature use TypeScript.
- Extraer subcomponentes cuando un componente mezcle formulario, upload y persistencia.

### No hacer

- No crear un tercer entrypoint o un segundo router.
- No mezclar `fetch` y `axios` dentro de la misma feature.
- No agregar datos mock en componentes de pagina cuando la feature ya dependa de backend.
- No introducir estado global hasta que exista una necesidad transversal real.

## Reglas de Componentes

### Hacer

- Usar `PascalCase` para componentes.
- Separar componentes de pagina de componentes reutilizables.
- Mantener props explicitas y pequenas.
- Encapsular side effects en handlers nombrados o custom hooks.
- Preferir componentes controlados para formularios complejos.

### No hacer

- No mutar arrays u objetos de estado de manera indirecta si el flujo puede aislarse mejor.
- No anidar elementos interactivos, por ejemplo `Link` envolviendo `Button`.
- No hardcodear mensajes de error de backend en multiples componentes.

## Reglas de Estilos

- Usar Bootstrap como base solo mientras no exista un design system propio.
- Cualquier nuevo color, spacing o sombra debe pasar primero por tokens CSS centralizados.
- Evitar `style={{ ... }}` salvo excepciones muy pequenas y justificadas.
- No introducir otra libreria de estilos sin decision arquitectonica explicita.

## Reglas de Seguridad

- No consumir APIs nuevas con `http://localhost` hardcodeado.
- No almacenar tokens o datos sensibles en `localStorage` sin una decision formal.
- No interpolar HTML sin sanitizacion.
- No exponer errores tecnicos crudos al usuario.

## Reglas de Performance

- Las futuras rutas deben considerar `lazy loading`.
- Evitar recalculos de payload dentro del render.
- Subidas de archivo y submits deben tener estados de carga y error visibles.
- No cargar librerias adicionales pesadas sin justificar bundle impact.

## Reglas de Pull Request

Como el repositorio no muestra una convencion formal de PRs o commits, estas reglas se proponen como base oficial:

1. Cada PR debe declarar si toca router, API, estilos o contratos.
2. Cada PR debe listar riesgos y evidencia de prueba manual.
3. Si agrega endpoints, debe actualizar `api-standards.md`.
4. Si cambia UI base, debe actualizar `styling-guidelines.md`.
5. Si deja deuda tecnica consciente, debe registrar un item en `technical-debt.md`.
