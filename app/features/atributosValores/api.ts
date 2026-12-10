import { useApi } from '~/composables/useApi'
import type {
    CrearAtributoValorDto,
    AtributoValorDto
} from './types'

export async function listarAtributosValoresRequest(): Promise<AtributoValorDto[]> {
    const api = useApi()

    return api<AtributoValorDto[]>('/api/AtributoValores', {
        method: 'GET'
    })
}

export async function crearAtributoValorRequest(dto:CrearAtributoValorDto): Promise<AtributoValorDto> {
    const api = useApi()

    return api<AtributoValorDto>('/api/AtributoValores/Crear',{
        method: 'POST',
        body: dto
    })
}