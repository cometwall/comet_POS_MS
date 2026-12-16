<script setup lang="ts">
definePageMeta({
    rolMinimo: 'Admin'
})
import CrearProductoForm from '~/features/productos/components/CrearProductoForm.vue';
import type { ProductoCreadoDto } from '../../features/productos/types'
import CollapsibleSection from '~/components/CollapsibleSection.vue';
import IdentificadorForm from '~/features/identificadores/components/IdentificadorForm.vue';
import AtributosVariantesPanel from '~/features/productos/components/AtributosVariantesPanel.vue';
import RetornablesPanel from '~/features/retornables/components/RetornablesPanel.vue';
import AsignarProductoSucursalForm from '~/features/sucursalProducto/components/AsignarProductoSucursalForm.vue';

const productoCreado = ref<ProductoCreadoDto | null>(null)
</script>

<template>
    <div class="mx-auto w-full max-w-3xl space-y-6 p-6">
        <h1 class="text-2xl font-semibold">
            Nuevo Producto
        </h1>

        <!-- Etapa 1: Crear producto -->
        <CrearProductoForm
            v-if="!productoCreado"
            @creado="productoCreado = $event"
        />
        <!-- Etapas posteriores: producto creado-->
        <template v-else>
            <!-- Resumen del producto -->
            <div class="rounded-lg border bg-white p-4 space-y-2">
                <h2 class="text-lg font-semibold">
                    Producto creado
                </h2>

                <p>
                    <span class="font-medium">Nombre:</span>
                    {{ productoCreado.nombre }}
                </p>

                <p>
                    <span class="font-medium">SKU</span>
                    {{ productoCreado.sku }}
                </p>

                <p>
                    <span class="font-medium">Variante:</span>
                    #{{ productoCreado.varianteId }}
                </p>
            </div>
            <!-- Etapa 2: Códigos de barra -->
            <CollapsibleSection
                titulo="Códigos de barra"
                :opcional="true"
            >
                <IdentificadorForm
                    :variante-id="productoCreado.varianteId"
                />
            </CollapsibleSection>
            <!-- Etapa 3: Atributos y variantes-->
             <CollapsibleSection
                titulo="Atributos y variantes"
                :opcional="true"
            >
            <AtributosVariantesPanel
                :producto-id="productoCreado.id"
            />
            </CollapsibleSection>
            <!-- Etapa 4: Envases retornables -->
            <CollapsibleSection
                titulo="Envases retornables"
                :opcional="true"
            >
                <RetornablesPanel
                    :variante-id="productoCreado.varianteId"
                />
            </CollapsibleSection>
            <!-- Etapa 5: Asignar a sucursal -->
            <section>
                <div class="flex items-center gap-2">
                    <h2 class="font-semibold">
                        Asignar a sucursal
                    </h2>

                    <span class="text-sm text-red-600">
                        (obligatorio)
                    </span>
                </div>
                
                <AsignarProductoSucursalForm
                    :variante-id="productoCreado.varianteId"
                />
            </section>
        </template>
    </div>
</template>
