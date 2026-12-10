import { useApi } from '~/composables/useApi'
import type {
    CrearIdentificadorDto,
    IdentificadorDto
} from './types'

export async function listarIdentificadoresRequest(): Promise<IdentificadorDto[]> {
    const api = useApi()

    return api<IdentificadorDto[]>('/api/Identificadores', {
        method: 'GET'
    })
}

export async function crearIdentificadorRequest(dto: CrearIdentificadorDto): Promise<IdentificadorDto> {
    const api = useApi()

    return api<IdentificadorDto>('/api/Identificadores/Crear', {
        method: 'POST',
        body: dto
    })
}