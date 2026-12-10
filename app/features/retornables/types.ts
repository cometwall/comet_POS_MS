// --- DTOs que se envian al backend
export interface CrearRetornableDto {
    codigo: string
    nombre: string
    descripcion: string | null
    valorDeposito: number
    costo: number | null
    esPropio: boolean
}
// --- DTOs que se reciben del backend
export interface RetornableDto {
    id: number
    empresaId: number
    codigo: string
    nombre: string
    descripcion: string | null
    valorDeposito: number
    costo: number | null
    esPropio: boolean
    activo: boolean
    fechaCreacion: string
}