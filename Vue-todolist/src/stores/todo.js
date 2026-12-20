import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useTodoStore = defineStore('todos', () => {
  const todos = ref([])
  function addtodo(title) {
    todos.value.push({
      id: Date.now(),
      title,
      completed: false,
    })
  }
  return { todos, addtodo, }
})