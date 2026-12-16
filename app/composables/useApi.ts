import type { FetchOptions } from 'ofetch'

// Extendemos las opciones de ofetch con una bandera propia,
// para marcar "ya intenté refrescar, no insistas de nuevo"
interface OpcionesConReintento extends FetchOptions {
    _reintentado?: boolean
}

// En SSR el navegador no participa: hay que reenviar sus cookies al backend
// y devolverle las que el backend establezca (p. ej. tras un refresh).
// Se comparte por petición SSR para que el refresh y el reintento vean las mismas cookies.
const cookiesPorPeticion = new WeakMap<object, Map<string, string>>()

function obtenerCookiesSsr(event: NonNullable<ReturnType<typeof useRequestEvent>>) {
    let jar = cookiesPorPeticion.get(event)
    if (!jar) {
        jar = new Map()
        const header = event.headers.get('cookie') ?? ''
        for (const par of header.split(';')) {
            const i = par.indexOf('=')
            if (i > 0) jar.set(par.slice(0, i).trim(), par.slice(i + 1).trim())
        }
        cookiesPorPeticion.set(event, jar)
    }
    return jar
}

export function useApi() {
    const config = useRuntimeConfig()
    const nuxtApp = useNuxtApp()
    const event = import.meta.server ? useRequestEvent() : undefined

    const api = $fetch.create({
        baseURL: String(config.public.apiBase),
        credentials: 'include',

        onRequest({ options }) {
            if (!event) return
            const jar = obtenerCookiesSsr(event)
            if (jar.size === 0) return
            const headers = new Headers(options.headers)
            headers.set('cookie', [...jar].map(([k, v]) => `${k}=${v}`).join('; '))
            options.headers = headers
        },
        onResponse({ response }) {
            if (!event) return
            const jar = obtenerCookiesSsr(event)
            for (const setCookie of response.headers.getSetCookie()) {
                appendResponseHeader(event, 'set-cookie', setCookie)
                const [par = ''] = setCookie.split(';')
                const i = par.indexOf('=')
                if (i > 0) jar.set(par.slice(0, i).trim(), par.slice(i + 1).trim())
            }
        },
        async onResponseError({ request, response, options }) {
            const opts = options as OpcionesConReintento
            const esRutaDeAuth = response.url.includes('/api/Auth/refresh') || response.url.includes('/api/Auth/login')

            if (response.status !== 401 || esRutaDeAuth || opts._reintentado){
                return
            }

            opts._reintentado = true

            // Tras un await se pierde el contexto de Nuxt; hay que restaurarlo
            try {
                await nuxtApp.runWithContext(() => useAuthStore().refresh())
                opts.retry = 1
                opts.retryStatusCodes = [401]
            } catch (error){
                await nuxtApp.runWithContext(() => navigateTo('/login'))
            }

        }
    })

    return api
}