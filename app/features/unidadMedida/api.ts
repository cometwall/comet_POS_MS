import { useApi } from '~/composables/useApi'
import type { CrearUnidadMedidaDto, UnidadMedidaDto } from './types'

export async function listarUnidadesMedidaRequest(): Promise<UnidadMedidaDto[]> {
    const api = useApi()

    return api<UnidadMedidaDto[]>('/api/UnidadesMedida' , {
        method: 'GET'
    })
}

export async function crearUnidadMedidaRequest(dto: CrearUnidadMedidaDto): Promise<UnidadMedidaDto> {
    const api = useApi()

    return api<UnidadMedidaDto>('/api/UnidadesMedida/Crear', {
        method: 'POST',
        body: dto
    })
}