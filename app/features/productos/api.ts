import { useApi } from '~/composables/useApi'
import type {
    CrearProductoDto,
    ProductoDto,
    ProductoCreadoDto,
    ProductoAtributoDto,
    AsignarAtributoDto,
    VarianteDto,
    CrearVarianteDto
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

export async function obtenerVariantesProductoRequest(productoId: number): Promise<VarianteDto[]> {
    const api = useApi()

    return api<VarianteDto[]>(`/api/Productos/${productoId}/Variantes`, {
        method: 'GET'
    })
}

export async function crearVarianteRequest(productoId: number, dto: CrearVarianteDto): Promise<VarianteDto> {
    const api = useApi()

    return api<VarianteDto>(`/api/Productos/${productoId}/Variantes/Crear`, {
        method: 'POST',
        body: dto
    })
}