import { defineStore } from 'pinia'
import type { 
    RetornableDto, 
    CrearRetornableDto 
} from './types'
import { 
    crearRetornableRequest, 
    listarRetornablesRequest 
} from './api'

export const useRetornablesStore = defineStore('retornables', () => {
    // Estado
    const retornables = ref<RetornableDto[]>([])
    const cargando = ref(false)
    const error = ref<string | null>(null)

    //Getters

    //Acciones
    async function listarRetornables(): Promise<void> {
        cargando.value = true
        error.value = null
        try {
            retornables.value = await listarRetornablesRequest()
        } catch (err) {
            error.value = 'Error al listar retornables'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function crearRetornable(dto: CrearRetornableDto): Promise<RetornableDto> {
        const retornable = await crearRetornableRequest(dto)
        await listarRetornables()
        return retornable
    }

    return {
        // Estado
        retornables,
        cargando,
        error,
        // Acciones
        listarRetornables,
        crearRetornable
    }
})