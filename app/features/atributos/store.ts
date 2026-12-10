import { defineStore } from 'pinia'
import type { 
    AtributoDto, 
    CrearAtributoDto 
} from './types'
import { 
    listarAtributosRequest, 
    crearAtributoRequest 
} from './api'

export const useAtributosStore = defineStore('atributos', () => {
    // Estado
    const atributos = ref<AtributoDto[]>([])
    const cargando = ref(false)
    const error = ref<string | null>(null)
    //Getters

    // Acciones
    async function listarAtributos(): Promise<void> {
        cargando.value = true
        error.value = null
        try {
            atributos.value = await listarAtributosRequest()
        } catch (err) {
            error.value = 'Error al listar atributos'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function crearAtributo(dto: CrearAtributoDto): Promise<AtributoDto> {
        const resultado = await crearAtributoRequest(dto)
        await listarAtributos()
        return resultado
    }

    return {
        // Estado
        atributos,
        cargando,
        error,
        // Acciones
        listarAtributos,
        crearAtributo
    }
})