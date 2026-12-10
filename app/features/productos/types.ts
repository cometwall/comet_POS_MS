// --- DTOs que se envian al backend
export interface CrearProductoDto {
    nombre : string
    descripcion : string | null
    categoriaId: number | null
    marcaId: number | null
    unidadBaseId: number
    sku: string
    precioVenta: number
}

// --- DTOs que se reciben del backend

export interface ProductoDto {
    id: number
    nombre: string
    descripcion: string | null
    categoriaId: number | null
    marcaId: number | null
    sku: string | null
    precioVenta: number
}

export interface ProductoCreadoDto {
    id: number
    nombre: string
    descripcion: string | null
    categoriaId: number | null
    marcaId: number | null
    varianteId: number
    sku: string
    precioVenta: number
}