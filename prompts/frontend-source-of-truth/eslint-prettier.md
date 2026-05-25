# ESLint and Prettier Standards

## Configuracion Actual

### ESLint

El proyecto declara:

```json
"eslintConfig": {
  "extends": ["react-app", "react-app/jest"]
}
```

Esto significa:

- usa la configuracion por defecto de Create React App
- no hay reglas custom de imports, naming o complejidad
- no hay archivo `.eslintrc` dedicado en `frontend`

### Prettier

- No existe `.prettierrc`, `prettier.config.*` ni integracion visible en scripts.

## Estado Real de Estandares

| Tema | Estado |
| --- | --- |
| Lint base React | Si |
| Reglas custom de proyecto | No |
| Import ordering | No formalizado |
| Naming de archivos | Parcialmente consistente |
| Max complexity | No configurado |
| Formato automatico | No formalizado |

## Implicaciones

- El proyecto depende del baseline de CRA, pero no impone estandares propios.
- La mezcla `JS` + `TS` vuelve mas importante tener reglas explicitas de naming, imports y dead code.
- La ausencia de Prettier aumenta el riesgo de estilo inconsistente a medida que crezca el equipo.

## Reglas Oficiales Propuestas

### ESLint

- Mantener `react-app` como base mientras siga CRA.
- Agregar reglas para:
  - imports no usados
  - import ordering
  - evitar console logs en produccion
  - complejidad maxima por funcion

### Prettier

- Incorporar Prettier con una configuracion unica del repo.
- Ejecutarlo antes de mergear cualquier cambio significativo de UI o formularios.

### Naming

| Elemento | Regla propuesta |
| --- | --- |
| Componentes | `PascalCase` |
| Hooks | `useXxx` |
| Servicios | `camelCase` con sufijo `Service` o nombre de dominio claro |
| Tipos | `PascalCase` |
| Archivos de pagina | sufijo `Page` cuando exista separacion por paginas |

## Gaps a Corregir

1. El script de tests no coincide con los archivos realmente presentes.
2. No hay integracion entre linting, formateo y flujo de PR.
3. No existe una regla visible para migracion progresiva de JS a TS.
