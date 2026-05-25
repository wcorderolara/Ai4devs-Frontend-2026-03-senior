# Engineering Playbook

## Onboarding Rapido

1. Revisar `architecture.md` para entender el shell, stack y riesgos actuales.
2. Revisar `folder-structure.md` antes de crear nuevos archivos.
3. Revisar `api-standards.md` si el cambio toca backend.
4. Revisar `styling-guidelines.md` y `accessibility-guidelines.md` si el cambio toca UI.

## Como Extender el Frontend Sin Romper la Base

### Nueva pagina

1. Resolver primero cual es el `App` canonico.
2. Agregar la ruta en un solo router.
3. Crear pagina y subcomponentes de la feature en una estructura consistente.
4. Si hay fetch, encapsularlo fuera del JSX.

### Nuevo formulario

1. Definir shape del estado.
2. Separar validacion, serializacion y submit.
3. Mostrar feedback consistente de carga, exito y error.
4. Garantizar labels y foco accesible.

### Nueva integracion API

1. Reusar una sola `baseURL`.
2. Definir contrato de request/response.
3. Tratar errores por categoria, no por mensaje ad hoc.
4. Evitar que el componente conozca detalles de transporte.

## Checklist de PR

- El cambio usa el router oficial y no crea rutas paralelas.
- No agrega endpoints hardcodeados.
- No introduce otra estrategia de estilos.
- No deja componentes con UI y persistencia mezcladas si la feature ya es mediana.
- Actualiza esta documentacion si cambia la arquitectura o las reglas.

## Convenciones Inferibles de Commits

No hay suficiente historial para inferir una convencion real. Solo existe un commit visible para `frontend`:

- `Initial commit`

Por lo tanto, cualquier estandar de commit futuro debe definirse de forma explicita y no asumirse desde el historial actual.
