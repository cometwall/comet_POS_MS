
<script setup lang="ts">
import { useRetornablesStore } from '../store'

const retornablesStore = useRetornablesStore()

// Crear retornable
const codigo = ref('')
const nombre = ref('')
const descripcion = ref('')
const valorDeposito = ref<number | null>(0)
const costo = ref<number | null>(null)
const esPropio = ref(false)

const guardandoRetornable = ref(false)
const errorMensaje = ref('')
const exitoMensaje = ref('')

// Carga inicial
onMounted(async () => {
    if (retornablesStore.retornables.length === 0) {
        try {
            await retornablesStore.listarRetornables()
        } catch (error: any) {
            errorMensaje.value =
                typeof error.data === 'string'
                    ? error.data
                    : 'Error al cargar los retornables'
        }
    }
})

// Crear retornable
async function crearRetornable() {
    errorMensaje.value = ''
    exitoMensaje.value = ''

    if (!codigo.value.trim()) {
        errorMensaje.value = 'El código es obligatorio.'
        return
    }

    if (!nombre.value.trim()) {
        errorMensaje.value = 'El nombre es obligatorio.'
        return
    }

    if (
        valorDeposito.value === null ||
        !Number.isFinite(valorDeposito.value) ||
        valorDeposito.value < 0
    ) {
        errorMensaje.value = 'El valor del depósito debe ser un número válido mayor o igual a cero.'
        return
    }

    if (
        costo.value !== null &&
        (!Number.isFinite(costo.value) || costo.value < 0)
    ) {
        errorMensaje.value = 'El costo debe ser un número válido mayor o igual a cero.'
        return
    }

    guardandoRetornable.value = true

    try {
        await retornablesStore.crearRetornable({
            codigo: codigo.value.trim(),
            nombre: nombre.value.trim(),
            descripcion: descripcion.value.trim() || null,
            valorDeposito: valorDeposito.value,
            costo: costo.value,
            esPropio: esPropio.value,
        })

        codigo.value = ''
        nombre.value = ''
        descripcion.value = ''
        valorDeposito.value = 0
        costo.value = null
        esPropio.value = false

        exitoMensaje.value = 'Retornable creado correctamente.'
    } catch (error: any) {
        errorMensaje.value =
            typeof error.data === 'string'
                ? error.data
                : 'Error al crear el retornable'
    } finally {
        guardandoRetornable.value = false
    }
}
</script>

<template>
    <div class="space-y-8">
        <!-- A. Retornables existentes -->
        <section class="space-y-4">
            <h3 class="font-medium">
                Retornables existentes
            </h3>

            <p
                v-if="retornablesStore.retornables.length === 0"
                class="text-sm text-gray-500"
            >
                No hay retornables registrados.
            </p>

            <ul
                v-else
                class="divide-y rounded-lg border"
            >
                <li
                    v-for="retornable in retornablesStore.retornables"
                    :key="retornable.id"
                    class="space-y-2 p-3"
                >
                    <div class="flex items-center justify-between gap-2">
                        <span class="font-medium">
                            {{ retornable.nombre }}
                        </span>

                        <span
                            v-if="retornable.esPropio"
                            class="rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-700"
                        >
                            Propio
                        </span>
                    </div>

                    <div class="grid grid-cols-2 gap-2 text-sm text-gray-600">
                        <span>
                            Código: {{ retornable.codigo }}
                        </span>

                        <span>
                            Depósito: {{ retornable.valorDeposito }}
                        </span>

                        <span v-if="retornable.costo !== null">
                            Costo: {{ retornable.costo }}
                        </span>
                    </div>
                </li>
            </ul>
        </section>

        <hr />

        <!-- B. Crear retornable -->
        <section class="space-y-4">
            <h3 class="font-medium">
                Crear Retornable
            </h3>

            <form
                class="space-y-3"
                @submit.prevent="crearRetornable"
            >
                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Código *
                    </label>

                    <input
                        v-model="codigo"
                        type="text"
                        required
                        placeholder="Ej. RET-001"
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Nombre *
                    </label>

                    <input
                        v-model="nombre"
                        type="text"
                        required
                        placeholder="Ej. Caja retornable"
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Descripción
                    </label>

                    <textarea
                        v-model="descripcion"
                        rows="3"
                        placeholder="Descripción opcional..."
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Valor del depósito *
                    </label>

                    <input
                        v-model.number="valorDeposito"
                        type="number"
                        min="0"
                        step="any"
                        required
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Costo
                    </label>

                    <input
                        v-model.number="costo"
                        type="number"
                        min="0"
                        step="any"
                        placeholder="Costo opcional"
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <div class="flex items-center gap-2">
                    <input
                        id="esPropio"
                        v-model="esPropio"
                        type="checkbox"
                        class="h-4 w-4 rounded border"
                    />

                    <label
                        for="esPropio"
                        class="text-sm font-medium"
                    >
                        Es un retornable propio
                    </label>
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
                    :disabled="guardandoRetornable"
                    class="rounded-lg bg-blue-600 px-4 py-2 text-white
                    hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {{ guardandoRetornable ? 'Creando...' : 'Crear retornable' }}
                </button>
            </form>
        </section>
    </div>
</template>
