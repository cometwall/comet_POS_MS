<script setup lang="ts">
import IdentificadorForm from '~/features/identificadores/components/IdentificadorForm.vue'
import AtributosVariantesPanel from '~/features/productos/components/AtributosVariantesPanel.vue'
definePageMeta({
    rolMinimo: 'Admin'
})
import { useProductosStore } from '~/features/productos/store'
import RetornablesPanel from '~/features/retornables/components/RetornablesPanel.vue'
import AsignarProductoSucursalForm from '~/features/sucursalProducto/components/AsignarProductoSucursalForm.vue'
import CollapsibleSection from '~/components/CollapsibleSection.vue'

const route = useRoute()
const productosStore = useProductosStore()

const varianteId = Number(route.query.varianteId)
const productoId = Number(route.query.productoId)

const cargando = ref(true)
const errorMensaje = ref('')

const producto = computed(() =>
    productosStore.productos.find(p => p.id === productoId)
)

const variante = computed(() =>
    productosStore.variantes.find(v => v.id === varianteId)
)

onMounted(async () => {
    try {
        await Promise.all([
            productosStore.listarProductos(),
            productosStore.obtenerVariantesProducto(productoId)
        ])
    } catch (error: any) {
        errorMensaje.value = typeof error.data === 'string'
            ? error.data
            : 'Error al cargar la informacion del producto.'
    } finally {
        cargando.value = false
    }
})
</script>

<template>
    <div class="mx-auto w-full max-w-3xl space-y-6 p-6">
        <NuxtLink
            to="/productos"
            class="text-sm font-medium text-blue-600 hover:text-blue-700"
        >
            &larr; Volver a productos
        </NuxtLink>

        <div
            v-if="cargando"
            class="text-center text-gray-500"
        >
            Cargando...
        </div>

        <template v-else>
            <h1 class="text-2xl font-semibold">
                Asignar sucursal
            </h1>

            <p
                v-if="producto && variante"
                class="text-sm text-gray-500"
            >
                {{ producto.nombre }} &mdash; {{ variante.nombre }}
            </p>

            <p
                v-if="errorMensaje"
                class="text-sm text-red-600"
            >
                {{ errorMensaje }}
            </p>

            <div class="rounded-lg bg-white p-6 shadow-sm">
                <AsignarProductoSucursalForm :variante-id="varianteId" />
            </div>

            <CollapsibleSection titulo="Codigos de barra" :opcional="true">
                <IdentificadorForm :variante-id="varianteId" />
            </CollapsibleSection>

            <CollapsibleSection titulo="Atributos y variantes" :opcional="true">
                <AtributosVariantesPanel :producto-id="productoId" />
            </CollapsibleSection>

            <CollapsibleSection titulo="Envases retornables" :opcional="true">
                <RetornablesPanel :variante-id="varianteId"/>
            </CollapsibleSection>
        </template>
    </div>
</template>