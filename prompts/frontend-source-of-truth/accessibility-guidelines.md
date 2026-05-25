# Accessibility Guidelines

## Estado Actual Observado

| Area | Estado | Evidencia |
| --- | --- | --- |
| HTML semantico | Parcial | uso de `h1`, `h2`, labels y botones |
| Formularios etiquetados | Parcial | `Form.Group` + `Form.Label` en `AddCandidateForm.js` |
| Navegacion por teclado | Parcial | elementos nativos focusables; sin manejo custom de foco |
| ARIA | Muy limitada | `aria-label` y `aria-describedby` en `FileUploader.js` |
| Screen reader feedback | Parcial | `Alert` y textos visibles, pero sin regiones en vivo |
| Color contrast | No verificado por tooling | depende de Bootstrap default |

## Hallazgos

1. `Link` envolviendo `Button` en `RecruiterDashboard.js` crea nesting de elementos interactivos no recomendado.
2. `FileUploader.js` usa `aria-describedby="basic-addon2"` sin un elemento con ese `id`.
3. El spinner de upload tiene `role="status"`, pero no hay texto accesible asociado al estado de carga.
4. No hay manejo de foco tras submit exitoso o fallido.
5. Los formularios dinamicos no anuncian insercion o eliminacion de secciones.

## Reglas Obligatorias

### Semantica

- Usar siempre elementos nativos correctos antes de emular interaccion con `div`.
- No anidar `button` dentro de `a` ni `a` dentro de `button`.

### Formularios

- Todo input nuevo debe tener label visible o `aria-label` justificado.
- Los errores deben asociarse programaticamente al campo cuando aplique.
- Los campos dinamicos deben tener texto o encabezado que identifique cada bloque.

### Estados y feedback

- Los mensajes de exito y error deben anunciarse en una region `aria-live`.
- Los loaders deben tener texto accesible, no solo spinner visual.
- Tras un error de submit, el foco debe ir al primer error o al bloque de feedback.

### Testing a11y

- `Regla Propuesta`: agregar pruebas con `@testing-library/react` centradas en labels, roles y flujo por teclado.
- `Regla Propuesta`: incorporar un chequeo automatizado con `axe` cuando exista setup de tests.

## Mejoras Prioritarias

1. Reemplazar `Link` + `Button` por un solo elemento interactivo.
2. Corregir atributos ARIA huerfanos en upload.
3. Hacer accesibles los estados de carga, exito y error.
4. Asegurar foco y orden de tab razonable en secciones dinamicas.
