// --- DTOs que se envian al backend
export interface CrearAtributoDto {
    nombre: string
}

// --- DTOs que se reciben del backend
export interface AtributoDto {
    id: number
    nombre: string
    activo: boolean
}