# pos_MS

Frontend del sistema POS, construido con [Nuxt 4](https://nuxt.com) + Vue 3, Pinia para el estado de autenticación y Tailwind CSS para estilos.

## Requisitos previos

Las versiones indicadas como "usadas en desarrollo" son con las que se construyó y probó el proyecto; la columna "mínima" es la versión más baja que cumple los requisitos de las dependencias.

### Herramientas

| Herramienta | Versión usada en desarrollo | Mínima soportada | Notas |
|-------------|-----------------------------|------------------|-------|
| [Node.js](https://nodejs.org/) | **24.19.0** (LTS) | `22.22.3` (o `24.15.0`+ / `26.0.0`+) | Requisito de `nuxt@4.6.4` (`^22.22.3 \|\| ^24.15.0 \|\| >=26.0.0`). Node 20 y 22 anteriores a 22.22.3 **no** funcionan. |
| [pnpm](https://pnpm.io/) | **12.18.0** | `9.x` | `pnpm-lock.yaml` usa `lockfileVersion: 9.0` (pnpm 9 o superior). npm y yarn no están soportados. |
| [mkcert](https://github.com/FiloSottile/mkcert) | **1.4.4** | `1.4.x` | Genera los certificados HTTPS locales (el servidor de desarrollo corre en HTTPS). |
| [Git](https://git-scm.com/) | **2.55.0** | cualquier versión reciente | Para clonar el repositorio. |
| API backend | — | — | Debe estar corriendo en `https://localhost:7005` (configurable, ver abajo). |

Comprueba tus versiones con:

```bash
node -v      # v24.19.0
pnpm -v      # 12.18.0
mkcert -version   # v1.4.4
```

### Dependencias del proyecto (versiones exactas resueltas en `pnpm-lock.yaml`)

| Paquete | Versión | Tipo |
|---------|---------|------|
| `nuxt` | 4.6.4 | dependencies |
| `vue` | 3.5.45 | dependencies |
| `vue-router` | 5.4.0 | dependencies |
| `pinia` | 4.1.0 | dependencies |
| `@pinia/nuxt` | 1.0.3 | dependencies |
| `zod` | 4.6.7 | dependencies |
| `tailwindcss` | 4.3.5 | devDependencies |
| `@tailwindcss/vite` | 4.3.5 | devDependencies |
| `typescript` | 5.8.3 | devDependencies |
| `vue-tsc` | 3.3.14 | devDependencies |
| `vitest` | 5.1.0 | devDependencies |
| `@nuxt/test-utils` | 4.4.0 | devDependencies |
| `@types/node` | 26.6.6 | devDependencies |

> Siempre instala con `pnpm install` (respeta el lockfile) para obtener exactamente estas versiones. No uses `npm install` ni `yarn`.

## Instalación

1. Clona el repositorio y entra a la carpeta:

   ```bash
   git clone https://github.com/cometwall/comet_POS_MS.git
   cd comet_POS_MS
   ```

2. Verifica que usas Node.js `>= 22.22.3` (recomendado `24.19.0`) y habilita pnpm (viene con Corepack, o instálalo con `npm i -g pnpm`):

   ```bash
   corepack enable
   pnpm -v
   ```

3. Instala las dependencias. El script `postinstall` ejecuta `nuxt prepare` automáticamente (genera `.nuxt/`):

   ```bash
   pnpm install
   ```

   `pnpm-workspace.yaml` autoriza explícitamente el script de build de `esbuild` (`allowBuilds: esbuild: true`); no necesitas configurarlo.

4. Continúa con los pasos 1 y 2 de abajo (variables de entorno y certificados) antes de levantar el servidor.

### 1. Variables de entorno

Crea un archivo `.env` en la raíz del proyecto con la URL base de la API:

```bash
NUXT_PUBLIC_API_BASE=https://localhost:7005
```

Si no se define, por defecto usa `https://localhost:7005` (ver `nuxt.config.ts`).

### 2. Certificados HTTPS locales

El servidor de desarrollo (`nuxt.config.ts`) está configurado para levantar en HTTPS usando certificados en `./certs/`. Genera los tuyos con mkcert:

```bash
mkcert -install
mkdir certs
mkcert -cert-file certs/localhost+2.pem -key-file certs/localhost+2-key.pem localhost 127.0.0.1 ::1
```

Esto crea `certs/localhost+2-key.pem` y `certs/localhost+2.pem`, que son los nombres que espera `nuxt.config.ts`. Esta carpeta está en `.gitignore`, no se versiona.

## Servidor de desarrollo

Levanta el servidor en `https://localhost:3000`:

```bash
pnpm dev
```

## Build de producción

```bash
pnpm build
```

Previsualizar el build de producción localmente:

```bash
pnpm preview
```

Generar un sitio estático (SSG):

```bash
pnpm generate
```

Más detalles en la [documentación de despliegue de Nuxt](https://nuxt.com/docs/getting-started/deployment).

## Estructura del proyecto

```
app/
  app.vue                         # Root component (NuxtLayout + NuxtPage)
  assets/css/main.css             # Estilos globales (Tailwind)
  composables/useApi.ts           # Cliente HTTP (ofetch) con refresh automático en 401
  features/auth/components/       # Componentes del feature de autenticación (LoginForm, ...)
  layouts/
    auth.vue                      # Layout para páginas públicas (login)
    default.vue                   # Layout general de la app
  middleware/auth.global.ts       # Middleware global: exige login y rol mínimo por ruta
  pages/                          # Rutas (file-based routing de Nuxt)
    index.vue                     # Redirige a /dashboard o /login según sesión
    login.vue
    dashboard.vue
  stores/auth.ts                  # Store Pinia: usuario, login, logout, refresh, niveles de rol
  types/
    auth.ts                       # Tipos de dominio (Rol, DTOs, UsuarioAutenticado)
    route-meta.d.ts                # Extiende RouteMeta con `publico` y `rolMinimo`
```

### Autenticación y rutas protegidas

- Toda ruta es privada por defecto. Para hacerla pública, usa `definePageMeta({ publico: true })` (como en `login.vue`).
- Para exigir un rol mínimo, usa `definePageMeta({ rolMinimo: 'Cajero' | 'Admin' | 'SuperAdmin' })` (como en `dashboard.vue`). Los niveles son jerárquicos: `Cajero < Admin < SuperAdmin`.
- Si un usuario no autenticado intenta entrar a una ruta privada, `auth.global.ts` lo redirige a `/login?redirect=<ruta original>`; tras loguearse, `LoginForm.vue` lo lleva a esa ruta o, si no había ninguna, a `/dashboard`.

## Scripts disponibles

| Script           | Descripción                                  |
|------------------|-----------------------------------------------|
| `pnpm dev`       | Servidor de desarrollo con hot-reload         |
| `pnpm build`     | Build de producción (SSR)                     |
| `pnpm generate`  | Build estático (SSG)                          |
| `pnpm preview`   | Sirve el build de producción localmente       |

## Stack

- [Nuxt 4](https://nuxt.com/docs/getting-started/introduction) / Vue 3
- [Pinia](https://pinia.vuejs.org/) para estado global
- [Tailwind CSS](https://tailwindcss.com/) (`@tailwindcss/vite`)
- [Zod](https://zod.dev/) para validación de formularios
- [Vitest](https://vitest.dev/) + `@nuxt/test-utils` para pruebas
