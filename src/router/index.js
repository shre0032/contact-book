import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ContactDetailView from '../views/ContactDetailView.vue'
import AddContactView from '../views/AddContactView.vue'
import EditContactView from '../views/EditContactView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/contact/:id',
    name: 'contact-detail',
    component: ContactDetailView
  },
  {
    path: '/add',
    name: 'add-contact',
    component: AddContactView
  },
  {
    path: '/edit/:id',
    name: 'edit-contact',
    component: EditContactView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router