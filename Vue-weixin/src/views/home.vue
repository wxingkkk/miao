<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <footer>
    <div class="flex flex-col bg-gray-500 w-80 h-160">
      <RouterView class="h-full" />
      <nav class="flex flex-row justify-around ">
        <RouterLink to="/">微信</RouterLink>
        <RouterLink to="/lianxiren">联系人</RouterLink>
        <RouterLink to="/faxian">发现</RouterLink>
        <RouterLink to="/wo">我</RouterLink>
      </nav>
    </div>
  </footer>

</template>