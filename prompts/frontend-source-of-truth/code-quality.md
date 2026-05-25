# Code Quality

## Principios Oficiales

### KISS

- Mantener componentes pequenos y con una sola responsabilidad visible.
- No introducir librerias de estado o formularios mientras `useState` siga siendo suficiente.

### SOLID aplicado al frontend

| Principio | Lectura para este proyecto |
| --- | --- |
| SRP | `AddCandidateForm` hoy viola parcialmente SRP porque mezcla UI, serializacion y persistencia |
| OCP | componentes como `Positions` son faciles de extender, pero su data mock limita el cambio controlado |
| LSP | no hay jerarquias complejas |
| ISP | props simples y pocas interfaces hoy; mantener asi |
| DIP | falta inversion de dependencias en la capa HTTP |

### DRY

- No duplicar base URLs.
- No duplicar logica de upload entre componentes y servicios.
- No duplicar transformaciones de fechas en multiples vistas.

### Clean Code

- Nombres de handlers son claros.
- La mayor deuda viene por ubicacion de responsabilidades, no por legibilidad local.

## Anti-patrones Detectados

| Anti-patron | Evidencia | Riesgo |
| --- | --- | --- |
| Entry point duplicado | `App.tsx` y `App.js` | alto |
| Codigo muerto o no integrado | `candidateService.js` | alto |
| Dependencia faltante en codigo fuente | `axios` importado pero no declarado | alto |
| Logica de red dentro de componentes | `AddCandidateForm.js`, `FileUploader.js` | medio |
| Datos mock embebidos en pagina | `Positions.tsx` | medio |
| Template sin limpiar | `App.tsx`, `App.css`, `public/index.html`, `README.md` | medio |
| Test script inconsistente | `package.json` sin `jest.config.js` | medio |

## Riesgos Tecnicos

1. La funcionalidad de negocio puede no estar siendo renderizada por el import ambiguo.
2. La mezcla JS/TS diluye el valor de `strict: true`.
3. Cualquier cambio en backend exige tocar multiples puntos del frontend.
4. La falta de pruebas hace facil romper flujos basicos sin deteccion temprana.

## Recomendaciones Accionables

1. Unificar el shell principal en un solo `App`.
2. Elegir `fetch` o `axios`, no ambos.
3. Tipar el dominio de candidatos y posiciones.
4. Extraer la capa de red fuera de los componentes.
5. Limpiar artefactos de CRA no usados.

## Readability First

La base actual es facil de leer porque es corta. La prioridad no es “hacerla mas sofisticada”, sino evitar que el crecimiento copie los mismos acoplamientos:

- UI + request en el mismo componente
- estado de dominio + estado de red en el mismo objeto
- configuracion de entorno mezclada con implementacion
