<template>
  <v-card variant="outlined" class="card-glass d-flex flex-column" height="100%">
    <v-img
      :src="product.image"
      :alt="product.name"
      cover
      aspect-ratio="1"
      class="bg-grey-lighten-2"
    />
    <v-card-title class="text-subtitle-1">{{ product.name }}</v-card-title>
    <v-card-subtitle>{{ product.category }}</v-card-subtitle>
    <v-card-text class="pt-0">
      <span class="text-h6 font-weight-bold">{{ product.price }} €</span>
    </v-card-text>
    <v-spacer />
    <v-card-actions>
      <v-btn variant="flat" block class="card-glass-btn" @click="$emit('add')">
        Ajouter au panier
      </v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup lang="ts">
import type { Product } from '@/types/types'

defineProps<{ product: Product }>()
defineEmits<{ add: [] }>()
</script>
