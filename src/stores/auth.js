import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '../services/api'
import router from '../router'

export const useAuthStore = defineStore('auth', () => {
  // Estado
  const user  = ref(localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null)
  const token = ref(localStorage.getItem('token') || null)

  // Computed: retorna true se o usuário está autenticado
  const isAuthenticated = computed(() => !!token.value)

  // Ações
  async function register(name, email, password, passwordConfirmation) {
    const response = await api.post('/register', {
      name,
      email,
      password,
      password_confirmation: passwordConfirmation,
    })

    setAuth(response.data)
    router.push('/dashboard')
  }

  async function login(email, password) {
    const response = await api.post('/login', { email, password })

    setAuth(response.data)
    router.push('/dashboard')
  }

  async function logout() {
    await api.post('/logout')

    clearAuth()
    router.push('/login')
  }

  // Salva token e usuário
  function setAuth(data) {
    token.value = data.token
    user.value  = data.user
    localStorage.setItem('token', data.token)
    localStorage.setItem('user', JSON.stringify(data.user))
  }

  // Limpa token e usuário
  function clearAuth() {
    token.value = null
    user.value  = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  return { user, token, isAuthenticated, register, login, logout }
})