//  --- DTOs que se envian al backend
export interface CrearCategoriaDto {
    nombre: string,
    categoriaPadreId: number | null
}

//  --- DTOs que se reciben del backend
export interface CategoriaDto {
    id: number,
    empresaId: number,
    categoriaPadreId: number | null,
    nombre: string
}