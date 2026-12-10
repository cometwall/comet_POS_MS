import { defineStore } from 'pinia'
import type{
    AtributoValorDto,
    CrearAtributoValorDto
} from './types'
import {
    listarAtributosValoresRequest,
    crearAtributoValorRequest
} from './api'

export const useAtributosValoresStore = defineStore('atributosValores', () => {
    // Estado
    const atributosValores = ref<AtributoValorDto[]>([])
    const cargando = ref(false)
    const error = ref<string | null>(null)

    //Getters
    function obtenerPorAtributo(atributoId: number): AtributoValorDto[] {
        return atributosValores.value.filter(
            av => av.atributoId === atributoId
        )
    }

    //Acciones
    async function listarAtributosValores(): Promise<void> {
        cargando.value = true
        error.value = null
        try {
            atributosValores.value = await listarAtributosValoresRequest()
        } catch (err) {
            error.value = 'Error al listar atributos valores'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function crearAtributoValor(dto: CrearAtributoValorDto): Promise<AtributoValorDto> {
        const resultado = await crearAtributoValorRequest(dto)
        await listarAtributosValores()
        return resultado
    }

    return {
        // Estado
        atributosValores,
        cargando,
        error,
        // Getters
        obtenerPorAtributo,
        // Acciones
        listarAtributosValores,
        crearAtributoValor
    }
})