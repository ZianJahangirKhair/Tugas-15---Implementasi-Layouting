<template>
  <Layout>
    <section class="px-12 py-16 max-w-6xl mx-auto">

      <!-- Header -->
      <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div class="space-y-1">
          <p class="text-xs uppercase tracking-widest text-gray-400 font-medium">reqres.in API</p>
          <h2 class="text-4xl font-black text-black">Users</h2>
        </div>
        <div class="flex items-center gap-3">
          <input v-model="search" type="text" placeholder="Cari nama..."
            class="border-b border-gray-200 text-sm px-0 py-2 focus:outline-none focus:border-black transition placeholder-gray-300 bg-transparent w-48" />
          <div class="flex gap-1">
            <button @click="changePage(1)"
              :class="page === 1 ? 'bg-black text-white' : 'text-gray-400 hover:text-black'"
              class="px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition border border-transparent"
              :style="page !== 1 ? 'border-color: #e5e7eb' : ''">
              01
            </button>
            <button @click="changePage(2)"
              :class="page === 2 ? 'bg-black text-white' : 'text-gray-400 hover:text-black'"
              class="px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition border border-transparent"
              :style="page !== 2 ? 'border-color: #e5e7eb' : ''">
              02
            </button>
          </div>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="grid grid-cols-2 md:grid-cols-3 gap-px bg-gray-100">
        <div v-for="n in 6" :key="n" class="bg-white p-8 animate-pulse space-y-3">
          <div class="w-16 h-16 bg-gray-100 rounded-full"></div>
          <div class="h-3 bg-gray-100 rounded w-2/3"></div>
          <div class="h-2 bg-gray-100 rounded w-1/2"></div>
        </div>
      </div>

      <!-- Grid -->
      <div v-else class="grid grid-cols-2 md:grid-cols-3 gap-px bg-gray-100 border border-gray-100">
        <div v-for="user in filteredUsers" :key="user.id"
          @click="selectUser(user)"
          class="bg-white p-8 hover:bg-gray-50 transition-all duration-200 cursor-pointer group">
          <img :src="user.avatar" :alt="user.first_name"
            class="w-14 h-14 rounded-full mb-5 grayscale group-hover:grayscale-0 transition duration-500" />
          <h3 class="font-black text-black text-sm">{{ user.first_name }} {{ user.last_name }}</h3>
          <p class="text-gray-400 text-xs mt-1">{{ user.email }}</p>
          <p class="text-gray-200 text-xs mt-3 uppercase tracking-widest font-medium group-hover:text-black transition">#{{ String(user.id).padStart(2, '0') }}</p>
        </div>
      </div>

      <!-- Kosong -->
      <div v-if="!loading && filteredUsers.length === 0" class="text-center text-gray-300 py-24 text-sm uppercase tracking-widest">
        Tidak ada hasil.
      </div>

    </section>

    <!-- Modal -->
    <Transition name="fade">
      <div v-if="selectedUser" class="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4" @click.self="selectedUser = null">
        <div class="bg-white rounded-none w-full max-w-sm shadow-2xl p-10 space-y-6">
          <div class="flex items-center gap-5">
            <img :src="selectedUser.avatar" class="w-16 h-16 rounded-full" />
            <div>
              <h3 class="text-lg font-black text-black">{{ selectedUser.first_name }} {{ selectedUser.last_name }}</h3>
              <p class="text-gray-400 text-xs mt-0.5">{{ selectedUser.email }}</p>
            </div>
          </div>
          <div class="border-t border-gray-100 pt-6 space-y-3">
            <div class="flex justify-between text-sm">
              <span class="text-gray-400 text-xs uppercase tracking-widest">User ID</span>
              <span class="font-black text-black">#{{ String(selectedUser.id).padStart(2, '0') }}</span>
            </div>
            <div class="flex justify-between text-sm">
              <span class="text-gray-400 text-xs uppercase tracking-widest">Status</span>
              <span class="text-xs font-bold text-emerald-500 uppercase tracking-widest">Active</span>
            </div>
          </div>
          <button @click="selectedUser = null"
            class="w-full bg-black text-white font-bold py-3 text-xs uppercase tracking-widest hover:bg-gray-800 transition">
            Tutup
          </button>
        </div>
      </div>
    </Transition>
  </Layout>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import Layout from '../components/layout.vue'

const users = ref([])
const loading = ref(true)
const selectedUser = ref(null)
const search = ref('')
const page = ref(1)

async function fetchUsers() {
  loading.value = true
  const res = await fetch(`https://reqres.in/api/users?page=${page.value}`, {
    headers: { 'x-api-key': 'free_user_3F7dGATLn3fzI05Et5E4VAgMF2x' }
  })
  const data = await res.json()
  users.value = data.data
  loading.value = false
}

const filteredUsers = computed(() => {
  if (!search.value) return users.value
  return users.value.filter(u =>
    `${u.first_name} ${u.last_name}`.toLowerCase().includes(search.value.toLowerCase())
  )
})

function changePage(p) {
  page.value = p
  fetchUsers()
}

function selectUser(user) {
  selectedUser.value = user
}

onMounted(() => fetchUsers())
</script>

<style scoped>
.fade-enter-active, .fade-leave-active { transition: opacity 0.2s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }
</style>