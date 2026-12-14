<script setup lang="ts">
import { useAtributosStore } from '../../atributos/store';
import { useProductosStore } from '~/features/productos/store'

const props = defineProps<{
    productoId: number
}>()

const productosStore = useProductosStore()
const atributosStore = useAtributosStore()

//Formulario
const atributoId = ref<number | null>(null)
const orden = ref(0)

const guardando = ref(false)
const errorMensaje = ref('')
const exitoMensaje = ref('')

// Atributos dsponibles para asignar
const atributosDisponibles = computed(() =>
    atributosStore.atributos.filter(a =>
        !productosStore.atributosAsignados.some(
            pa => pa.atributoId === a.id
        )
    )
)

// Atributos ya asignados (ordenados sin modificar el store)
const atributosAsignadosOrdenados = computed(() =>
    productosStore.atributosAsignados
        .slice()
        .sort((a, b) => a.orden - b.orden)
)

//Carga inicial
onMounted(async () => {
    try {
        await productosStore.obtenerAtributosProducto(props.productoId)

        if (atributosStore.atributos.length === 0) {
            await atributosStore.listarAtributos()
        }
    } catch (error: any) {
        errorMensaje.value = 
            typeof error.data == 'string'
                ? error.data
                : 'Error al cargar los atributos del producto.'
    }
})

// Asignar atributo al producto
async function asignarAtributo() {
    errorMensaje.value = ''
    exitoMensaje.value = ''

    if (atributoId.value === null) {
        errorMensaje.value = 'Seleccione un atributo primero.'
        return
    }

    guardando.value = true

    try {
        await productosStore.asignarAtributoProducto(
            props.productoId,
            {
                atributoId: atributoId.value,
                orden: orden.value
            }
        )

        atributoId.value = null
        orden.value = 0

        exitoMensaje.value = 'Atributo asignado correctamente.'
    } catch (error: any) {
        errorMensaje.value =
            typeof error.data === 'string'
                ? error.data
                : 'Error al asignar el atributo al producto.'
    } finally {
        guardando.value = false
    }
}
</script>

<template>
    <div class="space-y-6">
        <!-- A. Atributos asignados -->
        <section class="space-y-3">
            <h3 class="font-medium">
                Atributos asignados al producto
            </h3>

            <p
                v-if="atributosAsignadosOrdenados.length === 0"
                class="text-sm text-gray-500"
            >
                Este producto todavia no tiene atributos asignados.
            </p>
            
            <ul
                v-else
                class="divide-y rounded-lg border"
            >
                <li
                    v-for="atributo in atributosAsignadosOrdenados"
                    :key="atributo.atributoId"
                    class="flex items-center justify-between p-3"
                >
                    <span>
                        {{ atributo.atributoNombre }}
                    </span>

                    <span class="text-sm text-gray-500">
                        Orden: {{ atributo.orden }}
                    </span>
                </li>
            </ul>
        </section>

        <hr />

        <!-- B. Asignar atributo -->
        <section class="space-y-4">
            <h3 class="font-medium">
                Asignar atributo
            </h3>

            <form
                class="space-y-3"
                @submit.prevent="asignarAtributo"
            >
                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Seleccionar atributo *
                    </label>

                    <select
                        v-model="atributoId"
                        required
                        class="w-full rounded-lg border px-3 py-2"
                    >
                        <option :value="null">
                            Selecciona un atributo
                        </option>

                        <option
                            v-for="atributo in atributosDisponibles"
                            :key="atributo.id"
                            :value="atributo.id"
                        >
                            {{ atributo.nombre }}
                        </option>
                    </select>

                    <p
                        v-if="atributosDisponibles.length === 0"
                        class="mt-1 text-sm text-gray-500"
                    >
                        Todos los atributos disponibles ya estan asignados.
                    </p>
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Orden
                    </label>

                    <input
                        v-model.number="orden"
                        type="number"
                        min="0"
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
                    :disabled="guardando || atributosDisponibles.length === 0"
                    class="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700
                    disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {{ guardando ? 'Guardando...' : 'Asignar Atributo' }}
                </button>
            </form>
        </section>
    </div>
</template>