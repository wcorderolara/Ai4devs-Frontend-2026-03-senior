# Technical Debt

## Prioridad Alta

| Deuda | Descripcion | Impacto |
| --- | --- | --- |
| Resolver `App.tsx` vs `App.js` | Unificar entrypoint y router | Critico |
| Eliminar o integrar `candidateService.js` | Hoy es codigo muerto y usa una dependencia no declarada | Alto |
| Externalizar base URL | Reemplazar `http://localhost:3010` hardcodeado | Alto |
| Hacer ejecutable el flujo de tests | Corregir script o crear config real | Alto |
| Definir estrategia de entorno | `dotenv` esta declarado pero no existe consumo real de variables | Alto |

## Prioridad Media

| Deuda | Descripcion | Impacto |
| --- | --- | --- |
| Migracion progresiva a TypeScript | Tipar componentes de negocio | Medio |
| Separar UI y capa de datos | Reducir acoplamiento en formularios | Medio |
| Limpiar template CRA | Quitar `App.css`, `App.tsx`, `README` y metadatos genericos si no aplican | Medio |
| Accesibilidad de navegacion y feedback | Corregir nesting interactivo y estados aria-live | Medio |

## Prioridad Baja

| Deuda | Descripcion | Impacto |
| --- | --- | --- |
| Definir tokens visuales | Crear base para consistencia UI | Bajo |
| Activar medicion real de `web-vitals` | Pasar de plantilla a observabilidad util | Bajo |
| Formalizar convencion de commits/PRs | Mejorar gobernanza del frontend | Bajo |

## Notas de Gobernanza

- Este backlog debe actualizarse cada vez que una PR deje deuda tecnica consciente.
- Si una deuda cambia la Source of Truth, actualizar tambien el documento tematico correspondiente.
