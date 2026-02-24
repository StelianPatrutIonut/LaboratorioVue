<script setup>
import { ref, watch } from 'vue';
import { useTodoStore } from './stores/todoStore';

const todoStore = useTodoStore();
const newTask = ref('');

const addNewTask = () => {
  if (newTask.value.trim()) {
    todoStore.addTask(newTask.value);
    newTask.value = '';
  }
};

// Guardar cambios al editar
const finishEdit = (task) => {
  task.editing = false;
  todoStore.saveToLocal();
};
</script>

<template>
  <div class="todo-app">
    <h1> ToDo</h1>

    <div class="controls">
      <input v-model="todoStore.searchQuery" type="search" placeholder=" Buscar tarea..." class="search-input" />
      
      <div class="filter-bar">
        <button @click="todoStore.filter = 'all'" :class="{active: todoStore.filter === 'all'}">Todas</button>
        <button @click="todoStore.filter = 'pending'" :class="{active: todoStore.filter === 'pending'}">Pendientes</button>
        <button @click="todoStore.filter = 'completed'" :class="{active: todoStore.filter === 'completed'}">Hechas</button>
      </div>
    </div>

    <form @submit.prevent="addNewTask" class="input-group">
      <input v-model="newTask" type="text" placeholder="¿Qué hay que hacer?" aria-label="Nueva tarea" />
      <button type="submit" aria-label="Añadir tarea">Añadir Tarea</button>
    </form>

    <ul class="task-list">
      <li v-for="task in todoStore.filteredTasks" :key="task.id" :class="{ completed: task.completed }">
        <div class="task-content">
          <input type="checkbox" v-model="task.completed" @change="todoStore.saveToLocal()" />
          
          <input v-if="task.editing" 
                 v-model="task.text" 
                 @blur="finishEdit(task)" 
                 @keyup.enter="finishEdit(task)"
                 v-focus
                 class="edit-input" />
          
          <span v-else @dblclick="task.editing = true" title="Doble clic para editar">
            {{ task.text }}
          </span>
        </div>
        <button @click="todoStore.removeTask(task.id)" class="remove-btn" aria-label="Eliminar">🗑️</button>
      </li>
    </ul>

    <div class="footer-actions">
      <button @click="todoStore.toggleAll(true)"> Todas listas</button>
      <button @click="todoStore.toggleAll(false)"> Reiniciar</button>
      <button @click="todoStore.clearCompleted()" class="danger"> Borrar hechas</button>
    </div>
  </div>
</template>

<style>
:root {
  --primary: #646cff;
  --danger: #ff4d4d;
  --bg: #f9f9f9;
}

.todo-app {
  max-width: 500px;
  margin: 2rem auto;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.1);
}

/* Responsive */
@media (max-width: 600px) {
  .todo-app { margin: 1rem; padding: 1rem; }
  .filter-bar { flex-wrap: wrap; }
}

.input-group, .controls { display: flex; gap: 10px; margin-bottom: 1rem; }
input { padding: 12px; border: 1px solid #ddd; border-radius: 8px; flex: 1; }

.filter-bar button {
  background: #eee; border: none; padding: 5px 10px; border-radius: 5px; cursor: pointer;
}
.filter-bar button.active { background: var(--primary); color: white; }

.task-list { list-style: none; padding: 0; }
.task-list li {
  display: flex; justify-content: space-between; align-items: center;
  padding: 12px; border-bottom: 1px solid #eee; transition: 0.3s;
}

.completed span { text-decoration: line-through; opacity: 0.6; }

.footer-actions { 
  margin-top: 2rem; display: grid; grid-template-columns: 1fr 1fr; gap: 10px;
}
.danger { grid-column: span 2; background: #fff1f1; color: var(--danger); border: 1px solid var(--danger); }
</style>