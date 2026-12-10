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

export interface AsignarAtributoDto {
    atributoId: number
    orden: number
}

export interface CrearVarianteValorInputDto {
    atributoId: number
    atributoValorId: number
}

export interface CrearVarianteDto {
    sku: string
    nombre: string
    precioVenta: number
    valores: CrearVarianteValorInputDto[]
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

export interface ProductoAtributoDto {
    productoId: number
    atributoId: number
    atributoNombre: string
    orden: number
}

export interface VarianteDto {
    id: number
    productoId : number
    sku: string
    nombre: string
    precioVenta: number
    activa: boolean
    esDefault: boolean
    valores: VarianteValorDto[]
}

export interface VarianteValorDto {
    atributoId: number
    atributoNombre: string
    atributoValorId: number
    valor: string
}