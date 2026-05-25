# Performance Guidelines

## Estado Actual Observado

| Area | Estado | Evidencia |
| --- | --- | --- |
| Code splitting | Solo import dinamico en `web-vitals` | `reportWebVitals.ts` |
| Lazy loading de rutas | No | `App.js` importa paginas de forma estatica |
| Memoization | No | ausencia de `memo`, `useMemo`, `useCallback` |
| Virtualization | No aplica aun | no hay listas grandes reales |
| Caching | No | cada request es directa |
| Image optimization | No visible | logo local importado sin pipeline especifica |
| Abort/cancel | No | ausencia de `AbortController` |

## Lectura Tecnica

El frontend actual es pequeno, por lo que la mayor parte de los problemas de performance son potenciales, no presentes hoy. Aun asi, ya hay dos areas donde conviene fijar reglas:

- formularios con payload creciente
- rutas/paginas que podrian aumentar cuando el shell real quede consolidado

## Riesgos

1. No existe cancelacion de requests si el usuario navega durante upload o submit.
2. `react-datepicker` y `react-bootstrap` cargan de forma global aunque solo se usan en vistas puntuales.
3. Si el entrypoint activo sigue siendo `App.tsx`, parte del bundle funcional podria quedar huerfano o sin uso.

## Reglas Obligatorias

- Introducir `React.lazy` para nuevas paginas de nivel ruta una vez se resuelva el shell principal.
- Evitar computar transformaciones grandes dentro del render; preparar payloads en handlers o utilidades.
- Agregar estados de carga consistentes en operaciones async.
- Toda integracion nueva de archivos o listas debe considerar cancelacion o bloqueo de doble submit.

## Reglas Propuestas para Escalabilidad

| Tema | Regla |
| --- | --- |
| Rutas | lazy loading por pagina |
| Formularios | prevenir dobles submits |
| Requests | considerar `AbortController` o capa equivalente |
| Imagenes | comprimir assets y evitar imports innecesarios |
| Librerias | revisar costo antes de sumar dependencias UI |

## Medicion

El proyecto ya incluye `web-vitals`, pero no lo conecta a analytics ni logging. Si se decide medir performance real:

1. definir destino de metricas
2. activar `reportWebVitals` con handler real
3. documentar presupuestos de bundle y LCP
