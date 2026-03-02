import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { Product, ProductCreate } from '@/types/types'

const mockProducts: Product[] = [
  {
    id: 1,
    name: 'Ordinateur Portable',
    price: 999,
    category: 'Informatique',
    image: 'https://picsum.photos/id/1/200/200',
  },
  {
    id: 2,
    name: 'Souris Gaming',
    price: 49,
    category: 'Accessoires',
    image: 'https://picsum.photos/id/2/200/200',
  },
  {
    id: 3,
    name: 'Clavier Mécanique',
    price: 129,
    category: 'Accessoires',
    image: 'https://picsum.photos/id/3/200/200',
  },
  {
    id: 4,
    name: 'Écran 27 pouces',
    price: 349,
    category: 'Informatique',
    image: 'https://picsum.photos/id/4/200/200',
  },
  {
    id: 5,
    name: 'Casque Audio',
    price: 79,
    category: 'Audio',
    image: 'https://picsum.photos/id/5/200/200',
  },
]

export const useProductsStore = defineStore('products', () => {
  const products = ref<Product[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)
  const selectedCategory = ref('all')

  const categories = computed(() => {
    const cats = new Set(products.value.map((p) => p.category))
    return ['all', ...Array.from(cats)]
  })

  const filteredProducts = computed(() => {
    if (selectedCategory.value === 'all') return products.value
    return products.value.filter((p) => p.category === selectedCategory.value)
  })

  const productById = (id: number) => products.value.find((p) => p.id === id)

  const fetchProducts = async () => {
    loading.value = true
    error.value = null
    try {
      await new Promise((r) => setTimeout(r, 300))
      products.value = [...mockProducts]
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Erreur chargement'
    } finally {
      loading.value = false
    }
  }

  const addProduct = (product: ProductCreate) => {
    const id = products.value.length
      ? Math.max(...products.value.map((p) => p.id)) + 1
      : 1
    products.value.push({ ...product, id })
  }

  const deleteProduct = (id: number) => {
    products.value = products.value.filter((p) => p.id !== id)
  }

  const setSelectedCategory = (category: string) => {
    selectedCategory.value = category
  }

  return {
    products,
    loading,
    error,
    selectedCategory,
    categories,
    filteredProducts,
    productById,
    fetchProducts,
    addProduct,
    deleteProduct,
    setSelectedCategory,
  }
})
