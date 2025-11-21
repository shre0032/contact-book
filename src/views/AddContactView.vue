<template>
  <div class="add-contact-view">
    <RouterLink to="/" class="back-link">← Back to Contacts</RouterLink>

    <h2>Add New Contact</h2>

    <ContactForm
      submit-text="Add Contact"
      @submit="handleSubmit"
      @cancel="handleCancel"
    />
  </div>
</template>

<script setup>
import { useRouter, RouterLink } from 'vue-router'
import ContactForm from '../components/ContactForm.vue'
import { useLocalStorage, getNextId } from '../composables/useLocalStorage'

const router = useRouter()
const contacts = useLocalStorage('contacts', [])

const handleSubmit = (formData) => {
  const newContact = {
    id: getNextId(contacts.value),
    ...formData
  }
  
  contacts.value.push(newContact)
  router.push({ name: 'contact-detail', params: { id: newContact.id } })
}

const handleCancel = () => {
  router.push('/')
}
</script>

<style scoped>
.add-contact-view {
  max-width: 700px;
}

.add-contact-view h2 {
  margin-bottom: 30px;
}
</style>