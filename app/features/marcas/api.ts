import { useApi } from '~/composables/useApi'
import type { CrearMarcaDto, MarcaDto } from './types'

export async function listarMarcasRequest(): Promise<MarcaDto[]> {
    const api = useApi()

    return api<MarcaDto[]>('/api/Marca', {
        method: 'GET'
    })
}

export async function crearMarcaRequest(dto: CrearMarcaDto): Promise<MarcaDto> {
    const api = useApi()

    return api<MarcaDto>('/api/Marca/Crear', {
        method: 'POST',
        body: dto
    })
}