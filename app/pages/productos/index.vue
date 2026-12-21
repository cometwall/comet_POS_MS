<script setup lang="ts">
definePageMeta({
    rolMinimo: 'Admin'
})
import { useProductosStore } from '~/features/productos/store'
import { useAuthStore } from '~/features/auth/store'
import { useSucursalProductoStore } from '~/features/sucursalProducto/store'
import type { SucursalProductoDto } from '~/features/sucursalProducto/types'

const authStore = useAuthStore()
const sucursalProductoStore = useSucursalProductoStore()
const productosStore = useProductosStore()

const busqueda = ref('')

const productoExpandidoId = ref<number | null>(null)

onMounted(async () => {
    await Promise.all([
        productosStore.listarProductos(),
        sucursalProductoStore.listarProductosSucursal()
    ])
})

const productosFiltrados = computed(() => {
    const termino = busqueda.value.trim().toLowerCase()

    if(!termino) return productosStore.productos

    return productosStore.productos.filter(producto =>
        producto.nombre.toLowerCase().includes(termino) ||
        (producto.sku?.toLowerCase().includes(termino) ?? false)
    )
})

async function toggleExpandir(productoId: number) {
    if (productoExpandidoId.value === productoId) {
        productoExpandidoId.value = null
        return
    }

    productoExpandidoId.value = productoId
    
    await productosStore.obtenerVariantesProducto(productoId)
}

function estaAsignadaAMiSucursal(varianteId: number): boolean {
    return obtenerAsignacionPropia(varianteId) !== undefined
}

function obtenerAsignacionPropia(varianteId: number): SucursalProductoDto | undefined {
    if (authStore.usuario?.sucursalId == null) 
        return undefined

        return sucursalProductoStore
            .obtenerPorVariante(varianteId)
            .find(a => a.sucursalId === authStore.usuario!.sucursalId)
}
</script>

<template>
    <div class="w-full space-y-6">
        <!-- Encabezado -->
        <div class="flex flex-col gap-4 sm:flex-row sm:items-center
        sm:justify-between">
            <div>
                <h1 class="text-2xl font-bold text-gray-900">
                    Productos
                </h1>
                <p class="mt-1 text-sm text-gray-500">
                    Consulta y administra tus productos
                </p>
            </div>

            <NuxtLink
                to="/productos/nuevo"
                class="inline-flex items-center justify-center rounded-lg
                bg-blue-600 px-4 py-2 text-sm font-medium text-white
                hover:bg-blue-700"
            >
                + Crear producto nuevo
            </NuxtLink>
        </div>

        <!-- Buscador -->
        <div class="rounded-lg bg-white p-4 shadow-sm">
            <input
                v-model="busqueda"
                type="text"
                placeholder="Buscar por nombre o SKU..."
                class="w-full rounded-lg border border-gray-300 px-3 py-2
                outline-none focus:border-blue-500 focus:ring-2
                focus:ring-blue-100" 
            />
        </div>

        <!-- Tabla de productos -->
        <div class="overflow-hidden rounded-lg bg-white shadow-sm">
            <div class="overflow-x-auto">
                <table class="w-full text-left text-sm">
                    <thead class="bg-gray-50 text-xs uppercase text-gray-600">
                        <tr>
                            <th class="w-10 px-4 py-4"></th>
                            <th class="px-6 py-4">Nombre</th>
                            <th class="px-6 py-4">SKU</th>
                        </tr>
                    </thead>

                    <tbody class="divide-y divide-gray-200">

                        <template
                            v-for="producto in productosFiltrados"
                            :key="producto.id"
                        >
                            <!-- Fila principal -->
                            <tr
                                @click="toggleExpandir(producto.id)"
                                class="cursor-pointer hover:bg-gray-50"
                                :class="{
                                    'bg-blue-50' : productoExpandidoId === producto.id
                                }"
                            >
                                <!-- Indicador expandir -->
                                <td class="px-4 py-4 text-center">
                                    <svg
                                        class="h-4 w-4 text-gray-500
                                        transition-transform duration-200"
                                        :class="{
                                            'rotate-90': productoExpandidoId === producto.id
                                        }"
                                        xmlns="http://www.w3.org/2000/svg"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            stroke-linecap="round"
                                            stroke-linejoin="round"
                                            stroke-width="2"
                                            d="M9 5l7 7-7 7"
                                        />
                                    </svg>
                                </td>

                                <td class="px-6 py-4 font-medium text-gray-900">
                                    {{ producto.nombre }}
                                </td>
                                <td class="px-6 py-4 font-medium text-gray-600">
                                    {{ producto.sku ?? 'Sin SKU' }}
                                </td>
                            </tr>

                            <!-- Fila de variantes -->
                            <tr
                                v-if="productoExpandidoId === producto.id"
                                class="bg-gray-50"
                            >
                                <td colspan="3" class="px-6 py-4">
                                    <div class="pl-8">

                                        <div
                                            v-if="productosStore.variantes.length > 0"
                                            class="overflow-hidden rounded-lg border
                                            border-gray-200 bg-white"
                                        >
                                            <table class="w-full text-left text-sm">
                                                <thead class="bg-gray-100 text-xs uppercase
                                                text-gray-600">
                                                    <tr>
                                                        <th class="px-4 py-3">Precio / Datos de sucursal</th>
                                                        <th class="px-4 py-3">Tipo</th>
                                                        <th class="px-4 py-3">asignacion</th>
                                                    </tr>
                                                </thead>

                                                <tbody class="divide-y divide-gray-200">
                                                    <tr
                                                        v-for="variante in productosStore.variantes"
                                                        :key="variante.id"
                                                    >
                                                        <!-- Precio y datos de sucursal -->
                                                        <td class="px-4 py-3">
                                                            <template
                                                                v-if="!authStore.tieneRol('SuperAdmin') && obtenerAsignacionPropia(variante.id)"
                                                            >
                                                                <div class="space-y-1 text-gray-700">
                                                                    <p>
                                                                        <span class="font-medium">Precio:</span>
                                                                        {{  obtenerAsignacionPropia(variante.id)?.precioVenta }}
                                                                    </p>
                                                                    <p>
                                                                        <span class="font-medium">Stock minimo:</span>
                                                                        {{  obtenerAsignacionPropia(variante.id)?.stockMinimo }}
                                                                    </p>
                                                                    <p>
                                                                        <span class="font-medium">Stock máximo:</span>
                                                                        {{  obtenerAsignacionPropia(variante.id)?.stockMaximo }}
                                                                    </p>
                                                                    <p>
                                                                        <span class="font-medium">Punto sw reorden:</span>
                                                                        {{  obtenerAsignacionPropia(variante.id)?.puntoReorden }}
                                                                    </p>
                                                                    <p>
                                                                        <span class="font-medium">Ubicacion:</span>
                                                                        {{  obtenerAsignacionPropia(variante.id)?.ubicacion || 'Sin ubicacion'}}
                                                                    </p>
                                                                </div>
                                                            </template>

                                                            <template v-else>
                                                                <p class="font-medium text-gray-900">
                                                                    Precio base: {{variante.precioVenta }}
                                                                </p>
                                                            </template>
                                                        </td>

                                                        <!-- Tipo de variante -->
                                                        <td class="px-4 py-3">
                                                            <template
                                                                v-if="authStore.tieneRol('SuperAdmin') || !obtenerAsignacionPropia(variante.id)"
                                                            >
                                                                <span
                                                                    v-if="variante.esDefault"
                                                                    class="inline-flex rounded-full bg-green-100 px-2 py-1 text-xs font-medium
                                                                    text-green-700"
                                                                >
                                                                    Prefeterminado
                                                                </span>

                                                                <span
                                                                    v-else
                                                                    class="text-xs text-gray-500"
                                                                >
                                                                    Variante
                                                                </span>
                                                            </template>

                                                            <span v-else class="text-xs text-gray-400">
                                                                -
                                                            </span>
                                                        </td>

                                                        <!-- Asignacion -->
                                                        <td class="px-4 py-3">
                                                            <NuxtLink
                                                                v-if="authStore.tieneRol('SuperAdmin')"
                                                                :to="{
                                                                    path: '/productos/asignar-sucursal',
                                                                    query: {
                                                                        varianteId: variante.id,
                                                                        productoId: producto.id
                                                                    }
                                                                }"
                                                                class="text-sm font-medium text-blue-600 hover:text-blue-700"
                                                            >
                                                                Asignar a sucursal
                                                            </NuxtLink>

                                                            <NuxtLink
                                                                v-else-if="estaAsignadaAMiSucursal(variante.id)"
                                                                :to="{
                                                                    path: '/productos/asignar-sucursal',
                                                                    query: {
                                                                        varianteId: variante.id,
                                                                        productoId: producto.id
                                                                    }
                                                                }"
                                                                class="inline-flex rounded-full bg-green-100 px-2 py-1 text-xs
                                                                font-medium text-medium text-green-700 hover:bg-green-200"
                                                            >
                                                                Ya en tu sucursal
                                                            </NuxtLink>

                                                            <NuxtLink
                                                                v-else
                                                                :to="{
                                                                    path: '/productos/asignar-sucursal',
                                                                    query: {
                                                                        varianteId: variante.id,
                                                                        productoId: producto.id
                                                                    }
                                                                }"
                                                                class="font-medium text-blue-600 hover:text-blue-700"
                                                            >
                                                                + Agregar a mi sucursal
                                                            </NuxtLink>
                                                        </td>
                                                    </tr>
                                                </tbody>
                                            </table>
                                        </div>

                                        <p
                                            v-else
                                            class="rounded-lg border border-dashed border-gray-300 bg-white
                                            p-4 text-center text-sm text-gray-500"
                                        >
                                            Este producto no tiene variantes registradas.
                                        </p>
                                    </div>
                                </td>
                            </tr>
                        </template>

                        <!-- Sin resultados -->
                        <tr v-if="productosFiltrados.length === 0">
                            <td
                                colspan="3"
                                class="px-6 py-10 text-center text-gray-500"
                            >
                                No se encontraron productos.
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
</template>