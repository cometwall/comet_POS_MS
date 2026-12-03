//  --- DTOs que se envian al backend
export interface CrearMarcaDto {
    nombre: string;
}
//  --- DTOs que se reciben del backend
export interface MarcaDto {
    id: number;
    empresaId: number;
    nombre: string;
}