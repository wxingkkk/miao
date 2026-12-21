<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'
const todoStore = useTodoStore()
</script>

<template>
  <div>
    <span>{{ todoStore.leftCount }} item{{ todoStore.leftCount === 1 ? '' : 's' }} left</span>
    <div>
      <label for=""><input type="radio" v-model="todoStore.visible" value="all">All</label>
      <label for=""><input type="radio" v-model="todoStore.visible" value="active">Active</label>
      <label for=""><input type="radio" v-model="todoStore.visible" value="completed">Completed</label>
    </div>
    <button @click="todoStore.clear" v-if="todoStore.todos.length > todoStore.leftCount ? true : false">Clear completed</button>
  </div>
</template>

<style scoped>

</style>
