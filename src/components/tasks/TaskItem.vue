<template>
  <div class="task-item" :class="{ done: task.done }">

    <!-- Modo visualização -->
    <template v-if="!editing">
      <input
        type="checkbox"
        :checked="task.done"
        @change="taskStore.toggleDone(task.id, task.done)"
      />

      <div class="task-content">
        <span class="task-title">{{ task.title }}</span>
        <span v-if="task.description" class="task-description">
          {{ task.description }}
        </span>
      </div>

      <div class="task-actions">
        <button class="btn-edit" @click="editing = true">Editar</button>
        <button class="btn-delete" @click="handleDelete">Excluir</button>
      </div>
    </template>

    <!-- Modo edição inline -->
    <template v-else>
      <TaskForm :task="task" @done="editing = false" />
      <button class="btn-cancel" @click="editing = false">Cancelar</button>
    </template>

  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTaskStore } from '../../stores/tasks'
import TaskForm from './TaskForm.vue'

const props     = defineProps({ task: { type: Object, required: true } })
const taskStore = useTaskStore()
const editing   = ref(false)

async function handleDelete() {
  if (confirm('Tem certeza que deseja excluir esta tarefa?')) {
    await taskStore.deleteTask(props.task.id)
  }
}
</script>

<style scoped>
.task-item {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin-bottom: 0.75rem;
  background: white;
  transition: opacity 0.2s;
}

.task-item.done { opacity: 0.6; }
.task-item.done .task-title { text-decoration: line-through; color: #888; }

input[type="checkbox"] {
  width: 18px;
  height: 18px;
  margin-top: 2px;
  cursor: pointer;
  accent-color: #4f46e5;
}

.task-content { flex: 1; display: flex; flex-direction: column; gap: 0.2rem; }
.task-title { font-weight: 600; color: #1a1a1a; }
.task-description { font-size: 0.85rem; color: #666; }

.task-actions { display: flex; gap: 0.5rem; }

.btn-edit, .btn-delete, .btn-cancel {
  padding: 0.35rem 0.75rem;
  border: none;
  border-radius: 6px;
  font-size: 0.8rem;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s;
}

.btn-edit   { background: #e0e7ff; color: #4f46e5; }
.btn-delete { background: #fee2e2; color: #dc2626; }
.btn-cancel { background: #f3f4f6; color: #555; }

.btn-edit:hover   { background: #c7d2fe; }
.btn-delete:hover { background: #fecaca; }
.btn-cancel:hover { background: #e5e7eb; }
</style>