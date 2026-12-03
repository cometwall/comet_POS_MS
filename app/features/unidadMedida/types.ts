//  --- DTOs que se envian al backend
export interface CrearUnidadMedidaDto {
    nombre: string
    abreviatura: string
    claveSat: string | null
    permiteDecimales: boolean
}

//  --- DTOs que se reciben del backend
export interface UnidadMedidaDto {
    id: number
    nombre: string
    abreviatura: string
    claveSat: string | null
    permiteDecimales: boolean
    activa: boolean
    fechaCreacion: string
}