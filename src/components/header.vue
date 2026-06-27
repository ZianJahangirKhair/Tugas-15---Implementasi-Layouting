<template>
  <header class="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-12 py-4 flex items-center justify-between">
    <div class="flex items-center gap-8">
      <h1 class="text-sm font-black tracking-widest uppercase text-black">UserHub</h1>
      <nav class="hidden md:flex items-center gap-6">
        <RouterLink to="/"
          class="text-xs uppercase tracking-widest text-gray-400 hover:text-black transition font-medium"
          active-class="text-black">
          Home
        </RouterLink>
        <RouterLink to="/users"
          class="text-xs uppercase tracking-widest text-gray-400 hover:text-black transition font-medium"
          active-class="text-black">
          Users
        </RouterLink>
        <RouterLink to="/about"
          class="text-xs uppercase tracking-widest text-gray-400 hover:text-black transition font-medium"
          active-class="text-black">
          About
        </RouterLink>
      </nav>
    </div>
    <div class="flex items-center gap-2">
      <span class="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse"></span>
      <span class="text-xs text-gray-400 tracking-widest uppercase font-medium">Live API</span>
    </div>
  </header>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>