<template>
  <div>
    <h1 class="text-h4 mb-4">Administration</h1>

    <v-card variant="outlined" class="card-glass mb-6">
      <v-card-title class="text-h6">Ajouter un produit</v-card-title>
      <v-card-text>
        <v-form @submit.prevent="addProduct">
          <v-row>
            <v-col cols="12" sm="6" md="3">
              <v-text-field
                v-model="form.name"
                label="Nom"
                variant="outlined"
                density="compact"
                hide-details
                required
              />
            </v-col>
            <v-col cols="12" sm="6" md="2">
              <v-text-field
                v-model.number="form.price"
                label="Prix (€)"
                type="number"
                step="0.01"
                variant="outlined"
                density="compact"
                hide-details
                required
              />
            </v-col>
            <v-col cols="12" sm="6" md="2">
              <v-text-field
                v-model="form.category"
                label="Catégorie"
                variant="outlined"
                density="compact"
                hide-details
                required
              />
            </v-col>
            <v-col cols="12" sm="6" md="3">
              <v-text-field
                v-model="form.image"
                label="Image (URL)"
                type="url"
                variant="outlined"
                density="compact"
                hide-details
              />
            </v-col>
            <v-col cols="12" md="2" class="d-flex align-center">
              <v-btn type="submit" class="card-glass-btn" block>Ajouter</v-btn>
            </v-col>
          </v-row>
        </v-form>
      </v-card-text>
    </v-card>

    <v-card variant="outlined" class="card-glass">
      <v-card-title class="text-h6">Liste des produits</v-card-title>
      <v-list>
        <v-list-item
          v-for="product in products.products"
          :key="product.id"
          class="py-2"
        >
          <template #prepend>
            <v-avatar size="48" rounded>
              <v-img :src="product.image" :alt="product.name" cover />
            </v-avatar>
          </template>
          <v-list-item-title>{{ product.name }}</v-list-item-title>
          <v-list-item-subtitle>
            {{ product.price }} € – {{ product.category }}
          </v-list-item-subtitle>
          <template #append>
            <v-btn
              variant="text"
              color="error"
              size="small"
              @click="products.deleteProduct(product.id)"
            >
              <v-icon>mdi-delete-outline</v-icon>
              Supprimer
            </v-btn>
          </template>
        </v-list-item>
      </v-list>
    </v-card>
  </div>
</template>

<script setup lang="ts">
import { reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useProductsStore } from '@/stores/products'

const router = useRouter()
const auth = useAuthStore()
const products = useProductsStore()

if (!auth.isAdmin) {
  router.replace('/')
}

const form = reactive({
  name: '',
  price: 0,
  category: '',
  image: 'https://picsum.photos/id/9/200/200',
})

onMounted(() => {
  if (products.products.length === 0) {
    products.fetchProducts()
  }
})

function addProduct() {
  products.addProduct({
    name: form.name,
    price: form.price,
    category: form.category,
    image: form.image || 'https://picsum.photos/id/9/200/200',
  })
  form.name = ''
  form.price = 0
  form.category = ''
  form.image = 'https://picsum.photos/id/9/200/200'
}
</script>
<style scoped>
.card-glass {
  background: rgba(255, 255, 255, 0.12) !important;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2) !important;
}
</style>