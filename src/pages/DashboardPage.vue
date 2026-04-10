<template>
  <div class="dashboard">

    <!-- Header -->
    <header class="header">
      <div class="header-content">
        <h1>Minhas Tarefas</h1>
        <div class="header-right">
          <span class="user-name">Olá, {{ authStore.user?.name }}</span>
          <button class="btn-logout" @click="authStore.logout()">Sair</button>
        </div>
      </div>
    </header>

    <!-- Conteúdo -->
    <main class="main">

      <!-- Formulário de nova tarefa -->
      <section class="card">
        <h2>Nova tarefa</h2>
        <TaskForm />
      </section>

      <!-- Lista de tarefas -->
      <section class="card">
        <div class="list-header">
          <h2>Lista de tarefas</h2>
          <div class="stats">
            <span>{{ pendingCount }} pendente(s)</span>
            <span>{{ doneCount }} concluída(s)</span>
          </div>
        </div>

        <!-- Filtros -->
        <div class="filters">
          <button
            v-for="f in filters"
            :key="f.value"
            :class="['filter-btn', { active: activeFilter === f.value }]"
            @click="activeFilter = f.value"
          >
            {{ f.label }}
          </button>
        </div>

        <!-- Estado de carregamento -->
        <p v-if="taskStore.loading" class="state-msg">Carregando tarefas...</p>
        <p v-else-if="taskStore.error" class="state-msg error">{{ taskStore.error }}</p>

        <!-- Tarefas filtradas -->
        <template v-else>
          <TaskItem
            v-for="task in filteredTasks"
            :key="task.id"
            :task="task"
          />
          <p v-if="filteredTasks.length === 0" class="state-msg">
            Nenhuma tarefa encontrada.
          </p>
        </template>

      </section>
    </main>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useTaskStore } from '../stores/tasks'
import TaskForm from '../components/tasks/TaskForm.vue'
import TaskItem from '../components/tasks/TaskItem.vue'

const authStore = useAuthStore()
const taskStore = useTaskStore()

const activeFilter = ref('all')

const filters = [
  { label: 'Todas',     value: 'all'     },
  { label: 'Pendentes', value: 'pending' },
  { label: 'Concluídas', value: 'done'  },
]

const filteredTasks = computed(() => {
  if (activeFilter.value === 'pending') return taskStore.tasks.filter(t => !t.done)
  if (activeFilter.value === 'done')    return taskStore.tasks.filter(t => t.done)
  return taskStore.tasks
})

const pendingCount = computed(() => taskStore.tasks.filter(t => !t.done).length)
const doneCount    = computed(() => taskStore.tasks.filter(t => t.done).length)

// Carrega as tarefas quando o componente é montado
onMounted(() => taskStore.fetchTasks())
</script>

<style scoped>
.dashboard { min-height: 100vh; background: #f5f5f5; }

.header {
  background: white;
  border-bottom: 1px solid #e5e7eb;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 10;
}

.header-content {
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-content h1 { font-size: 1.25rem; color: #1a1a1a; margin: 0; }

.header-right { display: flex; align-items: center; gap: 1rem; }
.user-name { font-size: 0.9rem; color: #555; }

.btn-logout {
  padding: 0.4rem 1rem;
  background: #fee2e2;
  color: #dc2626;
  border: none;
  border-radius: 6px;
  font-size: 0.85rem;
  font-weight: 600;
  cursor: pointer;
}

.btn-logout:hover { background: #fecaca; }

.main { max-width: 720px; margin: 2rem auto; padding: 0 1rem; }

.card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 1px 4px rgba(0,0,0,0.07);
  margin-bottom: 1.5rem;
}

.card h2 { font-size: 1rem; color: #1a1a1a; margin: 0 0 1rem; }

.list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.list-header h2 { margin: 0; }

.stats { display: flex; gap: 1rem; font-size: 0.8rem; color: #666; }

.filters { display: flex; gap: 0.5rem; margin-bottom: 1rem; }

.filter-btn {
  padding: 0.35rem 0.85rem;
  border: 1px solid #ddd;
  border-radius: 20px;
  background: white;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s;
}

.filter-btn.active {
  background: #4f46e5;
  color: white;
  border-color: #4f46e5;
}

.state-msg { text-align: center; color: #888; padding: 1.5rem 0; font-size: 0.9rem; }
.state-msg.error { color: #dc2626; }
</style>