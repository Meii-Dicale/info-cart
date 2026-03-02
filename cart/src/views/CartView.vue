<template>
  <div>
    <h1 class="text-h4 mb-4">Panier</h1>

    <v-alert v-if="cart.cartEmpty" type="info" variant="tonal" class="card-glass">
      Votre panier est vide.
    </v-alert>

    <template v-else>
      <v-row>
        <v-col cols="12">
          <div class="d-flex flex-column ga-3 mb-4">
            <CartItem
              v-for="item in cart.items"
              :key="item.product.id"
              :item="item"
              @update-quantity="(qty) => cart.updateQuantity(item.product.id, qty)"
              @remove="cart.removeFromCart(item.product.id)"
            />
          </div>
        </v-col>
      </v-row>

      <v-card variant="outlined" class="card-glass pa-4">
        <v-card-text>
          <p class="text-h6 mb-3">
            Total : <strong>{{ cart.totalPrice }} €</strong>
          </p>
          <div class="d-flex flex-wrap ga-2">
            <v-btn variant="outlined" class="text-white" @click="cart.clearCart()">
              Vider le panier
            </v-btn>
            <v-btn
              v-if="auth.isAuthenticated"
              class="card-glass-btn"
              @click="order"
            >
              Commander
            </v-btn>
            <v-btn v-else to="/login" class="card-glass-btn">
              Se connecter pour commander
            </v-btn>
          </div>
        </v-card-text>
      </v-card>
    </template>
  </div>
</template>

<script setup lang="ts">
import { useAuthStore } from '@/stores/auth'
import { useCartStore } from '@/stores/cart'
import CartItem from '@/components/CartItem.vue'

const auth = useAuthStore()
const cart = useCartStore()

function order() {
  alert('Commande passée ! (simulation)')
  cart.clearCart()
}
</script>
