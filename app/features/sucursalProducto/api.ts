import { useApi } from '~/composables/useApi'
import type {
    AsignarProductoSucursalDto,
    SucursalProductoDto
} from './types'

export async function listarProductosSucursalRequest(): Promise<SucursalProductoDto[]> {
    const api = useApi()
    return api<SucursalProductoDto[]>('/api/SucursalProducto', {
        method: 'GET'
    })
}

export async function crearProductoSucursalRequest(dto: AsignarProductoSucursalDto): Promise<SucursalProductoDto> {
    const api = useApi()
    return api<SucursalProductoDto>('/api/SucursalProducto/Crear', {
        method: 'POST',
        body: dto
    })
}