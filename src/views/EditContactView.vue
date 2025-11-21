<template>
  <div class="edit-contact-view">
    <RouterLink to="/" class="back-link">← Back to Contacts</RouterLink>

    <div v-if="contact">
      <h2>Edit Contact</h2>

      <ContactForm
        :contact="contact"
        submit-text="Update Contact"
        @submit="handleSubmit"
        @cancel="handleCancel"
      />
    </div>

    <div v-else class="not-found">
      <p>Contact not found.</p>
      <RouterLink to="/" class="btn btn-primary">Go to Contacts</RouterLink>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import ContactForm from '../components/ContactForm.vue'
import { useLocalStorage } from '../composables/useLocalStorage'

const route = useRoute()
const router = useRouter()

const contacts = useLocalStorage('contacts', [])

const contact = computed(() => {
  const id = parseInt(route.params.id)
  return contacts.value.find(c => c.id === id)
})

const handleSubmit = (formData) => {
  const id = parseInt(route.params.id)
  const index = contacts.value.findIndex(c => c.id === id)
  
  if (index !== -1) {
    contacts.value[index] = {
      id,
      ...formData
    }
    router.push({ name: 'contact-detail', params: { id } })
  }
}

const handleCancel = () => {
  const id = parseInt(route.params.id)
  router.push({ name: 'contact-detail', params: { id } })
}
</script>

<style scoped>
.edit-contact-view {
  max-width: 700px;
}

.edit-contact-view h2 {
  margin-bottom: 30px;
}

.not-found {
  text-align: center;
  padding: 60px 20px;
}

.not-found p {
  font-size: 18px;
  color: #718096;
  margin-bottom: 20px;
}
</style>