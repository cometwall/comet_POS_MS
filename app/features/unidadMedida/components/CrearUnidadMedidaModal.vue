<script setup lang="ts">
import { useUnidadMedidaStore } from '../store'
import type { UnidadMedidaDto } from '../types'

const emit = defineEmits<{
    creada: [unidad: UnidadMedidaDto]
    cerrar: []
}>()

const unidadMedidaStore = useUnidadMedidaStore()

const nombre = ref('')
const abreviatura = ref('')
const claveSat = ref('')
const permiteDecimales = ref(false)

const guardando = ref(false)
const errorMensaje = ref('')

async function onSubmit() {
    errorMensaje.value = ''

    if (!nombre.value.trim()) {
        errorMensaje.value = 'El nombre es obligatorio.'
        return
    }

    if (!abreviatura.value.trim()) {
        errorMensaje.value = 'La abreviatura es obligatoria.'
        return
    }

    guardando.value = true

    try {
        const unidadCreada = await unidadMedidaStore.crearUnidadMedida({
            nombre: nombre.value.trim(),
            abreviatura: abreviatura.value.trim(),
            claveSat: claveSat.value.trim() || null,
            permiteDecimales: permiteDecimales.value
        })

        emit('creada', unidadCreada)

        nombre.value = ''
        abreviatura.value = ''
        claveSat.value = ''
        permiteDecimales.value = false
    } catch (error: any) {
        errorMensaje.value = typeof error.data === 'string'
            ? error.data
            : 'Error al crear la unidad de medida.'
    } finally {
        guardando.value = false
    }
}
</script>

<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
    <div class="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
      <h3 class="mb-4 text-lg font-bold text-gray-900">
        Nueva unidad de medida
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
            placeholder="Ej. Kilogramo"
            class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label class="mb-1 block text-sm font-medium text-gray-700">
            Abreviatura
          </label>

          <input
            v-model="abreviatura"
            type="text"
            required
            placeholder="Ej. kg"
            class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label class="mb-1 block text-sm font-medium text-gray-700">
            Clave SAT
            <span class="font-normal text-gray-400">(Opcional)</span>
          </label>

          <input
            v-model="claveSat"
            type="text"
            placeholder="Clave del catálogo SAT"
            class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div class="flex items-center gap-2">
          <input
            id="permiteDecimales"
            v-model="permiteDecimales"
            type="checkbox"
            class="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />

          <label
            for="permiteDecimales"
            class="text-sm font-medium text-gray-700"
          >
            Permite cantidades decimales
          </label>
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