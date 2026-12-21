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
  const isAllcompleted = computed(
    () => todos.value.length > 0 && todos.value.every((item) => item.completed === true)
  )
  function toggleAll() {
    console.log(todos.value)
    const nextvalue = !isAllcompleted.value
    todos.value.forEach((item) => item.completed = nextvalue)
    console.log(todos.value)
  }
  const leftCount = computed(
    () => todos.value.filter((item) => item.completed === false).length
  )
  function clear() {
    todos.value = todos.value.filter((item) => item.completed === false)
  }
  const visible = ref('all')
  return {
    todos,
    addtodo,
    isAllcompleted,
    toggleAll,
    leftCount,
    clear,
    visible,
  }
})