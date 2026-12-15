import { useApi } from '~/composables/useApi'
import type {
    SucursalDto,
    CrearSucursalDto,
    ActualizarSucursalDto
} from './types'

export async function listarSucursalesRequest(): Promise<SucursalDto[]> {
    const api = useApi()
    return api<SucursalDto[]>('/api/Sucursales', {
        method: 'GET'
    })
}

export async function listarSucursalesInactivasRequest(incluirInactivas: boolean): Promise<SucursalDto[]> {
    const api = useApi()
    return api<SucursalDto[]>(`/api/Sucursales/Inactivas`, {
        method: 'GET', 
        query: {
            incluirInactivas
        }
    })
}

export async function obtenerSucursalRequest(id: number): Promise<SucursalDto> {
    const api = useApi()
    return api<SucursalDto>(`/api/Sucursales/${id}`,{
        method: 'GET'
    })
}

export async function crearSucursalRequest(dto: CrearSucursalDto): Promise<SucursalDto> {
    const api = useApi()
    return api<SucursalDto>('/api/Sucursales/Crear', {
        method: 'POST',
        body: dto
    })
}

export async function actualizarSucursalRequest(id: number, dto: ActualizarSucursalDto): Promise<void> {
    const api = useApi()
    return api<void>(`/api/Sucursales/actualizar/${id}`, {
        method: 'PUT',
        body: dto
    })
}

export async function desactivarSucursalRequest(id: number): Promise<void> {
    const api = useApi()
    return api<void>(`/api/Sucursales/eliminar/${id}`, {
        method: 'DELETE'
    })
}