# Styling Guidelines

## Estado Actual Observado

| Tema | Implementacion actual | Evidencia |
| --- | --- | --- |
| Estrategia principal | `react-bootstrap` + clases utilitarias Bootstrap | componentes en `frontend/src/components` |
| CSS global | `index.css` y `App.css` del template CRA | `frontend/src/index.css`, `frontend/src/App.css` |
| Tokens | No existen | ausencia de variables CSS o tema |
| Theming | No existe | ausencia de tema Bootstrap custom |
| Responsive | Grid Bootstrap con `Col md={...}` | `RecruiterDashboard.js`, `AddCandidateForm.js`, `Positions.tsx` |
| Container Queries | No existen | ausencia en CSS |
| Dark mode | No existe | ausencia de variantes |

## Sistema Visual Real

El sistema visual actual esta dominado por Bootstrap:

- layout con `Container`, `Row`, `Col`
- superficies con `Card`
- botones por `variant`
- sombras con `shadow` y `shadow-sm`
- espaciado con clases `mt-*`, `mb-*`, `p-*`

No hay design system propio. Tampoco hay capa de tokens semanticos para color, spacing, radius o elevacion.

## Gaps

1. El logo usa `style` inline en lugar de una regla central.
2. `App.css` sigue representando el starter de CRA y no el producto real.
3. No existe una paleta oficial del producto ni reglas de tipografia.
4. No hay contrato visual para estados de error, exito, carga o formularios dinamicos.

## Reglas Oficiales

### Base visual

- Mientras exista Bootstrap como base, todo nuevo layout debe usar su grid antes de introducir wrappers ad hoc.
- Toda personalizacion nueva debe vivir en una capa CSS propia y no en estilos inline repetidos.

### Tokens

- `Regla Propuesta`: crear `src/styles/tokens.css` para colores, espacios, radius, sombras y tipografia.
- `Regla Propuesta`: nombrar tokens de forma semantica, por ejemplo `--color-surface`, `--color-accent`, `--space-md`.

### Responsive

- Mantener mobile-first.
- Usar breakpoints de Bootstrap solo para layout.
- No mezclar media queries personalizadas innecesarias si el caso lo resuelve el grid.

### Formularios

- Campos dinamicos de educacion y experiencia deben seguir el mismo spacing vertical y orden visual.
- Los estados `loading`, `error` y `success` deben verse consistentes entre upload y submit.

### Evitar

- No agregar otra libreria CSS-in-JS sin una decision arquitectonica.
- No dejar clases del template CRA si no aportan al producto.
- No introducir colores arbitrarios por componente.

## Ejemplos Reales

| Caso | Implementacion actual | Lectura arquitectonica |
| --- | --- | --- |
| Layout principal | `Container` + `Row` + `Col` | Patron consistente y aceptable para el tamano actual |
| Estados visuales | `Alert`, `Spinner`, `badge` | Ya existe base reutilizable para feedback |
| Estilos globales | fuentes del sistema en `index.css` | No hay identidad visual propia todavia |
