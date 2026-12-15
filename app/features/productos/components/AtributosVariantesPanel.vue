<script setup lang="ts">
import GestionAtributosForm from '~/features/atributos/components/GestionAtributosForm.vue'
import AsignarAtributosForm from './AsignarAtributosForm.vue'
import CrearVarianteForm from './crearVarianteForm.vue'

defineProps<{
    productoId: number
}>()

</script>

<template>
    <div class="space-y-8">
        <!-- 1. Gestion del catalogo de atributos -->
        <section>
            <GestionAtributosForm />
        </section>

        <hr />

        <!-- 2. Asignar atributos al peoducto -->
        <section>
            <AsignarAtributosForm
                :producto-id="productoId"
            />
        </section>

        <hr />

        <!-- 3. Crear variantes del producto -->
        <section>
            <CrearVarianteForm
                :producto-id="productoId"
            />
        </section>
        
    </div>
</template>