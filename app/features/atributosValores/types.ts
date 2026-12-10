// --- DTOs que se envian al backend
export interface CrearAtributoValorDto {
    atributoId: number
    valor: string
    orden: number
}

// --- DTOs que se reciben del backend
export interface AtributoValorDto {
    id : number
    atributoId: number
    atributoNombre: string
    valor: string
    orden: number
}