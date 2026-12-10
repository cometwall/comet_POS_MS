// --- DTOs que se envian al backend
export interface AsignarVarianteRetornableDto {
    varianteId: number
    retornableId: number
    cantidadPorUnidad: number
}
// --- DTOs que se reciben del backend
export interface VarianteRetornableDto {
    varianteId: number
    retornableId: number
    retornableCodigo: string
    retornableNombre: string
    cantidadPorUnidad: number
}