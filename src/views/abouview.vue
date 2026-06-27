<template>
  <Layout>
    <section class="px-12 py-16 max-w-6xl mx-auto">

      <!-- Hero -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-start mb-20">
        <div class="space-y-6">
          <div class="space-y-2">
            <p class="text-xs uppercase tracking-widest text-gray-400 font-medium">Tentang</p>
            <h2 class="text-5xl font-black text-black leading-none">Zian<br/>Jahangir<br/>Khair.</h2>
          </div>
          <p class="text-gray-400 text-sm leading-relaxed max-w-xs">
            Mahasiswa yang sedang mempelajari pengembangan web modern menggunakan Vue 3, Tailwind CSS, dan REST API.
          </p>
        </div>
        <div class="space-y-2 pt-2">
          <p class="text-xs uppercase tracking-widest text-gray-300 font-medium mb-6">Tech Stack</p>
          <div v-for="tech in techStack" :key="tech.name" class="flex items-center gap-6 py-4 border-b border-gray-50 group">
            <span class="text-xs font-black text-black w-28 uppercase tracking-wider">{{ tech.name }}</span>
            <div class="flex-1 bg-gray-100 rounded-full h-px relative overflow-visible">
              <div class="bg-black h-px rounded-full transition-all duration-1000" :style="`width: ${tech.level}%`"></div>
            </div>
            <span class="text-xs text-gray-300 group-hover:text-black transition">{{ tech.level }}%</span>
          </div>
        </div>
      </div>

      <div class="border-t border-gray-100 mb-16"></div>

      <!-- Fitur -->
      <div class="space-y-6">
        <p class="text-xs uppercase tracking-widest text-gray-400 font-medium">Fitur Aplikasi</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-100 border border-gray-100">
          <div v-for="(item, i) in features" :key="item"
            class="bg-white px-6 py-5 hover:bg-gray-50 transition text-sm text-gray-600 flex items-center justify-between group">
            <span>{{ item }}</span>
            <span class="text-xs text-gray-200 group-hover:text-black transition font-black">{{ String(i+1).padStart(2,'0') }}</span>
          </div>
        </div>
      </div>

    </section>
  </Layout>
</template>

<script setup>
import Layout from '../components/layout.vue'

const techStack = [
  { name: 'Vue 3', level: 90 },
  { name: 'Tailwind CSS', level: 85 },
  { name: 'Vue Router', level: 80 },
  { name: 'REST API', level: 85 },
]

const features = [
  'Fetch data dari reqres.in API',
  'Pagination antar halaman',
  'Loading skeleton animation',
  'Modal detail user',
  'Search & filter realtime',
  'Responsive layout',
]
</script>