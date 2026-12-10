import { defineStore } from 'pinia'
import {
    listarProductosRequest,
    crearProductoRequest,
    obtenerAtributosProductoRequest,
    asignarAtributoProductoRequest,
    obtenerVariantesProductoRequest,
    crearVarianteRequest
} from './api'

import type { 
    ProductoDto, 
    CrearProductoDto, 
    ProductoCreadoDto,
    ProductoAtributoDto,
    AsignarAtributoDto,
    VarianteDto,
    CrearVarianteDto
} from './types'

export const useProductosStore = defineStore('productos', () => {
    //Estado
    const productos = ref<ProductoDto[]>([])
    const atributosAsignados = ref<ProductoAtributoDto[]>([])
    const variantes = ref<VarianteDto[]>([])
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

    async function obtenerAtributosProducto(productoId: number): Promise<void> {
        cargando.value = true
        error.value = null
        try {
            atributosAsignados.value = await obtenerAtributosProductoRequest(productoId)
        } catch (err) {
            error.value = 'Error al obtener los atributos del producto'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function asignarAtributoProducto(productoId: number, dto: AsignarAtributoDto): Promise<ProductoAtributoDto> {
        const atributoAsignado = await asignarAtributoProductoRequest(productoId, dto)
        await obtenerAtributosProducto(productoId)
        return atributoAsignado
    }

    async function obtenerVariantesProducto(productoId: number): Promise<void> {
        cargando.value = true
        error.value = null
        try {
            variantes.value = await obtenerVariantesProductoRequest(productoId)
        } catch (err) {
            error.value = 'Error al obtener las variantes del producto'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function crearVariante(productoId: number, dto: CrearVarianteDto): Promise<VarianteDto> {
        const varianteCreada = await crearVarianteRequest(productoId, dto)
        await obtenerVariantesProducto(productoId)
        return varianteCreada
    }

    return {
        //Estado
        productos,
        cargando,
        error,
        atributosAsignados,
        variantes,

        //Getters

        //Acciones
        listarProductos,
        crearProducto,
        obtenerAtributosProducto,
        asignarAtributoProducto,
        obtenerVariantesProducto,
        crearVariante
    }

})