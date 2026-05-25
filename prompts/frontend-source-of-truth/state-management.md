# State Management

## Estado Actual

| Tipo de estado | Implementacion | Ubicacion |
| --- | --- | --- |
| Estado de formulario | `useState` con objeto `candidate` | `AddCandidateForm.js` |
| Estado UI de feedback | `error`, `successMessage`, `loading`, `fileName` | `AddCandidateForm.js`, `FileUploader.js` |
| Estado global | No existe | n/a |
| Datos remotos cacheados | No existe | n/a |
| Context | No existe | n/a |
| Reducers | No existe | n/a |

## Flujo de Datos

### AddCandidateForm

1. Usuario captura datos personales.
2. Usuario agrega bloques de educacion y experiencia.
3. `FileUploader` sube el CV y devuelve metadata al padre.
4. `handleSubmit` transforma fechas a `YYYY-MM-DD`.
5. Se envia el payload a `/candidates`.
6. El componente actualiza mensajes de exito o error localmente.

### FileUploader

1. Usuario selecciona archivo.
2. Estado local guarda `file` y `fileName`.
3. `handleFileUpload` envia `FormData` a `/upload`.
4. El componente notifica al padre via `onUpload`.

## Evaluacion Arquitectonica

### Lo que funciona bien para el tamano actual

- El estado local evita sobreingenieria.
- Los handlers tienen nombres explicitos.
- El payload se prepara justo antes del submit.

### Limites actuales

- `candidate` concentra demasiado: datos de dominio, UI y referencia de upload.
- Los bloques dinamicos usan strings de seccion (`educations`, `workExperiences`) en lugar de abstracciones tipadas.
- No hay separacion entre estado de red y estado de formulario.
- No existe estrategia para errores de campo.

## Reglas Oficiales

- Mantener estado local mientras una feature no necesite compartir datos entre paginas.
- Si una feature agrega fetch reutilizable, encapsularlo en servicio o hook y no directamente en la vista.
- Si un formulario supera un solo componente contenedor, extraer subcomponentes y tipos.
- No introducir Redux, Zustand u otra libreria global sin un caso transversal documentado.

## Regla Propuesta para Evolucion

Cuando el formulario de candidatos crezca, el siguiente paso natural es:

1. extraer `useCandidateForm`
2. separar `EducationSection` y `WorkExperienceSection`
3. centralizar serializacion de fechas
4. unificar estados `loading/error/success`
