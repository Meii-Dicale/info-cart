<template>
  <div>
    <v-row align="center" class="mb-4">
      <v-col cols="12" md="6">
        <h1 class="text-h4">Boutique</h1>
      </v-col>
      <v-col cols="12" md="6">
        <v-select
          :model-value="products.selectedCategory"
          :items="categoryItems"
          label="Catégorie"
          density="compact"
          variant="outlined"
          hide-details
          @update:model-value="products.setSelectedCategory"
        />
      </v-col>
    </v-row>

    <v-progress-linear v-if="products.loading" indeterminate color="white" class="mb-4" />

    <v-alert v-else-if="products.error" type="error" variant="tonal" class="card-glass mb-4">
      {{ products.error }}
    </v-alert>

    <v-row v-else>
      <v-col
        v-for="product in products.filteredProducts"
        :key="product.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <ProductCard :product="product" @add="cart.addToCart(product)" />
      </v-col>
    </v-row>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useProductsStore } from '@/stores/products'
import { useCartStore } from '@/stores/cart'
import ProductCard from '@/components/ProductCard.vue'

const products = useProductsStore()
const cart = useCartStore()

const categoryItems = computed(() =>
  products.categories.map((cat: string) => ({
    title: cat === 'all' ? 'Toutes' : cat,
    value: cat,
  }))
)

onMounted(() => {
  if (products.products.length === 0) {
    products.fetchProducts()
  }
})
</script>
