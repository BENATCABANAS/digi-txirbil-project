# TXIRBIL Planta 4.0

> Plataforma web de gestión de planta para **TXIRBIL Mecanizados S.L.** (empresa ficticia)
> Proyecto de **Digitalización aplicada a los sectores productivos** · 2ª evaluación

| | |
|---|---|
| **Autor/a** | BEÑAT CABANAS LOURIDO |
| **Web publicada** | https://digi-txirbil-project-git-main-benat-cabanas.vercel.app/ |
| **Usuarios de prueba** | Pendientes de documentar |

---

## 1. Qué es

**TXIRBIL Mecanizados S.L.** es una empresa familiar ficticia de mecanizado de precisión por subcontratación, situada en la margen izquierda de Bizkaia. Fundada en 1994, fabrica piezas bajo plano para sectores industriales como el eólico, ferroviario, aeronáutico, hidráulico y sanitario.

**TXIRBIL Planta 4.0** es una plataforma web pensada para digitalizar la gestión diaria del taller. Su objetivo es centralizar la información de producción, órdenes de fabricación, incidencias y calidad, reduciendo la dependencia del papel y de hojas de cálculo que se actualizan con retraso.

La aplicación está desarrollada con una zona pública y otra privada:

- **Portada pública (/)**: presenta la empresa, sus sectores de actividad y el parque de ocho máquinas. Incluye el acceso a la plataforma.
- **Acceso (/auth/login)**: permite iniciar sesión con correo electrónico y contraseña.
- **Registro (/auth/sign-up)**: permite crear una cuenta. También existen las pantallas de recuperación y actualización de contraseña.
- **Zona privada (/protected)**: dispone de un menú de navegación para acceder al panel de control y a las secciones de órdenes de fabricación, partes e incidencias, calidad y asistente de IA.

La estructura de navegación y las pantallas iniciales de la zona privada ya están creadas. Algunas secciones todavía muestran una pantalla de presentación y están pendientes de incorporar sus consultas, formularios y datos reales. La conexión de autenticación con Supabase está integrada; la analítica avanzada y las funciones de inteligencia artificial continúan pendientes de desarrollo.

## 2. Funcionalidades
_Marca lo que está terminado y añade capturas en docs/capturas/._

- [ ] Portada e identidad visual
- [ ] Inicio de sesión y roles (dirección, calidad, operario, cliente)
- [ ] Consulta de órdenes de fabricación
- [ ] Formulario de parte de producción e incidencias
- [ ] Panel de control con KPI (OEE, rechazo, OTD, no calidad)
- [ ] Clasificador de incidencias con IA
- [ ] Asistente «Pregunta a la planta»
- [ ] Aviso legal, privacidad y cookies

## 3. Arquitectura

La aplicación utiliza Next.js con App Router y está desplegada en Vercel. El navegador recibe las páginas públicas y privadas; la autenticación y la gestión de sesión se realizan mediante Supabase Auth y cookies gestionadas por el proxy de Next.js.

```mermaid
flowchart TB
    Usuario["Usuario<br/>Navegador de ordenador o móvil"]
    subgraph Vercel["Vercel · Aplicación Next.js"]
        Web["Next.js App Router<br/>Portada y páginas privadas"]
        Proxy["proxy.ts<br/>Comprueba la sesión y renueva cookies"]
        Componentes["Componentes de interfaz<br/>Formularios y navegación"]
    end
    subgraph Supabase["Supabase"]
        Auth["Supabase Auth<br/>Registro e inicio de sesión"]
        DB[("PostgreSQL<br/>Datos de producción y calidad")]
    end
    Gemini["Google Gemini<br/>Integración futura, aún no conectada"]

    Usuario -->|"HTTPS"| Web
    Web --> Componentes
    Usuario <-->|"Formularios y sesión"| Auth
    Web --> Proxy
    Proxy <-->|"Supabase SSR y cookies"| Auth
    Web -.->|"Consultas de datos cuando se implementen"| DB
    Web -.->|"Integración futura desde el servidor"| Gemini
```

**Flujo de acceso y tecnologías:**

1. El usuario entra en la web publicada en Vercel. La portada pública está disponible sin iniciar sesión.
2. Para acceder a la zona privada, inicia sesión o crea una cuenta mediante los formularios de Supabase Auth.
3. El archivo proxy.ts utiliza lib/supabase/proxy.ts para comprobar las credenciales de sesión con supabase.auth.getClaims() y mantener las cookies actualizadas. Si no hay sesión, redirige a la pantalla de acceso.
4. La aplicación dispone de un cliente Supabase para el navegador (lib/supabase/client.ts) y otro para el servidor (lib/supabase/server.ts). Ambos utilizan la URL y la clave publicable configuradas como variables de entorno.
5. PostgreSQL almacena el esquema de máquinas, clientes, operarios, piezas, órdenes de fabricación, partes de producción, incidencias, inspecciones de calidad y mantenimientos. La seguridad por filas (RLS) está habilitada en el esquema. El archivo supabase/02-acceso-temporal-sprint2.sql contiene políticas temporales y permisivas para el Sprint 2: deben sustituirse por políticas específicas por rol en el Sprint 3 antes de considerar segura la información en producción.
6. La integración con Google Gemini está prevista, pero todavía no está conectada al código. Cuando se desarrolle, las llamadas se harán desde el servidor y la clave se guardará como secreto, nunca en el navegador.

**Variables de entorno:**

- NEXT_PUBLIC_SUPABASE_URL: URL del proyecto Supabase.
- NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: clave publicable de Supabase, utilizada por los clientes de navegador y servidor.
- GOOGLE_GENERATIVE_AI_API_KEY: clave secreta para Gemini, solo cuando se implemente la integración. No debe llevar el prefijo NEXT_PUBLIC_.
- GEMINI_MODEL: identificador del modelo de Gemini que se utilizará en el servidor.

Las variables se configuran en .env.local durante el desarrollo y en la configuración del proyecto de Vercel para producción. La clave service_role de Supabase nunca debe exponerse en el navegador.

## 4. Datos y analítica
_Tablas usadas, KPI calculados y las 3 conclusiones de negocio más importantes que has descubierto._

## 5. Seguridad
_Roles, políticas RLS, gestión de secretos y resumen de la auditoría (enlace a docs/checklist-seguridad.md)._

## 6. Inteligencia artificial
_Qué hace la IA, qué modelo se usa, qué datos se le envían y cuáles no, el system prompt, la precisión medida y la clasificación de riesgo según el AI Act._

## 7. Proceso
- Diario de prompts: [docs/diario-de-prompts.md](docs/diario-de-prompts.md)
- Fichas de sprint: [docs/sprints/](docs/sprints/)

## 8. Tecnologías
Next.js · TypeScript · Tailwind CSS · shadcn/ui · Supabase · Vercel · Recharts · Vercel AI SDK · Google Gemini · GitHub Copilot

---

<sub>Plantilla basada en el *Next.js + Supabase Starter* (MIT). Para la puesta en marcha, consulta [docs/00-guia-de-arranque.md](docs/00-guia-de-arranque.md).</sub>