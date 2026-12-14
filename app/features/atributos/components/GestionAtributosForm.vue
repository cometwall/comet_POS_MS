<script setup lang="ts">
import { useAtributosStore } from '../store';
import { useAtributosValoresStore } from '~/features/atributosValores/store'

const atributosStore = useAtributosStore()
const atributosValoresStore = useAtributosValoresStore()

// Crear atributo
const nombre = ref('')
const guardandoAtributo = ref(false)
const errorMensaje = ref('')
const exitoMensaje = ref('')

// Vslores por atributo
const atributoSeleccionadoId = ref<number | null>(null)
const valor = ref('')
const orden = ref(0)

const guardandoValor = ref(false)
const errorValorMensaje = ref('')
const exitoValorMensaje = ref('')

// Valores del atributo seleccionado
const valoresDelAtributo = computed(() => {
    if (atributoSeleccionadoId.value === null){
        return []
    }

    return  atributosValoresStore.obtenerPorAtributo(
        atributoSeleccionadoId.value
    )
})

//Carga inicial
onMounted(async () => {
    try {
        await Promise.all([
            atributosStore.listarAtributos(),
            atributosValoresStore.listarAtributosValores(),
        ])
    } catch (error: any) {
        errorMensaje.value = 
            typeof error.data === 'string'
                ? error.data
                : 'Error al cargar los atributos y sus valores'
    }
})

// Crear atributo
async function crearAtributo() {
    errorMensaje.value = ''
    exitoMensaje.value = ''

    if (!nombre.value.trim()) {
        errorMensaje.value = 'El nombre del atributo es obligatorio.'
        return
    }

    guardandoAtributo.value = true
    try {
        await atributosStore.crearAtributo({
            nombre: nombre.value.trim(),
        })

        nombre.value = ''
        exitoMensaje.value = 'Atributo creado correctamente.'
    } catch (error: any) {
        errorMensaje.value =
            typeof error.data === 'string'
                ? error.data
                : 'Error al crear el atributo'
    } finally {
        guardandoAtributo.value = false
    }
}

// Agregar valor
async function agreagarValor() {
    errorValorMensaje.value = ''
    exitoValorMensaje.value = ''

    if (atributoSeleccionadoId.value === null) {
        errorValorMensaje.value = 'Selecciona un atributo primero'
        return
    }

    if (!valor.value.trim()) {
        errorValorMensaje.value = 'El valor es obligatorio.'
        return
    }

    guardandoValor.value = true

    try {
        await atributosValoresStore.crearAtributoValor({
            atributoId: atributoSeleccionadoId.value,
            valor: valor.value.trim(),
            orden: orden.value,
        })

        valor.value = ''
        orden.value = 0

        exitoValorMensaje.value = 'Valor agregado correctamente.'
    } catch (error: any) {
        errorValorMensaje.value = 
        typeof error.data === 'string'
            ? error.data
            : 'Error al agregar el valor'
    } finally {
        guardandoValor.value = false
    }
}
</script>

<template>
    <div class="space-y-8">
        <!-- A. Crear Atributo -->
        <section class="space-y-4">
            <h3 class="font-medium">
                Crear Atributo
            </h3>

            <form
                class="space-y-3"
                @submit.prevent="crearAtributo"
            >
                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Nombre del atributo *
                    </label>

                    <input
                        v-model="nombre"
                        type="text"
                        placeholder="Ej. Color, Talla, Material..."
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
                    :disabled="guardandoAtributo"
                    class="rounded-lg bg-blue-600 px-4 py-2 text-white
                    hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {{ guardandoAtributo ? 'Creando...' : 'Crear atributo' }}
                </button>
            </form>
        </section>

        <hr />

        <!-- B. Valores por atributo -->
        <section class="space-y-4">
            <h3 class="font-medium">
                Valores por atributo
            </h3>

            <div>
                <label class="mb-1 block text-sm font-medium">
                    Seleccionar atributo
                </label>

                <select
                    v-model="atributoSeleccionadoId"
                    class="w-full rounded-lg border px-3 py-2"
                >
                    <option :value="null">
                        Selecciona un atributo
                    </option>

                    <option
                        v-for="atributo in atributosStore.atributos"
                        :key="atributo.id"
                        :value="atributo.id"
                    >
                        {{ atributo.nombre }}
                    </option>
                </select>
            </div>

            <!-- Lista de valores existentes -->
            <div v-if="atributoSeleccionadoId !== null">
                <h4 class="mb-2 text-sm font-medium">
                    Valores registrados
                </h4>

                <p
                    v-if="valoresDelAtributo.length === 0"
                    class="text-sm text-gray-500"
                >
                    Este atributo todavia no tiene valores resgistrados.
                </p>

                <ul
                    v-else
                    class="divide-y rounded-lg border"
                >
                    <li
                        v-for="atributoValor in valoresDelAtributo"
                        :key="atributoValor.id"
                        class="flex items-center justify-between p-3"
                    >
                        <span>{{ atributoValor.valor }}</span>

                        <span class="text-sm text-gray-500">
                            Orden: {{  atributoValor.orden }}
                        </span>
                    </li>
                </ul>
            </div>

            <!-- Formulario para agregar valor -->
            <form
                class="space-y-3"
                @submit.prevent="agreagarValor"
            >
                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Valor *
                    </label>

                    <input
                        v-model="valor"
                        type="text"
                        required
                        :disabled="atributoSeleccionadoId === null"
                        placeholder="Ej. Rojo, Azul, Grande..."
                        class="w-full rounded-lg border px-3 py-2 disabled:bg-gray-100"
                    />
                </div>

                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Orden
                    </label>

                    <input
                        v-model.number="orden"
                        type="number"
                        min="0"
                        :disabled="atributoSeleccionadoId === null"
                        class="w-full rounded-lg border px-3 py-2 disabled:bg-gray-100"
                    />
                </div>

                <p
                    v-if="errorValorMensaje"
                    class="text-sm text-red-600"
                >
                    {{ errorValorMensaje }}
                </p>

                <p
                    v-if="exitoValorMensaje"
                    class="text-sm text-green-600"
                >
                    {{ exitoValorMensaje }}
                </p>

                <button
                    type="submit"
                    :disabled="guardandoValor || atributoSeleccionadoId === null"
                    class="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700
                    disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {{ guardandoValor ? 'Guardando...' : 'Agregar valor' }}
                </button>
            </form>
        </section>

    </div>
</template>