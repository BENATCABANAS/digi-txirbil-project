# Diario de prompts

> Una entrada por sesión de clase (o por tarea importante). Este diario **cuenta para la nota** (bloque «Proceso»): demuestra que diriges a la IA y no al revés.
> Copia la plantilla, rellénala y deja la más reciente arriba.

---

## Plantilla

### Sesión N · dd/mm/aaaa · Sprint X
**Objetivo de la sesión:** _qué querías conseguir_

**Prompts principales** (copia literal de los 2–3 más importantes):
```
...
```

**Resultado:** ✅ Funciona / ⚠️ Funciona a medias / ❌ No funciona
_Qué hizo la IA, en tus palabras._

**Problemas y cómo los resolví:**
_Error → qué le dije a la IA → solución. Si la IA se equivocó o inventó algo, apúntalo._

**Lo que he aprendido:** _un concepto nuevo explicado en 1–2 frases (p. ej. qué es una variable de entorno)._

**Commits:** `feat: ...`, `fix: ...`

---

## Sesión · 11/12/2026 · Revisión de entregables del Sprint 1

**Objetivo de la sesión:** revisar la sección «Entregables» y comprobar el estado real de la web TXIRBIL Planta 4.0 en GitHub y Vercel.

**Prompts principales:**
```
Necesito que me cambies el apartado 1 y el 3 del README.
Necesito que todo lo que te he mandado antes lo hagas en mi web de GitHub.
```

**Resultado:** ⚠️ Funciona a medias.

- Se revisó el repositorio y se confirmó que ya existen la portada pública, las rutas de acceso y registro, el panel privado y las secciones de órdenes, partes e incidencias, calidad y asistente.
- Se comprobó que la navegación privada está protegida mediante sesión de Supabase y que la interfaz principal y los formularios consultados están en español.
- Se completaron los apartados 1 y 3 del README con la descripción del proyecto, el flujo de acceso y un diagrama de arquitectura.
- Se actualizó la URL de producción documentada en el README. Vercel confirmó un despliegue de producción en estado READY para el commit anterior; queda comprobar el despliegue que se inicia con el último cambio del README.
- Las pantallas de varias secciones privadas son todavía de presentación. No se han dado por terminados los formularios, los datos reales, los KPI ni la integración con Gemini.
- Las políticas SQL temporales de acceso del Sprint 2 son permisivas y deben sustituirse por políticas RLS por rol antes de usar datos reales.
- No se han probado altas, inicio de sesión ni recuperación de contraseña con una cuenta real ni con la configuración del proyecto Supabase.

**Problemas y cómo los resolví:**
- La dirección de producción escrita anteriormente en el README no coincidía con el alias de producción comprobado en Vercel. Se sustituyó por el alias estable de la rama principal.
- La revisión de código no sustituye una prueba con credenciales reales; se deja constancia de esta limitación para no afirmar que la autenticación está validada de extremo a extremo.

**Lo que he aprendido:** un despliegue en estado READY confirma que Vercel ha publicado esa versión, pero no demuestra por sí solo que los formularios y la conexión a la base de datos funcionen con credenciales reales. Las políticas RLS son las reglas que limitan qué filas puede consultar o modificar cada usuario.

**Commits revisados y realizados:**
- `docs: completar apartados 1 y 3 del README`
- `docs: corregir URL pública de producción`

---

<!-- Tus entradas empiezan aquí -->
