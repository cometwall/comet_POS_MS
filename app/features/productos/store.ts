import { defineStore } from 'pinia'
import {
    listarProductosRequest,
    crearProductoRequest
} from './api'

import type { 
    ProductoDto, 
    CrearProductoDto, 
    ProductoCreadoDto 
} from './types'

export const useProductosStore = defineStore('productos', () => {
    //Estado
    const productos = ref<ProductoDto[]>([])
    const cargando = ref(false)
    const error = ref<string | null>(null)
    //Getters

    //Acciones
    async function listarProductos(): Promise<void> {
        cargando.value = true
        error.value = null
        try {
            productos.value = await listarProductosRequest()
        } catch (err) {
            error.value = 'Error al listar los productos'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function crearProducto(dto: CrearProductoDto): Promise<ProductoCreadoDto> {
        const productoCreado = await crearProductoRequest(dto)
        await listarProductos()
        return productoCreado
    }

    return {
        //Estado
        productos,
        cargando,
        error,
        //Acciones
        listarProductos,
        crearProducto
    }

})