<template>
  <div class="contact-detail-view">
    <RouterLink to="/" class="back-link">← Back to Contacts</RouterLink>

    <div v-if="contact" class="contact-detail">
      <div class="contact-header">
        <div class="contact-avatar-large">
          {{ getInitials(contact.firstName, contact.lastName) }}
        </div>
        <div class="contact-title">
          <h2>{{ contact.firstName }} {{ contact.lastName }}</h2>
        </div>
      </div>

      <div class="contact-info-section">
        <div class="info-item">
          <span class="info-label">Email</span>
          <span class="info-value">{{ contact.email }}</span>
        </div>

        <div class="info-item" v-if="contact.phone">
          <span class="info-label">Phone</span>
          <span class="info-value">{{ contact.phone }}</span>
        </div>

        <div class="info-item" v-if="contact.address">
          <span class="info-label">Address</span>
          <span class="info-value">{{ contact.address }}</span>
        </div>
      </div>

      <div class="action-buttons">
        <RouterLink
          :to="{ name: 'edit-contact', params: { id: contact.id } }"
          class="btn btn-primary"
        >
          Edit Contact
        </RouterLink>
        <button @click="deleteContact" class="btn btn-danger">
          Delete Contact
        </button>
      </div>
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
import { useLocalStorage } from '../composables/useLocalStorage'

const route = useRoute()
const router = useRouter()

const contacts = useLocalStorage('contacts', [])

const contact = computed(() => {
  const id = parseInt(route.params.id)
  return contacts.value.find(c => c.id === id)
})

const getInitials = (firstName, lastName) => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
}

const deleteContact = () => {
  if (confirm(`Are you sure you want to delete ${contact.value.firstName} ${contact.value.lastName}?`)) {
    const id = parseInt(route.params.id)
    const index = contacts.value.findIndex(c => c.id === id)
    if (index !== -1) {
      contacts.value.splice(index, 1)
      router.push('/')
    }
  }
}
</script>

<style scoped>
.contact-detail {
  max-width: 700px;
}

.contact-header {
  display: flex;
  align-items: center;
  gap: 25px;
  padding-bottom: 30px;
  border-bottom: 2px solid #e2e8f0;
  margin-bottom: 30px;
}

.contact-avatar-large {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 36px;
  flex-shrink: 0;
}

.contact-title h2 {
  margin: 0;
  font-size: 2rem;
}

.contact-info-section {
  margin-bottom: 30px;
}

.info-item {
  display: flex;
  flex-direction: column;
  padding: 20px;
  background: #f7fafc;
  border-radius: 8px;
  margin-bottom: 15px;
}

.info-label {
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  color: #718096;
  margin-bottom: 8px;
  letter-spacing: 0.5px;
}

.info-value {
  font-size: 16px;
  color: #2c3e50;
  word-break: break-word;
}

.action-buttons {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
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

@media (max-width: 600px) {
  .contact-header {
    flex-direction: column;
    text-align: center;
  }

  .contact-avatar-large {
    width: 80px;
    height: 80px;
    font-size: 28px;
  }

  .contact-title h2 {
    font-size: 1.5rem;
  }

  .action-buttons {
    flex-direction: column;
  }

  .action-buttons .btn {
    width: 100%;
    text-align: center;
  }
}
</style>