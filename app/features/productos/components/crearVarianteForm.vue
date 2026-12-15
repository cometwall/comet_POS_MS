<script setup lang="ts">
import { useProductosStore } from '~/features/productos/store'
import { useAtributosValoresStore } from '~/features/atributosValores/store'

const props = defineProps<{
    productoId: number
}>()

const productosStore = useProductosStore()
const atributosValoresStore = useAtributosValoresStore()

// Datos de la variante
const sku = ref('')
const nombre = ref('')
const precioVenta = ref<number | null>(null)

// Valores seleccionados por atributo
const valoresSeleccionados = ref<Record<number, number | null>>({})

// Estado del formulario
const guardando = ref(false)
const errorMensaje = ref('')
const exitoMensaje = ref('')

//Variantes existentes
const variantes = computed(() => productosStore.variantes)

// Inicializar los selects segun los atributos asignados
watch(
    () => productosStore.atributosAsignados,
    (atributos) => {
        const nuevosValores: Record<number, number | null> = {}

        atributos.forEach(atributo => {
            nuevosValores[atributo.atributoId] =
                valoresSeleccionados.value[atributo.atributoId] ?? null
        })

        valoresSeleccionados.value = nuevosValores
    },
    { immediate: true , deep: true}
)

// Carga inicial
onMounted(async() => {
    try {
        await productosStore.obtenerVariantesProducto(props.productoId)

        // Asegurar que los valores de atributos esten cargados
        if(atributosValoresStore.atributosValores.length === 0) {
            await atributosValoresStore.listarAtributosValores()
        }
    } catch (error: any) {
        errorMensaje.value = 
            typeof error.data === 'string'
                ? error.data
                : 'Error al cargar las variantes y los valores de atributos'
    }
})

//Crear variante
async function crearVarianteForm() {
  errorMensaje.value = ''
  exitoMensaje.value = ''

  // Validar SKU
  if (!sku.value.trim()) {
    errorMensaje.value = 'El SKU es obligatorio.'
    return
  }

  // Validar nombre
  if (!nombre.value.trim()) {
    errorMensaje.value = 'El nombre de la variante es obligatorio.'
    return
  }

  // Validar precio
  if (
    precioVenta.value === null ||
    !Number.isFinite(precioVenta.value) ||
    precioVenta.value < 0
  ) {
    errorMensaje.value = 'Ingresa un precio de venta válido.'
    return
  }

  // Validar que todos los atributos tengan un valor seleccionado
  const faltaValor = productosStore.atributosAsignados.some(
    atributo =>
      valoresSeleccionados.value[atributo.atributoId] === null ||
      valoresSeleccionados.value[atributo.atributoId] === undefined
  )

  if (faltaValor) {
    errorMensaje.value =
      'Debes seleccionar un valor para todos los atributos.'
    return
  }

  // Construir los valores de la variante
  const valores = productosStore.atributosAsignados.map(atributo => ({
    atributoId: atributo.atributoId,
    atributoValorId: valoresSeleccionados.value[atributo.atributoId] as number,
  }))

  guardando.value = true

  try {
    await productosStore.crearVariante(props.productoId, {
      sku: sku.value.trim(),
      nombre: nombre.value.trim(),
      precioVenta: precioVenta.value,
      valores,
    })

    // Limpiar formulario
    sku.value = ''
    nombre.value = ''
    precioVenta.value = null

    Object.keys(valoresSeleccionados.value).forEach(key => {
      valoresSeleccionados.value[Number(key)] = null
    })

    exitoMensaje.value = 'Variante creada correctamente.'
  } catch (error: any) {
    errorMensaje.value =
      typeof error.data === 'string'
        ? error.data
        : 'Error al crear la variante.'
  } finally {
    guardando.value = false
  }
}

</script>

<template>
    <div class="space-y-8">
        <!-- A. Variantes existentes -->
        <section class="space-y-3">
            <h3 class="font-medium">
                Variantes registradas
            </h3>

            <p
                v-if="variantes.length === 0"
                class="text-sm text-gray-500"
            >
                Este producto todavia no tiene variantes registradas.
            </p>

            <ul
                v-else
                class="divide-y rounded-lg border"
            >
                <li
                    v-for="variante in variantes"
                    :key="variante.id"
                    class="space-y-2 p-3"
                >
                    <div class="flex items-center justify-between gap-3">
                        <span class="font-medium">
                            {{ variante.nombre }}
                        </span>

                        <span
                            v-if="variante.esDefault"
                            class="rounded-full bg-blue-100 px-2 py-1 text-xs
                            font-medium text-blue-700"
                        >
                            Predeterminada
                        </span>
                    </div>

                    <div class="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-500">
                        <span>SKU: {{ variante.sku }}</span>
                        <span>Precio: {{ variante.precioVenta }}</span>
                    </div>
                </li>
            </ul>
        </section>

        <hr />

        <!-- B. Crear variante -->
        <section class="space-y-4">
            <h3 class="font-medium">
                Crear variante
            </h3>

            <form
                class="space-y-4"
                @submit.prevent="crearVarianteForm"
            >
                <!-- SKU -->
                <div>
                    <label class="mb-1 block text-sm font-medium">
                        SKU *
                    </label>

                    <input
                        v-model="sku"
                        type="text"
                        required
                        placeholder="Ej. CAM-ROJ-M"
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <!-- Nombre -->
                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Nombre de la variante *
                    </label>

                    <input
                        v-model="nombre"
                        type="text"
                        required
                        placeholder="Ej. Camisa roja talla mediana"
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <!-- Precio -->
                <div>
                    <label class="mb-1 block text-sm font-medium">
                        Precio de venta *
                    </label>

                    <input
                        v-model.number="precioVenta"
                        type="number"
                        min="0"
                        step="0.01"
                        required
                        placeholder="0.00"
                        class="w-full rounded-lg border px-3 py-2"
                    />
                </div>

                <hr />

                <!-- Valores dinamicos de atributos -->
                <div class="space-y-3">
                    <h4 class="text-sm font-medium">
                        Valores de los atributos
                    </h4>

                    <p
                        v-if="productosStore.atributosAsignados.length === 0"
                        class="text-sm text-gray-500"
                    >
                        Este producto no tiene atributos asignados.
                        Puedes crear una variante sin atributos.
                    </p>

                    <div
                        v-for="atributo in productosStore.atributosAsignados"
                        :key="atributo.atributoId"
                    >
                        <label class="mb-1 block text-sm font-medium">
                            {{ atributo.atributoNombre }}
                        </label>

                        <select
                            v-model="valoresSeleccionados[atributo.atributoId]"
                            required
                            class="w-full rounded-lg border px-3 py-2"
                        >
                            <option :value="null">
                                Selecciona {{ atributo.atributoNombre }}
                            </option>
    
                            <option
                                v-for="atributoValor in
                                atributosValoresStore.obtenerPorAtributo(atributo.atributoId)"
                                :key="atributoValor.id"
                                :value="atributoValor.id"
                            >
                                {{ atributoValor.valor }}
                            </option>
                        </select>
                    </div>
                </div>

                <!-- Mensajes -->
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
                    :disabled="guardando"
                    class="rounded-lg bg-blue-600 px-4 py-2 text-white
                    hover:bg-blue-700 disabled:cursor-not-allowed
                    disabled:opacity-50"
                >
                    {{ guardando ? 'Creando...' : 'Crear variante' }}
                </button>
            </form>
        </section>
        
    </div>
</template>