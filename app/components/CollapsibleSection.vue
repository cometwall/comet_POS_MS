<script setup lang="ts">

defineProps<{
    titulo: string
    opcional?: boolean
}>()

const abierto = ref(false)
</script>

<template>
    <section class="w-full">
        <button
        type="button"
        class="flex w-full items-center justify-between py-3 text-left"
        @click="abierto = !abierto"
        >
            <span class="flex items-center gap-2">
                <span class="font-medium">{{ titulo }}</span>

                <span
                    v-if="opcional"
                    class="text-sm text-gray-500"
                >
                    (opcional)
                </span>
            </span>

            <span
                class="transition-transform"
                :class="{ 'rotate-90': abierto}"
                aria-hidden="true"
            >
                &gt;
            </span>
        </button>
        <div v-if="abierto">
            <slot />
        </div>
    </section>
</template>