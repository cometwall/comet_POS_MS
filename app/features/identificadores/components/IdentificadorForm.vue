<script setup lang="ts">
import { useIdentificadoresStore } from '../store'
import { useUnidadMedidaStore } from '~/features/unidadMedida/store'
import type { CrearIdentificadorDto } from '../types'

const props = defineProps<{
    varianteId: number
}>()

const identificadoresStore = useIdentificadoresStore()
const unidadMedidaStore = useUnidadMedidaStore()

const tipo = ref('')
const codigo = ref('')
const unidadId = ref<number | null>(null)
const esPrincipal = ref(false)

const cargando = ref(false)
const guardando = ref(false)
const errorMensaje = ref('')
const exitoMensaje = ref('')

const identificadoresVariante = computed(() =>
    identificadoresStore.obtenerPorVariante(props.varianteId)
)

onMounted(async () => {
    cargando.value = true

    try {
        await identificadoresStore.listarIdentificadores()

        if(!unidadMedidaStore.unidadesMedida.length) {
            await unidadMedidaStore.listarUnidadesMedida()
        }
    } catch (error: any) {
        errorMensaje.value =
            typeof error.data === 'string'
                ? error.data
                : 'Ocurrió un error inesperado'
    } finally {
        cargando.value = false
    }
})

async function onSubmit() {
    errorMensaje.value = ''
    exitoMensaje.value = ''

    if (!codigo.value.trim()) {
        errorMensaje.value = 'El codigo es obligatorio.'
        return
    }

    const dto: CrearIdentificadorDto = {
        varianteId: props.varianteId,
        tipo: tipo.value.trim(),
        codigo: codigo.value.trim(),
        unidadId: unidadId.value,
        esPrincipal: esPrincipal.value,
    }

    try {
        guardando.value = true
        await identificadoresStore.crearIdentificador(dto)

        tipo.value = ''
        codigo.value = ''
        unidadId.value = null
        esPrincipal.value = false

        exitoMensaje.value = 'Identificador agregado exitosamente.'
    } catch (error: any) {
        errorMensaje.value =
            typeof error.data === 'string'
                ? error.data
                : 'Ocurrió un error al guardar el identificador'
    } finally {
        guardando.value = false
    }
}
</script>

<template>
    <div class="space-y-6">
        <!-- Identificadores existentes -->
         <section class="space-y-3">
            <h3 class="font-medium">
                Codigos registrados
            </h3>

            <p v-if="cargando" class="text-sm text-gray-500">
                Cargando identificadores...
            </p>

            <p
                v-else-if="!identificadoresVariante.length"
                class="text-sm text-gray-500"
            >
                No hay codigos registrados.
            </p>

            <ul v-else class="divide-y rounded-lg border">
                <li
                    v-for="identificador in identificadoresVariante"
                    :key="identificador.id"
                    class="flex items-center justify-between gap-4 p-3"
                >
                    <div class="min-w-0">
                        <p class="font-medium">
                            {{ identificador.codigo }}
                        </p>

                        <p class="text-sm text-gray-500">
                            {{ identificador.tipo || 'Sin tipo especificado' }}
                        </p>
                    </div>
                    
                    <span
                        v-if="identificador.esPrincipal"
                        class="shrink-0 rounded-full bg-blue-100 px-2 py-1
                        text-xs font-medium text-blue-700"
                    >
                        Principal
                    </span>
                </li>
            </ul>
         </section>

        <!-- Formulario -->
        <section class="space-y-4">
            <h3 class="font-medium">
                Agregar identificador
            </h3>

            <form @submit.prevent="onSubmit" class="space-y-4">
                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Tipo
                    </label>

                    <input
                        v-model="tipo"
                        type="text"
                        placeholder="EAN13, UPC, CODE128..."
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Codigo *
                    </label>

                    <input
                        v-model="codigo"
                        type="text"
                        required
                        placeholder="Ingresa el codigo"
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Unidad de medida
                    </label>

                    <select
                        v-model="unidadId"
                        class="w-full rounded-lg border px-3 py-2"
                    >
                        <option :value="null">
                            sin unidad especifica
                        </option>

                        <option
                            v-for="unidad in unidadMedidaStore.unidadesMedida"
                            :key="unidad.id"
                            :value="unidad.id"
                        >
                            {{ unidad.nombre }}
                        </option>
                    </select>

                    <p class="mt-1 text-xs text-gray-500">
                        Permite asociar este codigo a una unidad especifica,
                        por ejemplo caja o pieza
                    </p>
                </div>

                <label class="flex items-center gap-2">
                    <input
                        v-model="esPrincipal"
                        type="checkbox"
                        class="rounded"
                    />

                    <span class="text-sm">
                        Identificador principal
                    </span>
                </label>

                <p
                    v-if="exitoMensaje"
                    class="text-sm text-green-600"
                >
                    {{ exitoMensaje }}
                </p>
                <p
                    v-if="errorMensaje"
                    class="text-sm text-red-600"
                >
                    {{ errorMensaje }}
                </p>

                <button
                    type="submit"
                    :disabled="guardando || cargando"
                    class="rounded-lg bg-blue-600 px-4 py-2 text-white
                    hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                {{ guardando ? 'Guardando...' : 'Guardar' }}
            </button>
            </form>
        </section>
    </div>
</template>