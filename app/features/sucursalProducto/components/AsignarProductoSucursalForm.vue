<script setup lang="ts">
import { useSucursalesStore } from '~/features/sucursales/store'
import { useSucursalProductoStore } from '../store'
import { useAuthStore } from '~/features/auth/store'
import type { AsignarProductoSucursalDto } from '../types'

const props = defineProps<{
    varianteId: number
}>()

const sucursalesStore = useSucursalesStore()
const sucursalProductoStore = useSucursalProductoStore()
const authStore = useAuthStore()

const sucursalId = ref<number | null>(null)
const precioVenta = ref<number | null>(0)
const stockMinimo = ref<number | null>(0)
const stockMaximo = ref<number | null>(null)
const puntoReorden = ref<number | null>(null)
const ubicacion = ref('')

const guardandoAsignacion = ref(false)
const errorMensaje = ref('')
const exitoMensaje = ref('')

//Sucursal asignada a la variante
const asignados = computed(() =>
    sucursalProductoStore.obtenerPorVariante(props.varianteId)
)

const asignadosVisibles = computed(() =>{
    if (esSuperAdmin.value) return asignados.value
    return asignados.value.filter(a => a.sucursalId === miSucursalId.value)
})

//Sucursal disponible para asignar
const sucursalesDisponibles = computed(() =>
    sucursalesStore.sucursales.filter(sucursal =>
        sucursal.activa &&
        !asignados.value.some(
            asignado => asignado.sucursalId === sucursal.id
        )
    )
)

const esSuperAdmin = computed(() => authStore.tieneRol('SuperAdmin'))
const miSucursalId = computed(() => authStore.usuario?.sucursalId ?? null)

const yaAsignadaAMiSucursal = computed(() =>{
    if (esSuperAdmin.value || miSucursalId.value === null) return false
    return asignados.value.some(a => a.sucursalId === miSucursalId.value)
})

const mostrarFormulario = computed(() => {
    if (esSuperAdmin.value) return sucursalesDisponibles.value.length > 0
    return !yaAsignadaAMiSucursal.value
})

//Nombre de la sucursal asignada
function obtenerNombreSucursal(id: number){
    return sucursalesStore.sucursales.find(
        sucursal => sucursal.id === id
    )?.nombre ?? 'Sucursal'
}

//Carga inicial
onMounted(async () => {
    try {
        if (sucursalesStore.sucursales.length === 0) {
            await sucursalesStore.listarSucursales()
        }

        await sucursalProductoStore.listarProductosSucursal()
        if (!esSuperAdmin.value) {
            sucursalId.value = miSucursalId.value
        }
    } catch (error: any) {
        errorMensaje.value =
            typeof error.data === 'string'
                ? error.data
                : 'Error al cargar las sucursales y sus asignaciones'
    }
})

// Asignar producto a sucursal
async function asignarProductoSucursal() {
    errorMensaje.value = ''
    exitoMensaje.value = ''

    if (sucursalId.value === null) {
        errorMensaje.value = 'Selecciona una sucursal'
        return
    }

    if (
        precioVenta.value === null ||
        !Number.isFinite(precioVenta.value) ||
        precioVenta.value < 0
    ) {
        errorMensaje.value = 'El precio de venta debe ser un numero valido mayor o igual a cero.'
        return
    }

    if (
        stockMinimo.value === null ||
        !Number.isFinite(stockMinimo.value) ||
        stockMinimo.value < 0
    ) {
        errorMensaje.value = 'El stock minimo debe ser un numero valido mayor o igual a cero.'
        return
    }

    if (
        stockMaximo.value !== null &&
        (
            !Number.isFinite(stockMaximo.value) ||
            stockMaximo.value < 0
        )
    ) {
        errorMensaje.value = 'El stock maximo debe ser un numero valido mayor o igual a cero.'
        return
    }

    if (
        puntoReorden.value !== null &&
        (
            !Number.isFinite(puntoReorden.value) ||
            puntoReorden.value < 0
        )
    ) {
        errorMensaje.value = 'El punto de reorden debe ser un numero valido mayor o igual a cero.'
        return
    }

    if (
        stockMaximo.value !== null &&
        stockMaximo.value < stockMinimo.value
    ) {
        errorMensaje.value = 'El stock maximo no puede ser menor que el stock minimo.'
        return
    }

    const nuevaAsignacion = {
        varianteId: props.varianteId,
        sucursalId: sucursalId.value,
        precioVenta: precioVenta.value,
        stockMinimo: stockMinimo.value,
        stockMaximo: stockMaximo.value,
        puntoReorden: puntoReorden.value,
        ubicacion: ubicacion.value.trim() || null
    }

    guardandoAsignacion.value = true

    try {
        await sucursalProductoStore.crearProductoSucursal(nuevaAsignacion)

        sucursalId.value = null
        precioVenta.value = 0
        stockMinimo.value = 0
        stockMaximo.value = null
        puntoReorden.value = null
        ubicacion.value = ''

        exitoMensaje.value = 'Producto asignado a la sucursal correctamente'
    } catch (error: any) {
        errorMensaje.value =
            typeof error.data === 'string'
                ? error.data
                : 'Error al asignar el producto a la sucursal'
    } finally {
        guardandoAsignacion.value = false
    }
}

</script>

<template>
    <div class="space-y-8">
        <!-- A. Sucursales asignadas -->
        <section class="space-y-4">
            <h3 class="font-medium">
                Sucursal Asignada
            </h3>

            <p
                v-if="asignadosVisibles.length === 0"
                class="text-sm text-gray-500"
            >
                Esta variante no está asignada a ninguna sucursal.
            </p>

            <ul
                v-else
                class="divide-y rounded-lg border"
            >
                <li
                    v-for="asignacion in asignadosVisibles"
                    :key="asignacion.sucursalId"
                    class="space-y-2 p-3"
                >
                    <div class="flex items-center justify-between gap-2">
                        <span class="font-medium">
                            {{ obtenerNombreSucursal(asignacion.sucursalId) }}
                        </span>

                        <span class="text-sm text-gray-500">
                            Precio: {{ asignacion.precioVenta }}
                        </span>
                    </div>

                    <div class="grid grid-cols-2 gap-2 text-sm text-gray-600">
                        <span>
                            Stock mínimo: {{ asignacion.stockMinimo }}
                        </span>

                        <span>
                            Stock máximo: {{ asignacion.stockMaximo ?? '-' }}
                        </span>

                        <span>
                            Punto de reorden: {{ asignacion.puntoReorden ?? '-'}}
                        </span>

                        <span v-if="asignacion.ubicacion">
                            Ubicacion: {{ asignacion.ubicacion }}
                        </span>
                    </div>
                </li>
            </ul>
        </section>

        <hr />

        <!-- B. Asignar producto a sucursal -->
        <section class="space-y-4">
            <h3 class="font-medium">
                Asignar a sucursal
            </h3>

            <p
                v-if="!mostrarFormulario && esSuperAdmin"
                class="text-sm text-gray-500"
            >
                No hay sucursales disponibles para asignar este producto.
            </p>

            <p
                v-else-if="!mostrarFormulario"
                class="text-sm text-gray-500"
            >
                Este producto ya está asignado a tu sucursal.
            </p>

            <form
                v-if="mostrarFormulario"
                class="space-y-3"
                @submit.prevent="asignarProductoSucursal"
            >
                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Seleccionar sucursal *
                    </label>

                    <select
                        v-if="esSuperAdmin"
                        v-model="sucursalId"
                        required
                        class="w-full rounded-lg border px-3 py-2"
                    >
                        <option :value="null">
                            Seleccionar una sucursal
                        </option>

                        <option
                            v-for="sucursal in sucursalesDisponibles"
                            :key="sucursal.id"
                            :value="sucursal.id"
                        >
                            {{ sucursal.nombre }}
                        </option>
                    </select>

                    <div
                        v-else
                        class="rounded-lg border bg-gray-50 px-3 py-2
                        text-gray-700"
                    >
                        {{ obtenerNombreSucursal(miSucursalId ?? -1) }}
                    </div>
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Precio de venta *
                    </label>

                    <input
                        v-model.number="precioVenta"
                        type="number"
                        min="0"
                        step="any"
                        required
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Stock minimo*
                    </label>
                    <input
                        v-model.number="stockMinimo"
                        type="number"
                        min="0"
                        step="1"
                        required
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Stock maximo
                    </label>
                    <input
                        v-model.number="stockMaximo"
                        type="number"
                        min="0"
                        step="1"
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Punto de reorden
                    </label>
                    <input
                        v-model.number="puntoReorden"
                        type="number"
                        min="0"
                        step="1"
                        placeholder="Opcional"
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Ubicacion
                    </label>
                    <input
                        v-model="ubicacion"
                        type="text"
                        placeholder="Ek. Pasillo 2, Estante A..."
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <p
                    v-if="errorMensaje"
                    class="text-sm text-red-600"
                >
                    {{ errorMensaje }}
                </p>

                <p
                    v-if="exitoMensaje"
                    class="text-sm text-green-600"
                >
                    {{ exitoMensaje }}
                </p>

                <button
                    type="submit"
                    :disabled="guardandoAsignacion || (esSuperAdmin && sucursalesDisponibles.length === 0)"
                    class="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700
                    disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {{ guardandoAsignacion ? 'Asignando...' : 'Asignar a sucursal' }}
                </button>
            </form>
        </section>
    </div>
</template>