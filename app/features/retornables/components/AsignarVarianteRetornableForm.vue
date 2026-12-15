<script setup lang="ts">
import { useRetornablesStore } from '../store'
import { useVarianteRetornableStore } from '~/features/varianteRetornable/store'
import type { AsignarVarianteRetornableDto } from '~/features/varianteRetornable/types'

const props = defineProps<{
    varianteId: number
}>()

const retornablesStore = useRetornablesStore()
const varianteRetornableStore = useVarianteRetornableStore()

const retornableId = ref<number | null>(null)
const cantidadPorUnidad = ref<number | null>(null)

const guardandoAsignacion = ref(false)
const errorMensaje = ref('')
const exitoMensaje = ref('')

const asignados = computed(() =>
    varianteRetornableStore.obtenerPorVariante(props.varianteId)
)

const retornablesDisponibles = computed(() =>
    retornablesStore.retornables.filter(retornable =>
        !asignados.value.some(asignado =>
            asignado.retornableId === retornable.id
        )
    )
)

onMounted(async () => {
    try {
        if (retornablesStore.retornables.length === 0){
            await retornablesStore.listarRetornables()
        }

        await varianteRetornableStore.listarVariantesRetornables()
    } catch (error: any) {
        errorMensaje.value =
            typeof error.data === 'string'
                ? error.data
                : 'Error al cargar los retornables asignados'
    }
})

async function asignarRetornable() {
    errorMensaje.value = ''
    exitoMensaje.value = ''

    if (retornableId.value === null) {
        errorMensaje.value = 'Selecciona un retornable'
        return
    }

    if (
        cantidadPorUnidad.value === null ||
        !Number.isFinite(cantidadPorUnidad.value) ||
        cantidadPorUnidad.value <= 0
    ) {
        errorMensaje.value = 'La cantidad por unidad debe ser un numero valido mayor a 0'
        return
    }

    const nuevaAsignacion: AsignarVarianteRetornableDto = {
        varianteId: props.varianteId,
        retornableId: retornableId.value,
        cantidadPorUnidad: cantidadPorUnidad.value
    }

    guardandoAsignacion.value = true

    try {
        await varianteRetornableStore.crearVarianteRetornable(
            nuevaAsignacion
        )

        retornableId.value = null
        cantidadPorUnidad.value = null

        exitoMensaje.value = 'Retornable asignado correctamente'
    } catch (error: any) {
        errorMensaje.value =
            typeof error.data === 'string'
                ? error.data
                : 'Error al asignar el retornable'
    } finally {
        guardandoAsignacion.value = false
    }
}
</script>

<template>
    <div class="space-y-8">
        <!-- A. Retornables asignados -->
        <section class="space-y-4">
            <h3 class="font-medium">
                Retornables asignados
            </h3>

            <p
                v-if="asignados.length === 0"
                class="text-sm text-gray-500"
            >
                Esta variante todavia no tiene retornables asignados.
            </p>

            <ul
                v-else
                class="divide-y rounded-lg border"
            >
                <li
                    v-for="asignacion in asignados"
                    :key="asignacion.retornableId"
                    class="flex items-center justify-between gap-3 p-3"
                >
                    <span class="font-medium">
                        {{ asignacion.retornableNombre ?? 'Retornable' }}
                    </span>

                    <span class="text-sm text-gray-500">
                        Cantidad por unidad: {{ asignacion.cantidadPorUnidad }}
                    </span>
                </li>
            </ul>
        </section>

        <hr />

        <!-- B. Asignar retornable -->
        <section class="space-y-4">
            <h3 class="font-medium">
                Asignar Retornable
            </h3>

            <p
                v-if="retornablesDisponibles.length === 0"
                class="text-sm text-gray-500"
            >
                No hay retornables disponibles para asignar.
            </p>

            <form
                v-else
                class="space-y-3"
                @submit.prevent="asignarRetornable"
            >
                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Seleccionar retornable *
                    </label>

                    <select
                        v-model="retornableId"
                        required
                        class="w-full rounded-lg border px-3 py-2"
                    >
                        <option :value="null">
                            Selecciona un retornable
                        </option>

                        <option
                            v-for="retornable in retornablesDisponibles"
                            :key="retornable.id"
                            :value="retornable.id"
                        >
                            {{ retornable.codigo}} - {{ retornable.nombre }}
                        </option>
                    </select>
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Cantidad por unidad *
                    </label>

                    <input
                        v-model.number="cantidadPorUnidad"
                        type="number"
                        min="0.01"
                        step="any"
                        required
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
                    :disabled="guardandoAsignacion || retornablesDisponibles.length === 0"
                    class="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700
                    disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {{ guardandoAsignacion ? 'Asignando...' : 'Asignar retornable' }}
                </button>
            </form>
        </section>
    </div>
</template>