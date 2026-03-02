import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { Product, CartItem } from '@/types/types'

const CART_KEY = 'pinia-cart'

function loadCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveCart(items: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(items))
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])

  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const totalPrice = computed(() =>
    items.value.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    )
  )

  const cartEmpty = computed(() => items.value.length === 0)

  const addToCart = (product: Product) => {
    const existing = items.value.find((i) => i.product.id === product.id)
    if (existing) {
      existing.quantity++
    } else {
      items.value.push({ product, quantity: 1 })
    }
    saveCart(items.value)
  }

  const removeFromCart = (productId: number) => {
    items.value = items.value.filter((i) => i.product.id !== productId)
    saveCart(items.value)
  }

  const updateQuantity = (productId: number, quantity: number) => {
    const item = items.value.find((i) => i.product.id === productId)
    if (!item) return
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    item.quantity = quantity
    saveCart(items.value)
  }

  const clearCart = () => {
    items.value = []
    saveCart(items.value)
  }

  const initFromStorage = () => {
    const saved = loadCart()
    if (saved.length) items.value = saved
  }

  return {
    items,
    totalItems,
    totalPrice,
    cartEmpty,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    initFromStorage,
  }
})
