import { defineStore } from 'pinia'
import { listarCategoriasRequest, crearCategoriaRequest } from './api'
import type { CategoriaDto, CrearCategoriaDto } from './types'

export const useCategoriasStore = defineStore('categorias', () => {
    //Estado
    const categorias = ref<CategoriaDto[]>([])
    const cargando = ref(false)
    const error = ref<string | null>(null)

    //Getters
    const categoriasRaiz = computed(() =>
        categorias.value.filter(categoria => categoria.categoriaPadreId === null)
    )

    //Acciones
    async function listarCategorias(): Promise<void> {
        cargando.value = true
        error.value = null

        try {
            categorias.value = await listarCategoriasRequest()
        }catch(err){
            error.value = 'Error al listar las categorias'
            throw err
        }finally{
            cargando.value = false
        }
    }

    async function crearCategoria(dto: CrearCategoriaDto): Promise<CategoriaDto>{
        const categoriaCreada = await crearCategoriaRequest(dto)
        await listarCategorias()
        return categoriaCreada
    }

    return {
        //Estado
        categorias,
        cargando,
        error,

        //Getters
        categoriasRaiz,

        //Acciones
        listarCategorias,
        crearCategoria
    }
})
