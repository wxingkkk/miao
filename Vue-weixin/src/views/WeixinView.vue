<script setup>
import weixin from '../components/weixin.vue'
import { useRoute, useRouter } from 'vue-router';
const route = useRoute()
const router = useRouter()
</script>

<template>
  <div class="overflow-auto">
    <weixin />
    <RouterLink v-for="value in 20" :to="'/chat/' + value" :key="value" class="flex flex-row items-center gap-2">
      <img src="" alt="" class="w-8 h-8"/>
      <div class="">
        <span>username {{ value }}</span>
        <p>message</p>
      </div>
    </RouterLink>
  </div>
</template>
