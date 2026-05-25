# Security Guidelines

## Estado Actual Observado

| Area | Estado | Evidencia |
| --- | --- | --- |
| Transporte | Requests a `http://localhost:3010` | `AddCandidateForm.js`, `FileUploader.js`, `candidateService.js` |
| Autenticacion | No visible en frontend | no hay auth guards, token storage ni login |
| Headers custom | Solo `Content-Type` para JSON | `AddCandidateForm.js` |
| Sanitizacion | No hay capa dedicada | ausencia de helpers/validators |
| Manejo de errores | Mensajes genericos en submit; `console.error` en upload | `AddCandidateForm.js`, `FileUploader.js` |
| CSRF/XSS | No hay defensas explicitas en frontend | ausencia de implementacion |
| Clickjacking | No hay evidencia en frontend; depende del servidor | fuera del alcance del codigo actual |

## Riesgos Detectados

1. Endpoints hardcodeados impiden enforcement por entorno y favorecen malas practicas de transporte.
2. No existe abstraccion para headers comunes, auth futura o tratamiento uniforme de errores.
3. El upload de CV no valida tipo o tamano de archivo en cliente.
4. Los errores de upload solo se registran en consola y no se muestran al usuario.
5. No hay validacion o sanitizacion previa de campos de texto libres como `address`.

## Reglas Obligatorias

### API y transporte

- `Regla Propuesta`: toda URL de backend debe salir de variables de entorno publicas controladas por build.
- `Regla Propuesta`: usar `https` fuera de desarrollo local.
- `Regla Propuesta`: centralizar headers y estrategia de errores.

### XSS

- No usar `dangerouslySetInnerHTML`.
- Escapar contenido dinamico usando el render estandar de React.
- No renderizar respuestas HTML del backend sin sanitizacion explicita.

### CSRF

- Si el backend evoluciona a cookies de sesion, agregar proteccion CSRF en la capa HTTP.
- No asumir que por ser SPA el riesgo no existe.

### Tokens y storage

- Como hoy no hay auth, no crear almacenamiento de tokens de forma ad hoc.
- Si se incorpora autenticacion, documentar la estrategia antes de persistir credenciales en navegador.

### Uploads

- Validar extension y tamano del archivo antes de `fetch`.
- Mostrar feedback de error al usuario, no solo en consola.
- No confiar en la validacion del frontend como unica barrera.

## OWASP Frontend Checklist Adaptado al Proyecto

| Control | Estado actual | Accion requerida |
| --- | --- | --- |
| Configuracion por entorno | No | mover base URL a `.env` |
| Escape por defecto | Si, por React | mantenerlo |
| Sanitizacion de inputs | Parcial | agregar validadores de entrada |
| Politica de errores | Parcial | evitar mensajes tecnicos y estandarizar fallback |
| Validacion de upload | No | validar mime, extension y size |
| Secrets en cliente | No detectados | mantener asi |

## Implementacion Correcta en Este Proyecto

La estrategia minima coherente con la base actual es:

1. Crear una `baseURL` por entorno.
2. Mover llamadas HTTP a una capa unica.
3. Incorporar validacion de formularios y archivos antes del submit.
4. Mostrar errores controlados al usuario y reservar detalle tecnico para logging.
