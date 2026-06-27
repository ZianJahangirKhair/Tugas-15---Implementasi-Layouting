<template>
  <div class="min-h-screen bg-white">
    <Header />
    <main class="pt-20">
      <slot />
    </main>
  </div>
</template>

<script setup>
import Header from './header.vue'
</script>