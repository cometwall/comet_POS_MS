export interface SucursalDto {
    id: number
    nombre: string
    codigo: string
    direccion: string | null
    telefono: string | null
    activa: boolean
    fechaCreacion: string
}

export interface CrearSucursalDto {
    nombre: string
    codigo: string
    direccion: string | null
    telefono: string | null
}

export interface ActualizarSucursalDto {
    nombre: string
    direccion: string | null
    telefono: string | null
    activa: boolean
}