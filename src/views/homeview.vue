<template>
  <Layout>
    <!-- Hero Section -->
    <section class="px-12 py-24 max-w-6xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div class="space-y-8">
          <div class="space-y-2">
            <p class="text-xs uppercase tracking-widest text-gray-400 font-medium">Praktikum 15 — Vue 3</p>
            <h2 class="text-6xl font-black text-black leading-none tracking-tight">
              User<br/>Directory.
            </h2>
          </div>
          <p class="text-gray-400 text-base leading-relaxed max-w-sm">
            Manajemen pengguna modern dengan data real-time dari reqres.in REST API.
          </p>
          <div class="flex items-center gap-4">
            <RouterLink to="/users"
              class="bg-black text-white text-xs font-bold px-8 py-4 rounded-full uppercase tracking-widest hover:bg-gray-800 transition">
              Explore Users
            </RouterLink>
            <RouterLink to="/about"
              class="text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-black transition">
              About
            </RouterLink>
          </div>
        </div>

        <!-- Stats -->
        <div class="grid grid-cols-2 gap-px bg-gray-100 border border-gray-100 rounded-2xl overflow-hidden">
          <div v-for="stat in stats" :key="stat.label" class="bg-white p-8 space-y-2">
            <p class="text-4xl font-black text-black">{{ stat.value }}</p>
            <p class="text-xs uppercase tracking-widest text-gray-400">{{ stat.label }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Divider -->
    <div class="border-t border-gray-100 mx-12"></div>

    <!-- Features -->
    <section class="px-12 py-20 max-w-6xl mx-auto">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
        <div v-for="f in features" :key="f.title" class="space-y-3">
          <p class="text-xs uppercase tracking-widest text-gray-300 font-medium">{{ f.tag }}</p>
          <h3 class="text-lg font-black text-black">{{ f.title }}</h3>
          <p class="text-gray-400 text-sm leading-relaxed">{{ f.desc }}</p>
        </div>
      </div>
    </section>
  </Layout>
</template>

<script setup>
import Layout from '../components/layout.vue'
import { RouterLink } from 'vue-router'

const stats = [
  { value: '12', label: 'Total Users' },
  { value: '2', label: 'Pages' },
  { value: 'REST', label: 'API Type' },
  { value: 'Live', label: 'Data' },
]

const features = [
  { tag: '01', title: 'Vue 3 Composition API', desc: 'Dibangun dengan script setup modern yang efisien dan mudah dipelihara.' },
  { tag: '02', title: 'Real-time Data', desc: 'Data pengguna diambil langsung dari reqres.in API setiap kali halaman dibuka.' },
  { tag: '03', title: 'Responsive Design', desc: 'Tampilan menyesuaikan semua ukuran layar secara sempurna.' },
]
</script>