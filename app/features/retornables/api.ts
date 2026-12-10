import { useApi } from '~/composables/useApi'
import type {
    CrearRetornableDto,
    RetornableDto
} from './types'

export async function crearRetornableRequest(dto: CrearRetornableDto): Promise<RetornableDto> {
    const api = useApi()
    return api<RetornableDto>('/api/Retornables/Crear', {
        method: 'POST',
        body: dto
    })
}

export async function listarRetornablesRequest(): Promise<RetornableDto[]> {
    const api = useApi()
    return api<RetornableDto[]>('/api/Retornables', {
        method: 'GET'
    })
}