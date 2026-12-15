<script setup lang="ts">
import GestionRetornablesForm from './GestionRetornablesForm.vue'
import AsignarVarianteRetornableForm from './AsignarVarianteRetornableForm.vue'

defineProps<{
    varianteId: number
}>()
</script>

<template>
    <div class="space-y-8">
        <!-- A. Gestion de retornables -->
        <GestionRetornablesForm />

        <hr />

        <!-- B. Asignacion de retornables a la variante -->
        <AsignarVarianteRetornableForm
            :variante-id="varianteId" 
        />
    </div>
</template>