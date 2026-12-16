<script setup lang="ts">
    import { useProductosStore } from '../store'
    import { useMarcasStore } from '~/features/marcas/store'
    import { useCategoriasStore } from '~/features/categorias/store'
    import { useUnidadMedidaStore } from '~/features/unidadMedida/store'
    import CrearMarcaModal from '~/features/marcas/components/CrearMarcaModal.vue'
    import CrearCategoriaModal from '~/features/categorias/components/CrearCategoriaModal.vue'
    import CrearUnidadMedidaModal from '~/features/unidadMedida/components/CrearUnidadMedidaModal.vue'
    import type { MarcaDto } from '~/features/marcas/types'
    import type { CategoriaDto } from '~/features/categorias/types'
    import type { UnidadMedidaDto } from '~/features/unidadMedida/types'

    import type { CrearProductoDto, ProductoCreadoDto } from '../types'

    // Declaracion de eventos emitidos por el componente
    // 'creado' se emite cuando un producto es creado exitosamente
    // ProductoCreadoDto contiene la información del producto que fue creado exitosamente
    const emit = defineEmits<{
        creado: [producto: ProductoCreadoDto]
    }>()

    //Stores
    const marcasStore = useMarcasStore()
    const categoriasStore = useCategoriasStore()
    const unidadMedidaStore = useUnidadMedidaStore()
    const productosStore = useProductosStore()

    // Modales para crear nuevas entidades
    const mostrarCrearMarcaModal = ref(false)
    const mostrarCrearCategoriaModal = ref(false)
    const mostrarCrearUnidadMedidaModal = ref(false)

    //Datos de los selects
    //Al montar el componente, carga simultaneamente 
    // las marcas, categorias y unidades de medida.
    onMounted(async () =>{
        await Promise.all([
            marcasStore.listarMarcas(),
            categoriasStore.listarCategorias(),
            unidadMedidaStore.listarUnidadesMedida()
        ])
    })

    // Campos del formulario
    const nombre = ref('')
    const descripcion = ref('')
    const categoriaId = ref<number | null>(null)
    const marcaId = ref<number | null>(null)
    const unidadBaseId = ref<number | null>(null)
    const sku = ref('')
    const precioVenta = ref<number>(0)

    // Estado
    const cargando = ref(false)
    const errorGeneral = ref('')

    // Handlers de los modales
    function onMarcaCreada(marca: MarcaDto) {
        marcaId.value = marca.id
        mostrarCrearMarcaModal.value = false
    }
    
    function onCategoriaCreada(categoria: CategoriaDto) {
        categoriaId.value = categoria.id
        mostrarCrearCategoriaModal.value = false
    }
    
    function onUnidadCreada(unidad: UnidadMedidaDto) {
        unidadBaseId.value = unidad.id
        mostrarCrearUnidadMedidaModal.value = false
    }


    async function onSubmit() {
        errorGeneral.value = ''

        if (unidadBaseId.value === null){
            errorGeneral.value = 'Debes seleccionar una unidad de medida'
            return
        }

        cargando.value = true

        try{
            const dto: CrearProductoDto = {
                nombre: nombre.value,
                descripcion: descripcion.value,
                categoriaId: categoriaId.value,
                marcaId: marcaId.value,
                unidadBaseId: unidadBaseId.value,
                sku: sku.value,
                precioVenta: precioVenta.value
            }
            const resultado = await productosStore.crearProducto(dto)

            emit('creado', resultado)
        }catch(error: any){
            errorGeneral.value = typeof error.data === 'string'
                ? error.data
                : 'Ocurrio un error. Intenta de nuevo'
        } finally {
            cargando.value = false
        }
    }

</script>

<template>
    <div class="w-full rounded-lg bg-white p-6 shadow-sm">
        <h3 class="mb-6 text-lg font-bold text-gray-900">
            Nuevo Producto
        </h3>

        <form @submit.prevent="onSubmit" class="space-y-4">
            <!-- Nombre -->
            <div>
                <label class="mb-1 block text-sm font-medium text-gray-700">
                    Nombre
                </label>
                <input
                    v-model="nombre"
                    type="text"
                    required
                    placeholder="Nombre del producto"
                    class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
            </div>

            <!-- SKU -->
            <div>
                <label class="mb-1 block text-sm font-medium text-gray-700">
                    SKU
                </label>
                <input
                    v-model="sku"
                    type="text"
                    required
                    placeholder="Codigo SKU"
                    class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
            </div>

            <!-- Descripcion -->
            <div>
                <label class="mb-1 block text-sm font-medium text-gray-700">
                    Descripcion
                </label>
                <textarea
                    v-model="descripcion"
                    rows="3"
                    placeholder="Descripcion del producto"
                    class="w-full resize-none rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
            </div>

            <!-- Categoria -->
            <div>
                <div class="mb-1 flex items-center justify-between">
                    <label class="block text-sm font-medium text-gray-700">
                        Categoria
                    </label>
                    <button
                        type="button"
                        @click="mostrarCrearCategoriaModal = true"
                        class="text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                        + Nueva categoria
                    </button>
                </div>

                <select
                    v-model="categoriaId"
                    class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                    <option :value="null">Sin categoria</option>
                    <option
                        v-for="categoria in categoriasStore.categorias"
                        :key="categoria.id"
                        :value="categoria.id"
                    >
                        {{ categoria.nombre }}
                    </option>
                </select>
            </div>

            <!-- Marca -->
            <div>
                <div class="mb-1 flex items-center justify-between">
                    <label class="block text-sm font-medium text-gray-700">
                        Marca
                    </label>
                    <button
                        type="button"
                        @click="mostrarCrearMarcaModal = true"
                        class="text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                        + Nueva marca
                    </button>
                </div>

                <select
                    v-model="marcaId"
                    class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                    <option :value="null">Sin marca</option>
                    <option
                        v-for="marca in marcasStore.marcas"
                        :key="marca.id"
                        :value="marca.id"
                    >
                        {{ marca.nombre }}
                    </option>
                </select>
            </div>

            <!-- Unidad de medida -->
            <div>
                <div class="mb-1 flex items-center justify-between">
                    <label class="block text-sm font-medium text-gray-700">
                        Unidad de medida
                    </label>
                    <button
                        type="button"
                        @click="mostrarCrearUnidadMedidaModal = true"
                        class="text-sm font-medium text-blue-600 hover:text-blue-700"
                    >
                        + Nueva unidad
                    </button>
                </div>

                <select
                    v-model="unidadBaseId"
                    required
                    class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                >
                    <option :value="null" disabled>
                        Selecciona una unidad
                    </option>
                    <option
                        v-for="unidad in unidadMedidaStore.unidadesMedida"
                        :key="unidad.id"
                        :value="unidad.id"
                    >
                        {{ unidad.nombre }}
                    </option>
                </select>
            </div>

            <!-- Precio de venta -->
            <div>
                <label class="mb-1 block text-sm font-medium text-gray-700">
                    Precio de venta
                </label>
                <input
                    v-model.number="precioVenta"
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    placeholder="0.00"
                    class="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
            </div>

            <!-- Errores -->
            <p v-if="errorGeneral" class="text-sm text-red-600">
                {{ errorGeneral }}
            </p>

            <!-- Boton crear -->
            <div class="flex justify-end pt-2">
                <button
                    type="submit"
                    :disabled="cargando"
                    class="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {{ cargando ? 'Creando producto...' : 'Crear producto' }}
                </button>
            </div>
        </form>

        <!-- Modales -->
        <CrearMarcaModal
            v-if="mostrarCrearMarcaModal"
            @creada="onMarcaCreada"
            @cerrar="mostrarCrearMarcaModal = false"
        />

        <CrearCategoriaModal
            v-if="mostrarCrearCategoriaModal"
            @creada="onCategoriaCreada"
            @cerrar="mostrarCrearCategoriaModal = false"
        />

        <CrearUnidadMedidaModal
            v-if="mostrarCrearUnidadMedidaModal"
            @creada="onUnidadCreada"
            @cerrar="mostrarCrearUnidadMedidaModal = false"
        />
    </div>
</template>