import { useApi } from '~/composables/useApi'
import type {
    CrearAtributoDto,
    AtributoDto
} from './types'

export async function listarAtributosRequest(): Promise<AtributoDto[]> {
    const api = useApi()

    return api<AtributoDto[]>('/api/Atributos', {
        method: 'GET'
    })
}

export async function crearAtributoRequest(dto: CrearAtributoDto): Promise<AtributoDto> {
    const api = useApi()

    return api<AtributoDto>('/api/Atributos/Crear',{
        method: 'POST',
        body: dto
    })
}