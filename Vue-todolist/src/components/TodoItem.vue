<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todo'
const todoStore = useTodoStore()
</script>

<template>
  <div>
    <ul>
      <input type="checkbox">
      {{  }}
      <button type="button" class="">删除</button>
    </ul>
  </div>
</template>

<style scoped>

</style>
