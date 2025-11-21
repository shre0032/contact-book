<template>
  <div class="contact-list">
    <div v-if="contacts.length === 0" class="empty-state">
      <p>No contacts found.</p>
    </div>
    <div v-else class="contacts-grid">
      <div
        v-for="contact in contacts"
        :key="contact.id"
        class="contact-card"
        @click="goToContact(contact.id)"
      >
        <div class="contact-avatar">
          {{ getInitials(contact.firstName, contact.lastName) }}
        </div>
        <div class="contact-info">
          <h3 class="contact-name">
            {{ contact.firstName }} {{ contact.lastName }}
          </h3>
          <p class="contact-email">{{ contact.email }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  contacts: {
    type: Array,
    required: true
  }
})

const router = useRouter()

const getInitials = (firstName, lastName) => {
  return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
}

const goToContact = (id) => {
  router.push({ name: 'contact-detail', params: { id } })
}
</script>

<style scoped>
.contact-list {
  margin-top: 20px;
}

.contacts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
}

.contact-card {
  background: #f7fafc;
  border: 2px solid #e2e8f0;
  border-radius: 10px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 15px;
}

.contact-card:hover {
  border-color: #667eea;
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(102, 126, 234, 0.2);
}

.contact-avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 18px;
  flex-shrink: 0;
}

.contact-info {
  flex: 1;
  min-width: 0;
}

.contact-name {
  font-size: 16px;
  font-weight: 600;
  color: #2c3e50;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.contact-email {
  font-size: 14px;
  color: #718096;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  color: #a0aec0;
}

.empty-state p {
  font-size: 18px;
}

@media (max-width: 600px) {
  .contacts-grid {
    grid-template-columns: 1fr;
  }

  .contact-avatar {
    width: 45px;
    height: 45px;
    font-size: 16px;
  }

  .contact-name {
    font-size: 15px;
  }

  .contact-email {
    font-size: 13px;
  }
}
</style>