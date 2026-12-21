<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'
const todoStore = useTodoStore()
const item = defineModel('item', { required: true })
function removeTodo(id) {
   todoStore.todos = todoStore.todos.filter((item) => item.id !== id)
}
</script>

<template>
  <li :class="{active: !item.completed, completed: item.completed}">
    <input type="checkbox" v-model="item.completed">
    {{ item.title }}
    <button type="button" class="" @click="removeTodo(item.id)">&times;</button>
  </li>
</template>

<style scoped>

</style>
