import { defineStore } from 'pinia'
import type {
    AsignarProductoSucursalDto,
    SucursalProductoDto
} from './types'
import { 
    listarProductosSucursalRequest, 
    crearProductoSucursalRequest 
} from './api'

export const useSucursalProductoStore = defineStore('sucursalProducto', () => {
    //Estado
    const productosSucursal = ref<SucursalProductoDto[]>([])
    const error = ref<string | null>(null)
    const cargando = ref(false)
    //Getters
    function obtenerPorVariante(varianteId: number): SucursalProductoDto[] {
        return productosSucursal.value.filter(
            producto => producto.varianteId === varianteId
        )
    }
    //Acciones
    async function listarProductosSucursal(): Promise<void> {
        cargando.value = true
        error.value = null
        try {
            productosSucursal.value = await listarProductosSucursalRequest()
        } catch (err) {
            error.value = 'Error al listar productos de la sucursal'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function crearProductoSucursal(dto: AsignarProductoSucursalDto): Promise<SucursalProductoDto> {
        const producto = await crearProductoSucursalRequest(dto)
        await listarProductosSucursal()
        return producto
    }

    return {
        // Estado
        productosSucursal,
        error,
        cargando,
        // Getters
        obtenerPorVariante,
        // Acciones
        listarProductosSucursal,
        crearProductoSucursal
    }

})