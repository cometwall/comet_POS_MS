<script setup lang="ts">
import { useMarcasStore } from '../store'
import type { MarcaDto } from '../types'

const emit = defineEmits<{
    creada: [marca: MarcaDto]
    cerrar: []
}>()

const marcasStore = useMarcasStore()

const nombre = ref('')
const guardando = ref(false)
const errorMensaje = ref('')

async function onSubmit() {
    errorMensaje.value = ''

    if (!nombre.value.trim()) {
        errorMensaje.value = 'El nombre es obligatorio.'
        return
    }

    guardando.value = true

    try {
        const marcaCreada = await marcasStore.crearMarca({
            nombre: nombre.value.trim()
        })

        emit('creada', marcaCreada)
        nombre.value = ''
    } catch (error: any) {
        errorMensaje.value = typeof error.data === 'string'
            ? error.data
            : 'Error al crear la marca.'
    } finally {
        guardando.value = false
    }
}
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
    <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
      <h3 class="mb-4 text-lg font-bold text-gray-900">
        Nueva marca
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
            placeholder="Nombre de la marca"
            class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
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