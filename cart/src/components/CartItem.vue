<template>
  <v-card variant="outlined" class="card-glass pa-3">
    <div class="d-flex align-center flex-wrap ga-3">
      <v-avatar size="64" rounded>
        <v-img :src="item.product.image" :alt="item.product.name" cover />
      </v-avatar>
      <div class="flex-grow-1 min-width-0">
        <v-card-title class="text-subtitle-1 pa-0">
          {{ item.product.name }}
        </v-card-title>
        <v-card-subtitle class="pa-0">
          {{ item.product.price }} € / u.
        </v-card-subtitle>
      </div>
      <div class="d-flex align-center ga-1">
        <v-btn
          icon
          variant="outlined"
          size="small"
          density="compact"
          @click="decrement"
        >
          <v-icon>mdi-minus</v-icon>
        </v-btn>
        <span class="text-body-2 font-weight-medium" style="min-width: 1.5rem; text-align: center">
          {{ item.quantity }}
        </span>
        <v-btn
          icon
          variant="outlined"
          size="small"
          density="compact"
          @click="increment"
        >
          <v-icon>mdi-plus</v-icon>
        </v-btn>
      </div>
      <span class="text-subtitle-1 font-weight-bold">
        {{ item.product.price * item.quantity }} €
      </span>
      <v-btn
        icon
        variant="text"
        color="error"
        size="small"
        @click="remove"
        title="Supprimer"
      >
        <v-icon>mdi-delete-outline</v-icon>
      </v-btn>
    </div>
  </v-card>
</template>

<script setup lang="ts">
import type { CartItem } from '@/types/types'

const props = defineProps<{ item: CartItem }>()
const emit = defineEmits<{ updateQuantity: [quantity: number]; remove: [] }>()

function increment() {
  emit('updateQuantity', props.item.quantity + 1)
}

function decrement() {
  if (props.item.quantity <= 1) {
    emit('remove')
  } else {
    emit('updateQuantity', props.item.quantity - 1)
  }
}

function remove() {
  emit('remove')
}
</script>
