<template>
  <nav class="d-flex align-center flex-wrap ga-2">
    <v-btn to="/" variant="text" color="white">Produits</v-btn>
    <v-btn to="/cart" variant="text" color="white">
      Panier
      <v-badge
        v-if="cart.totalItems > 0"
        :content="cart.totalItems"
        color="error"
        inline
        class="ml-1"
      />
    </v-btn>
    <v-btn v-if="auth.isAdmin" to="/admin" variant="text" color="white">
      Admin
    </v-btn>
    <template v-if="auth.isAuthenticated">
      <v-chip size="small" variant="tonal" color="white" class="mr-1">
        {{ auth.userName }}
      </v-chip>
      <v-btn variant="text" color="white" @click="logout">Déconnexion</v-btn>
    </template>
    <v-btn v-else to="/login" variant="outlined" color="white">
      Connexion
    </v-btn>
  </nav>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'

const auth = useAuthStore()
const cart = useCartStore()

function logout() {
  auth.logout()
}
</script>
