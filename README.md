# TXIRBIL Planta 4.0

> Plataforma web de gestión de planta para **TXIRBIL Mecanizados S.L.** (empresa ficticia)
> Proyecto de **Digitalización aplicada a los sectores productivos** · 2ª evaluación

| | |
|---|---|
| **Autor/a** |BEÑAT CABANAS LOURIDO |
| **Web publicada** |_https://digi-txirbil-project-nine.vercel.app/ |
| **Usuarios de prueba** | _ |

---

## 1. Qué es

TXIRBIL Mecanizados S.L. es un taller familiar de mecanizado de precisión por subcontratación, ubicado en Bizkaia.

TXIRBIL Planta 4.0 busca sustituir el seguimiento tardío en papel y Excel por una gestión digital de producción, calidad y órdenes de fabricación.

La plataforma está dirigida a dirección y calidad para consultar información de planta, y al personal de taller para registrar su actividad.

La web ya cuenta con portada pública, acceso con Supabase y estructura inicial de las secciones privadas; los módulos de datos e IA siguen en desarrollo.

## 2. Funcionalidades
_Marca lo que está terminado y añade capturas en `docs/capturas/`._

- [ ] Portada e identidad visual
- [ ] Inicio de sesión y roles (dirección, calidad, operario, cliente)
- [ ] Consulta de órdenes de fabricación
- [ ] Formulario de parte de producción e incidencias
- [ ] Panel de control con KPI (OEE, rechazo, OTD, no calidad)
- [ ] Clasificador de incidencias con IA
- [ ] Asistente «Pregunta a la planta»
- [ ] Aviso legal, privacidad y cookies

## 3. Arquitectura

```mermaid
flowchart LR
    Browser["Navegador<br/>ordenador o móvil"]
    Vercel["Vercel<br/>Next.js App Router"]
    Proxy["Proxy de Next.js<br/>sesión y acceso"]
    Supabase["Supabase<br/>Auth + PostgreSQL con RLS"]
    FutureAI["Integración de IA<br/>pendiente de implementar"]
    Gemini["Google Gemini"]

    Browser -->|"HTTPS"| Vercel
    Browser -->|"Autenticación con clave publicable"| Supabase
    Vercel --> Proxy
    Proxy <-->|"Supabase SSR y cookies"| Supabase
    Vercel -.-> FutureAI
    FutureAI -.->|"Solo desde el servidor"| Gemini
```

- `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` se configuran en `.env.local` para desarrollo y en las variables de entorno de Vercel para producción. La clave publicable puede estar en el navegador; los permisos de datos deben aplicarse con RLS en Supabase.
- La integración con Gemini todavía no está conectada en el código. Cuando se implemente, `GOOGLE_GENERATIVE_AI_API_KEY` y `GEMINI_MODEL` deben guardarse en `.env.local` y en las variables de entorno de Vercel, y usarse únicamente desde el servidor. Nunca deben llevar el prefijo `NEXT_PUBLIC_`.
- La aplicación no debe exponer ni usar la clave `service_role` en el navegador.

## 4. Datos y analítica
_Tablas usadas, KPI calculados y las 3 conclusiones de negocio más importantes que has descubierto._

## 5. Seguridad
_Roles, políticas RLS, gestión de secretos y resumen de la auditoría (enlace a `docs/checklist-seguridad.md`)._

## 6. Inteligencia artificial
_Qué hace la IA, qué modelo se usa, qué datos se le envían y cuáles no, el system prompt, la precisión medida y la clasificación de riesgo según el AI Act._

## 7. Proceso
- Diario de prompts: [`docs/diario-de-prompts.md`](docs/diario-de-prompts.md)
- Fichas de sprint: [`docs/sprints/`](docs/sprints/)

## 8. Tecnologías
Next.js · TypeScript · Tailwind CSS · shadcn/ui · Supabase · Vercel · Recharts · Vercel AI SDK · Google Gemini · GitHub Copilot

---
<sub>Plantilla basada en el *Next.js + Supabase Starter* (MIT). Para la puesta en marcha, consulta [`docs/00-guia-de-arranque.md`](docs/00-guia-de-arranque.md).</sub>
