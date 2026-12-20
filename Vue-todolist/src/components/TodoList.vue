<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'
const todoStore = useTodoStore()
import TodoItem from './TodoItem.vue'
</script>

<template>
  <div>
    <input type="checkbox">
    <ul>
      <li class="">
        <TodoItem />
      </li>
    </ul>
  </div>
</template>

<style scoped>

</style>
