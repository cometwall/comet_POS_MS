import { defineStore } from 'pinia'
import {
    listarIdentificadoresRequest,
    crearIdentificadorRequest
} from './api'
import type {
    IdentificadorDto,
    CrearIdentificadorDto
} from './types'

export const useIdentificadoresStore = defineStore('identificadores', () => {
    //Estado
    const identificadores = ref<IdentificadorDto[]>([])
    const cargando = ref(false)
    const error = ref<string | null>(null)

    //Getters
    function obtenerPorVariante(varianteId: number): IdentificadorDto[] {
        return identificadores.value.filter(
            identificador =>  identificador.varianteId === varianteId
        )
    }

    //Acciones
    async function listarIdentificadores(): Promise<void> {
        cargando.value = true
        error.value = null
        try {
            identificadores.value = await listarIdentificadoresRequest()
        } catch (err) {
            error.value = 'Error al listar identificadores'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function crearIdentificador(dto: CrearIdentificadorDto): Promise<IdentificadorDto> {
        const resultado = await crearIdentificadorRequest(dto)
        await listarIdentificadores()
        return resultado
    }

    return {
        //Estado
        identificadores,
        cargando,
        error,
        //Getters
        obtenerPorVariante,
        //Acciones
        listarIdentificadores,
        crearIdentificador
    }
})