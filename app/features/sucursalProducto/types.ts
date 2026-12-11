// --- DTOs que se envian al backend
export interface AsignarProductoSucursalDto {
    sucursalId: number
    varianteId: number
    precioVenta: number
    stockMinimo: number
    stockMaximo: number | null
    puntoReorden: number | null
    ubicacion: string | null
}
// --- DTOs que se reciben del backend
export interface SucursalProductoDto {
    varianteId: number
    sucursalId: number
    precioVenta: number
    stockMinimo: number
    stockMaximo: number
    puntoReorden: number
    ubicacion: string | null
    cantidad: number
}