import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '../services/api'

export const useTaskStore = defineStore('tasks', () => {
  // Estado
  const tasks   = ref([])
  const loading = ref(false)
  const error   = ref(null)

  // Busca todas as tarefas do usuário
  async function fetchTasks() {
    loading.value = true
    try {
      const response = await api.get('/tasks')
      tasks.value = response.data
    } catch (err) {
      error.value = 'Erro ao carregar tarefas.'
    } finally {
      loading.value = false
    }
  }

  // Cria uma nova tarefa
  async function createTask(title, description) {
    const response = await api.post('/tasks', { title, description })
    tasks.value.unshift(response.data) // adiciona no topo da lista
  }

  // Atualiza título ou descrição
  async function updateTask(id, data) {
    const response = await api.patch(`/tasks/${id}`, data)
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) tasks.value[index] = response.data
  }

  // Alterna entre concluída e pendente
  async function toggleDone(id, currentDone) {
    await updateTask(id, { done: !currentDone })
  }

  // Deleta uma tarefa
  async function deleteTask(id) {
    await api.delete(`/tasks/${id}`)
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  return { tasks, loading, error, fetchTasks, createTask, updateTask, toggleDone, deleteTask }
})