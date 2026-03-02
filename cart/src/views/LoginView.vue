<template>
  <v-row justify="center">
    <v-col cols="12" sm="8" md="6" lg="4">
      <v-card variant="outlined" class="card-glass">
        <v-card-title class="text-h5 pa-4">Connexion</v-card-title>
        <v-card-text>
          <v-form @submit.prevent="submit">
            <v-alert v-if="error" type="error" variant="tonal" class="mb-4" closable>
              {{ error }}
            </v-alert>
            <v-text-field
              v-model="email"
              label="Email"
              type="email"
              variant="outlined"
              density="comfortable"
              placeholder="admin@shop.com"
              :disabled="loading"
              class="mb-2"
            />
            <v-text-field
              v-model="password"
              label="Mot de passe"
              type="password"
              variant="outlined"
              density="comfortable"
              placeholder="••••••••"
              :disabled="loading"
              class="mb-4"
            />
            <v-btn
              type="submit"
              block
              size="large"
              class="card-glass-btn"
              :loading="loading"
              :disabled="loading"
            >
              Se connecter
            </v-btn>
          </v-form>
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const router = useRouter()
const auth = useAuthStore()

const email = ref('')
const password = ref('')
const error = ref('')
const loading = ref(false)

async function submit() {
  error.value = ''
  loading.value = true
  const result = await auth.login(email.value, password.value)
  loading.value = false
  if (result.success) {
    router.push('/')
  } else {
    error.value = result.error ?? 'Erreur de connexion'
  }
}
</script>
