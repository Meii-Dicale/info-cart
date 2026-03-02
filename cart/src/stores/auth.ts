import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import type { User, RegisterUserData, LoginResult } from '@/types/types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)
  const isAuthenticated = ref(false)

  const isAdmin = computed(() => user.value?.role === 'admin')
  const userName = computed(() => user.value?.name ?? 'Invité')

  const login = async (email: string, password: string): Promise<LoginResult> => {
    if (email === 'admin@shop.com' && password === 'admin') {
      user.value = {
        id: 1,
        name: 'Admin',
        email: 'admin@shop.com',
        role: 'admin',
      }
      token.value = 'fake-token-admin'
      isAuthenticated.value = true
      localStorage.setItem('token', token.value)
      return { success: true }
    }
    if (email === 'user@shop.com' && password === 'user') {
      user.value = {
        id: 2,
        name: 'Utilisateur',
        email: 'user@shop.com',
        role: 'user',
      }
      token.value = 'fake-token-user'
      isAuthenticated.value = true
      localStorage.setItem('token', token.value)
      return { success: true }
    }
    return { success: false, error: 'Identifiants incorrects' }
  }

  const logout = () => {
    user.value = null
    token.value = null
    isAuthenticated.value = false
    localStorage.removeItem('token')
  }

  const register = (userData: RegisterUserData) => {
    user.value = {
      id: Date.now(),
      name: userData.name,
      email: userData.email,
      role: 'user',
    }
    token.value = 'fake-token-' + Date.now()
    isAuthenticated.value = true
    localStorage.setItem('token', token.value)
    return { success: true }
  }

  const initFromStorage = () => {
    const storedToken = localStorage.getItem('token')
    if (storedToken?.startsWith('fake-token-admin')) {
      user.value = {
        id: 1,
        name: 'Admin',
        email: 'admin@shop.com',
        role: 'admin',
      }
      token.value = storedToken
      isAuthenticated.value = true
    } else if (storedToken?.startsWith('fake-token-user')) {
      user.value = {
        id: 2,
        name: 'Utilisateur',
        email: 'user@shop.com',
        role: 'user',
      }
      token.value = storedToken
      isAuthenticated.value = true
    }
  }

  return {
    user,
    token,
    isAuthenticated,
    isAdmin,
    userName,
    login,
    logout,
    register,
    initFromStorage,
  }
})
