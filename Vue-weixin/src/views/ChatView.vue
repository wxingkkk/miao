<script setup>
import { useRoute, useRouter } from 'vue-router';
const route = useRoute()
const router = useRouter()
</script>

<template>
  <div>
    <div @click="router.back()" class="bg-sky-500 hover:bg-sky-700">返回</div>
    <div>正在和用户{{ route.params.value }}聊天</div>
  </div>
</template>