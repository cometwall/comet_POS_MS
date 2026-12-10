// --- DTOs que se envian al backend
export interface CrearIdentificadorDto {
    varianteId: number
    tipo: string
    codigo: string
    unidadId: number | null
    esPrincipal: boolean
}

// --- DTOs que se reciben del backend
export interface IdentificadorDto {
    id: number
    empresaId: number
    varianteId: number
    tipo: string
    codigo: string
    unidadId: number
    esPrincipal: boolean
    activo: boolean
    fechaCreacion: string
}