import { defineStore } from 'pinia'
import type {
    VarianteRetornableDto,
    AsignarVarianteRetornableDto
} from './types'
import {
    listarVariantesRetornablesRequest,
    crearVarianteRetornableRequest
} from './api'  

export const useVarianteRetornableStore = defineStore('varianteRetornable', () => {
    //Estado
    const variantesRetornables = ref<VarianteRetornableDto[]>([])
    const cargando = ref(false)
    const error = ref<string | null>(null)

    //Getters
    function obtenerPorVariante(varianteId: number): VarianteRetornableDto[] {
        return variantesRetornables.value.filter(
            v => v.varianteId === varianteId
        )
    }
    //Acciones
    async function listarVariantesRetornables(): Promise<void> {
        cargando.value = true
        error.value = null
        try {
            variantesRetornables.value = await listarVariantesRetornablesRequest()
        } catch (err) {
            error.value = 'Error al listar variantes retornables'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function crearVarianteRetornable(dto: AsignarVarianteRetornableDto): Promise<VarianteRetornableDto> {
        const resultado = await crearVarianteRetornableRequest(dto)
        await listarVariantesRetornables()
        return resultado
    }

    return {
        // Estado
        variantesRetornables,
        cargando,
        error,
        // Getters
        obtenerPorVariante,
        // Acciones
        listarVariantesRetornables,
        crearVarianteRetornable
    }
})