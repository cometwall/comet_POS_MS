import { useApi } from '~/composables/useApi'
import type {
    CrearProductoDto,
    ProductoDto,
    ProductoCreadoDto,
    ProductoAtributoDto,
    AsignarAtributoDto,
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

export async function obtenerAtributosProductoRequest(productoId: number): Promise<ProductoAtributoDto[]> {
    const api = useApi()

    return api<ProductoAtributoDto[]>(`/api/Productos/${productoId}/Atributos`, {
        method: 'GET'
    })
}

export async function asignarAtributoProductoRequest(productoId: number, dto: AsignarAtributoDto): Promise<ProductoAtributoDto> {
    const api = useApi()

    return api<ProductoAtributoDto>(`/api/Productos/${productoId}/Atributos/Asignar`, {
        method: 'POST',
        body: dto
    })
}