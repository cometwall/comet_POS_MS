<script setup lang="ts">
import { useCategoriasStore } from '../store'
import type { CategoriaDto } from '../types'

const emit = defineEmits<{
    creada: [categoria: CategoriaDto]
    cerrar: []
}>()

const categoriasStore = useCategoriasStore()

const nombre = ref('')
const categoriaPadreId = ref<number | null>(null)

const guardando = ref(false)
const errorMensaje = ref('')

onMounted(async () => {
    if (categoriasStore.categorias.length === 0) {
        try {
            await categoriasStore.listarCategorias()
        } catch (error: any) {
            errorMensaje.value = typeof error.data === 'string'
                ? error.data
                : 'Error al cargar las categorías.'
        }
    }
})

async function onSubmit() {
    errorMensaje.value = ''

    if (!nombre.value.trim()) {
        errorMensaje.value = 'El nombre es obligatorio.'
        return
    }

    guardando.value = true

    try {
        const categoriaCreada = await categoriasStore.crearCategoria({
            nombre: nombre.value.trim(),
            categoriaPadreId: categoriaPadreId.value
        })

        emit('creada', categoriaCreada)
        nombre.value = ''
        categoriaPadreId.value = null
    } catch (error: any) {
        errorMensaje.value = typeof error.data === 'string'
            ? error.data
            : 'Error al crear la categoría.'
    } finally {
        guardando.value = false
    }
}
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
    <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
      <h3 class="mb-4 text-lg font-bold text-gray-900">
        Nueva categoría
      </h3>

      <form @submit.prevent="onSubmit" class="space-y-4">
        <div>
          <label class="mb-1 block text-sm font-medium text-gray-700">
            Nombre
          </label>

          <input
            v-model="nombre"
            type="text"
            required
            autofocus
            placeholder="Nombre de la categoría"
            class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label class="mb-1 block text-sm font-medium text-gray-700">
            Categoría padre
          </label>

          <select
            v-model="categoriaPadreId"
            class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option :value="null">
              Sin categoría padre
            </option>

            <option
              v-for="categoria in categoriasStore.categorias"
              :key="categoria.id"
              :value="categoria.id"
            >
              {{ categoria.nombre }}
            </option>
          </select>
        </div>

        <p v-if="errorMensaje" class="text-sm text-red-600">
          {{ errorMensaje }}
        </p>

        <div class="flex justify-end gap-2 pt-2">
          <button
            type="button"
            @click="emit('cerrar')"
            class="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"
          >
            Cancelar
          </button>

          <button
            type="submit"
            :disabled="guardando"
            class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {{ guardando ? 'Guardando...' : 'Guardar' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>