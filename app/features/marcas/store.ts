import { defineStore } from 'pinia'
import {
    listarMarcasRequest,
    crearMarcaRequest
} from './api'

import type { CrearMarcaDto, MarcaDto } from './types'

export const useMarcasStore = defineStore('marcas', () => {
    //Estado
    const marcas = ref<MarcaDto[]>([])
    const cargando = ref(false)
    const error = ref<string | null>(null)

    //Getters

    //Acciones
    async function listarMarcas(): Promise<void> {
        cargando.value = true
        error.value = null

        try {
            marcas.value = await listarMarcasRequest()
        } catch (err) {
            error.value = 'Error al listar las marcas'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function crearMarca(dto: CrearMarcaDto): Promise<MarcaDto> {
        const marcaCreada = await crearMarcaRequest(dto)
        await listarMarcas()
        return marcaCreada
    }

    return {
        // Estado
        marcas,
        cargando,
        error,
        // Acciones
        listarMarcas,
        crearMarca
    }
})