import { useApi } from '~/composables/useApi'
import type {
    CrearProductoDto,
    ProductoDto,
    ProductoCreadoDto
} from './types'

export async function listarProductosRequest(): Promise<ProductoDto[]> {
    const api = useApi()
    
    return api<ProductoDto[]>('/api/Productos',{
        method: 'GET'
    })
}

export async function crearProductoRequest(dto: CrearProductoDto): Promise<ProductoCreadoDto> {
    const api = useApi()

    return api<ProductoCreadoDto>('/api/Productos/Crear', {
        method: 'POST',
        body: dto
    })
}