<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'
const todoStore = useTodoStore()
import TodoItem from './TodoItem.vue'

</script>

<template>
  <div>
    <input type="checkbox" :checked="todoStore.isAllcompleted" @click="todoStore.toggleAll">
    <ol>
      <TodoItem v-for="item in todoStore.todos" :key="item.id" :item="item" />
    </ol>
  </div>
</template>

<style scoped>

</style>
