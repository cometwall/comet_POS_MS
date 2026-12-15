import { defineStore } from 'pinia'
import type { CrearSucursalDto, SucursalDto, ActualizarSucursalDto } from './types'
import {
    listarSucursalesRequest, 
    listarSucursalesInactivasRequest,
    obtenerSucursalRequest,
    crearSucursalRequest,
    actualizarSucursalRequest,
    desactivarSucursalRequest
} from './api'

export const useSucursalesStore = defineStore('sucursales', () => {
    // Estado
    const sucursales = ref<SucursalDto[]>([])
    const error = ref<string | null>(null)
    const cargando = ref(false)

    // Getters
    // Acciones
    async function listarSucursales(): Promise<void> {
        cargando.value = true
        error.value = null
        try {
            sucursales.value = await listarSucursalesRequest()
        } catch (err) {
            error.value = 'Error al listar sucursales'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function listarSucursalesInactivas(incluirInactivas: boolean): Promise<void> {
        cargando.value = true
        error.value = null
        try {
            sucursales.value = await listarSucursalesInactivasRequest(incluirInactivas)
        } catch (err) {
            error.value = 'Error al listar sucursales inactivas'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function obtenerSucursal(id: number): Promise<SucursalDto> {
        cargando.value = true
        error.value = null
        try {
            const response = await obtenerSucursalRequest(id)
            return response
        } catch (err) {
            error.value = 'Error al obtener sucursal'
            throw err
        } finally {
            cargando.value = false
        }
    }

    async function crearSucursal(dto: CrearSucursalDto): Promise<SucursalDto> {
        const sucursalCreada = await crearSucursalRequest(dto)
        await listarSucursales()
        return sucursalCreada
    }

    async function actualizarSucursal(id: number, dto: ActualizarSucursalDto): Promise<void> {
        await actualizarSucursalRequest(id, dto)
        await listarSucursales()
    }

    async function desactivarSucursal(id: number): Promise<void> {
        await desactivarSucursalRequest(id)
        await listarSucursales()
    }

    return {
        // Estado
        sucursales,
        error,
        cargando,
        // Acciones
        listarSucursales,
        listarSucursalesInactivas,
        obtenerSucursal,
        crearSucursal,
        actualizarSucursal,
        desactivarSucursal
    }
})
