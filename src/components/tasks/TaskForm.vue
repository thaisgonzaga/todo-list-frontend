<template>
  <form class="task-form" @submit.prevent="handleSubmit">
    <div class="form-row">

      <div class="form-group">
        <input
          v-model="title"
          type="text"
          placeholder="Título da tarefa (obrigatório)"
          required
        />
      </div>

      <div class="form-group">
        <input
          v-model="description"
          type="text"
          placeholder="Descrição (opcional)"
        />
      </div>

      <button type="submit" :disabled="loading">
        {{ loading ? 'Salvando...' : isEditing ? 'Salvar' : 'Adicionar' }}
      </button>

    </div>
    <p v-if="error" class="error">{{ error }}</p>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'
import { useTaskStore } from '../../stores/tasks'

// Props: se receber uma task, está em modo edição
const props = defineProps({
  task: { type: Object, default: null }
})

const emit = defineEmits(['done'])

const taskStore  = useTaskStore()
const title      = ref(props.task?.title || '')
const description = ref(props.task?.description || '')
const loading    = ref(false)
const error      = ref(null)
const isEditing  = ref(!!props.task)

// Se a prop task mudar, atualiza os campos
watch(() => props.task, (newTask) => {
  title.value       = newTask?.title || ''
  description.value = newTask?.description || ''
  isEditing.value   = !!newTask
})

async function handleSubmit() {
  loading.value = true
  error.value   = null

  try {
    if (isEditing.value) {
      await taskStore.updateTask(props.task.id, {
        title: title.value,
        description: description.value,
      })
    } else {
      await taskStore.createTask(title.value, description.value)
      title.value       = '' // limpa o formulário após criar
      description.value = ''
    }
    emit('done') // avisa o pai que terminou
  } catch (err) {
    error.value = 'Erro ao salvar tarefa. Tente novamente.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.task-form { margin-bottom: 1.5rem; }

.form-row {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex-wrap: wrap;
}

.form-group { flex: 1; min-width: 180px; }

input {
  width: 100%;
  padding: 0.6rem 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 0.95rem;
  box-sizing: border-box;
  transition: border-color 0.2s;
}

input:focus { outline: none; border-color: #4f46e5; }

button {
  padding: 0.6rem 1.25rem;
  background-color: #4f46e5;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
  transition: background-color 0.2s;
}

button:hover:not(:disabled) { background-color: #4338ca; }
button:disabled { opacity: 0.6; cursor: not-allowed; }
.error { color: #dc2626; font-size: 0.85rem; margin-top: 0.5rem; }
</style>