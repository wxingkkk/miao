<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'
const todoStore = useTodoStore()
import TodoItem from './TodoItem.vue'

</script>

<template>
  <div>
    <input type="checkbox" :checked="todoStore.isAllcompleted" @click="todoStore.toggleAll">
    <ol :class="todoStore.visible">
      <TodoItem v-for="item in todoStore.todos" :key="item.id" :item="item" />
    </ol>
  </div>
</template>

<style scoped>
.active .completed {
  display: none;
}

.completed .active {
  display: none;
}
</style>
