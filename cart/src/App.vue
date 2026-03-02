<template>
  <v-app :style="{ '--bg-image': `url(${bgImage})` }" class="app-with-bg">
    <v-app-bar density="compact" class="app-bar-overlay" elevation="0">
      <v-app-bar-title class="text-white pl-4">Boutique du Geek</v-app-bar-title>
      <v-spacer />
      <Navigation />
    </v-app-bar>
    <v-main class="main-overlay">
      <v-container fluid>
        <RouterView />
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { RouterView } from 'vue-router'
import Navigation from '@/components/Navigation.vue'
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import bgImage from '@/assets/Gemini_Generated_Image_vqcb4uvqcb4uvqcb.png'

const auth = useAuthStore()
const cart = useCartStore()

onMounted(() => {
  auth.initFromStorage()
  cart.initFromStorage()
})
</script>

<style scoped>
.app-with-bg {
  position: relative;
  min-height: 100vh;
}

.app-with-bg::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: var(--bg-image);
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  z-index: 0;
}

.app-with-bg::after {
  content: '';
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 0;
}

.app-with-bg :deep(.v-app-bar),
.app-with-bg :deep(.v-main),
.app-with-bg :deep(.v-main .v-container) {
  position: relative;
  z-index: 1;
}

.app-bar-overlay {
  background: rgba(0, 0, 0, 0.35) !important;
  backdrop-filter: blur(10px);
}

.main-overlay {
  color: rgba(255, 255, 255, 0.95);
}

.main-overlay :deep(.v-field),
.main-overlay :deep(.v-label),
.main-overlay :deep(.v-select .v-field__input) {
  color: rgba(255, 255, 255, 0.95) !important;
}

.main-overlay :deep(.v-field__outline) {
  --v-field-border-opacity: 0.5;
  color: rgba(255, 255, 255, 0.7);
}

.main-overlay :deep(h1),
.main-overlay :deep(.text-h4),
.main-overlay :deep(.text-h5),
.main-overlay :deep(.text-h6) {
  color: rgba(255, 255, 255, 0.98);
}
</style>
