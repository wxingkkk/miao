<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'
const todoStore = useTodoStore()
const newTodo = ref('')
function add() {
  if (newTodo.value === '') {
    return
  }
  todoStore.addtodo(newTodo.value.trim())
  newTodo.value = ""
  console.log(todoStore.todos)
}
</script>

<template>
  <div>
    <input type="text" placeholder="What needds to be done?" v-model="newTodo" @keyup.enter="add">
  </div>
</template>

<style scoped>

</style>