<script setup lang="ts">
import { useAuthStore } from '~/features/auth/store'

definePageMeta({
  publico: true
})

const auth = useAuthStore()

await navigateTo(auth.estaAutenticado ? '/dashboard' : '/login', { replace: true })
</script>

<template>
  <div />
</template>
