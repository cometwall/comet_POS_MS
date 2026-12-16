import { defineStore } from 'pinia'
import type { UnidadMedidaDto, CrearUnidadMedidaDto } from './types'
import { listarUnidadesMedidaRequest, crearUnidadMedidaRequest} from './api'

export const useUnidadMedidaStore = defineStore('unidadMedida', () => {
    //Estado
    const unidadesMedida = ref<UnidadMedidaDto[]>([])
    const cargando = ref(false)
    const error = ref<string | null>(null)

    //Getters

    //Acciones
    async function listarUnidadesMedida(): Promise<void> {
        cargando.value = true
        error.value = null
        try {
            unidadesMedida.value = await listarUnidadesMedidaRequest()
        }catch(err){
            error.value = 'Error al listar unidades de medida'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function crearUnidadMedida(dto: CrearUnidadMedidaDto): Promise<UnidadMedidaDto> {
        const unidadCreada = await crearUnidadMedidaRequest(dto)
        await listarUnidadesMedida()
        return unidadCreada
    }

    return {
        //Estado
        unidadesMedida,
        cargando,
        error,
        //Acciones
        listarUnidadesMedida,
        crearUnidadMedida
    }
})