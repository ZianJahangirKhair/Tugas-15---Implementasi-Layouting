import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/homeview.vue'
import Users from '../views/userview.vue'
import About from '../views/abouview.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/users', component: Users },
  { path: '/about', component: About },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})