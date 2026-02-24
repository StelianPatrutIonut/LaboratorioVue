import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todo', {
  state: () => ({
 
    tasks: JSON.parse(localStorage.getItem('my-tasks')) || [],
    filter: 'all', 
    searchQuery: '',
    sortBy: 'none' 
  }),
  
  getters: {
    filteredTasks(state) {
      let temp = [...state.tasks];
      
   
      if (state.searchQuery) {
        temp = temp.filter(t => t.text.toLowerCase().includes(state.searchQuery.toLowerCase()));
      }
      
     
      if (state.filter === 'pending') temp = temp.filter(t => !t.completed);
      if (state.filter === 'completed') temp = temp.filter(t => t.completed);
      
      
      if (state.sortBy === 'text') temp.sort((a, b) => a.text.localeCompare(b.text));
      if (state.sortBy === 'status') temp.sort((a, b) => a.completed - b.completed);
      
      return temp;
    }
  },

  actions: {
    saveToLocal() {
      localStorage.setItem('my-tasks', JSON.stringify(this.tasks));
    },
    addTask(text) {
      this.tasks.push({ id: Date.now(), text, completed: false, editing: false });
      this.saveToLocal();
    },
    removeTask(id) {
      this.tasks = this.tasks.filter(t => t.id !== id);
      this.saveToLocal();
    },
    toggleAll(status) {
      this.tasks.forEach(t => t.completed = status);
      this.saveToLocal();
    },
    clearCompleted() {
      this.tasks = this.tasks.filter(t => !t.completed);
      this.saveToLocal();
    }
  }
})