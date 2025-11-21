<template>
  <form @submit.prevent="handleSubmit" class="contact-form">
    <div class="form-group">
      <label for="firstName">First Name</label>
      <input
        id="firstName"
        type="text"
        v-model="formData.firstName"
        required
      />
    </div>

    <div class="form-group">
      <label for="lastName">Last Name</label>
      <input
        id="lastName"
        type="text"
        v-model="formData.lastName"
        required
      />
    </div>

    <div class="form-group">
      <label for="email">Email</label>
      <input
        id="email"
        type="email"
        v-model="formData.email"
        required
      />
    </div>

    <div class="form-group">
      <label for="phone">Phone Number</label>
      <input
        id="phone"
        type="tel"
        v-model="formData.phone"
      />
    </div>

    <div class="form-group">
      <label for="address">Address</label>
      <textarea
        id="address"
        v-model="formData.address"
        rows="3"
      ></textarea>
    </div>

    <div class="form-actions">
      <button type="submit" class="btn btn-primary">
        {{ submitText }}
      </button>
      <button type="button" @click="handleCancel" class="btn btn-secondary">
        Cancel
      </button>
    </div>
  </form>
</template>

<script setup>
import { reactive, watch } from 'vue'

const props = defineProps({
  contact: {
    type: Object,
    default: null
  },
  submitText: {
    type: String,
    default: 'Save'
  }
})

const emit = defineEmits(['submit', 'cancel'])

const formData = reactive({
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: ''
})

watch(() => props.contact, (newContact) => {
  if (newContact) {
    formData.firstName = newContact.firstName || ''
    formData.lastName = newContact.lastName || ''
    formData.email = newContact.email || ''
    formData.phone = newContact.phone || ''
    formData.address = newContact.address || ''
  }
}, { immediate: true })

const handleSubmit = () => {
  emit('submit', { ...formData })
}

const handleCancel = () => {
  emit('cancel')
}
</script>

<style scoped>
.contact-form {
  max-width: 600px;
}
</style>