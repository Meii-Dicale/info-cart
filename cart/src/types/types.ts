// ============ Auth ============

export type UserRole = 'admin' | 'user'

export interface User {
  id: number
  name: string
  email: string
  role: UserRole
}

export interface RegisterUserData {
  name: string
  email: string
  password: string
}

export interface LoginResult {
  success: boolean
  error?: string
}

// ============ Products ============

export interface Product {
  id: number
  name: string
  price: number
  category: string
  image: string
}

/** Produit sans id (pour création) */
export type ProductCreate = Omit<Product, 'id'>

// ============ Cart ============

export interface CartItem {
  product: Product
  quantity: number
}
