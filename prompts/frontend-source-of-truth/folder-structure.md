# Folder Structure

## Estructura Real

```txt
frontend/
  package.json
  package-lock.json
  tsconfig.json
  public/
    index.html
    manifest.json
    robots.txt
    favicon.ico
    logo192.png
  src/
    App.js
    App.tsx
    App.css
    index.tsx
    index.css
    reportWebVitals.ts
    react-app-env.d.ts
    assets/
      lti-logo.png
    components/
      AddCandidateForm.js
      FileUploader.js
      Positions.tsx
      RecruiterDashboard.js
    services/
      candidateService.js
```

## Responsabilidad por Folder

| Ruta | Responsabilidad actual | Observaciones |
| --- | --- | --- |
| `frontend/public` | Shell HTML estatico y assets PWA de CRA | Sigue con metadatos genericos |
| `frontend/src` | Bootstrap de app, estilos globales y componentes | Mezcla entrypoints y vistas |
| `frontend/src/assets` | Assets importables por bundler | Solo contiene un logo |
| `frontend/src/components` | Paginas y widgets | No hay separacion entre page components y shared components |
| `frontend/src/services` | Capa de integracion backend | Existe un solo servicio, no usado y con dependencia faltante |

## Convenciones Observadas

- Componentes en `PascalCase`.
- Servicios en `camelCase`.
- No hay sufijos por tipo de componente como `Page`, `Form`, `Card`, `Modal`.
- No hay estructura por feature.
- No hay carpeta `hooks`, `utils`, `types`, `constants` ni `api`.

## Separacion de Concerns Actual

### Lo que si existe

- Una carpeta `services` separada de `components`.
- Un folder `assets` para imagenes.
- Un `public/index.html` estandar de CRA.

### Lo que no existe

- Separacion entre componentes de pagina y componentes reutilizables.
- Contratos tipados compartidos para dominio.
- Capa API centralizada.
- Manejo central de errores.
- Tokens, tema o design system.

## Regla Propuesta de Crecimiento

Si el frontend sigue creciendo, esta es la estructura compatible con el codigo actual y mas facil de adoptar sin reescritura total:

```txt
src/
  app/
    router/
    providers/
  features/
    candidates/
      components/
      hooks/
      services/
      types/
    positions/
      components/
      services/
      types/
  shared/
    components/
    styles/
    utils/
    types/
  assets/
```

## Que debe vivir en cada capa

| Capa | Debe contener | No debe contener |
| --- | --- | --- |
| `app` | router, providers, bootstrap global | logica de negocio de una feature |
| `features/*/components` | vistas y formularios de una feature | llamadas HTTP hardcodeadas fuera del servicio de la feature |
| `features/*/services` | requests, adaptadores y mapeos | JSX |
| `shared/components` | piezas UI reutilizables | logica acoplada a una sola feature |
| `shared/styles` | tokens, variables, resets | reglas puntuales de una pagina |
