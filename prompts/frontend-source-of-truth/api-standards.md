# API Standards

## Endpoints Observados en el Codigo

| Endpoint | Metodo | Consumidor | Payload |
| --- | --- | --- | --- |
| `http://localhost:3010/candidates` | `POST` | `AddCandidateForm.js` | JSON con candidato, educaciones, experiencias y metadata de CV |
| `http://localhost:3010/upload` | `POST` | `FileUploader.js` | `FormData` con `file` |
| `http://localhost:3010/upload` | `POST` | `candidateService.js` | `FormData` |
| `http://localhost:3010/candidates` | `POST` | `candidateService.js` | JSON |

## Capa de API Actual

### Implementada hoy

- llamadas directas con `fetch` en componentes
- transformacion del payload dentro del componente
- manejo manual de estados HTTP por status code

### Gap detectado

- existe `frontend/src/services/candidateService.js`, pero:
  - no se usa desde los componentes
  - depende de `axios`
  - `axios` no aparece en `frontend/package.json`
- no existen interceptors, adapters ni middleware frontend para auth, retries o headers comunes

## Reglas Obligatorias

### Base URL

- `Regla Propuesta`: toda URL debe salir de una constante o variable de entorno.
- No repetir la base URL en multiples archivos.

### Contratos

- Mantener la serializacion de fechas de forma centralizada.
- Definir tipos de request y response en cuanto el flujo pase a TypeScript real.
- No depender de `any` ni de respuestas implicitas del backend en features nuevas.

### Errores

- Estandarizar manejo de:
  - error de red
  - error 4xx validable por usuario
  - error 5xx no recuperable
- No mostrar el mensaje tecnico crudo del backend directamente.

### Uploads

- La respuesta de upload debe mapearse a un contrato conocido antes de guardarse en el estado del formulario.
- Validar `filePath` y `fileType` antes de componer el payload final.

## Validation Standards

### Estado actual

- Validacion HTML basica con `required`.
- Validacion implicita de email por `type="email"`.
- No hay validacion asincrona.
- No hay sanitizacion previa al submit.

### Reglas Propuestas

| Tema | Regla |
| --- | --- |
| Validacion sincrona | validar required, formato, longitud y fechas antes de `fetch` |
| Validacion asincrona | usarla solo si backend expone checks reales |
| UX de error | mostrar mensajes por campo y resumen global |
| Sanitizacion | normalizar strings, trim y valores vacios antes del payload |

## Ejemplo de Evolucion Compatible

```ts
type CandidateApi = {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  address?: string;
  educations: Array<{ institution: string; title: string; startDate: string; endDate: string }>;
  workExperiences: Array<{ company: string; position: string; startDate: string; endDate: string }>;
  cv: null | { filePath: string; fileType: string };
};
```
