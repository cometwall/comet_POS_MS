import { useApi } from '~/composables/useApi'
import type { CrearCategoriaDto, CategoriaDto } from './types'

export async function listarCategoriasRequest(): Promise<CategoriaDto[]> {
    const api = useApi()

    return api<CategoriaDto[]>('/api/Categoria', {
        method: 'GET'
    })
}

export async function crearCategoriaRequest(dto: CrearCategoriaDto): Promise<CategoriaDto> {
    const api = useApi()

    return api<CategoriaDto>('/api/Categoria/Crear', {
        method: 'POST',
        body: dto
    })
}