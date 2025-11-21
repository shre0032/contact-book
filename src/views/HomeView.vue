<template>
  <div class="home-view">
    <div class="home-header">
      <h2>All Contacts</h2>
      <RouterLink to="/add" class="btn btn-primary">
        Add New Contact
      </RouterLink>
    </div>

    <SearchBar @search="handleSearch" />

    <ContactList :contacts="filteredContacts" />
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { RouterLink } from 'vue-router'
import SearchBar from '../components/SearchBar.vue'
import ContactList from '../components/ContactList.vue'
import { useLocalStorage } from '../composables/useLocalStorage'

const contacts = useLocalStorage('contacts', [])
const searchQuery = ref('')

const sortedContacts = computed(() => {
  return [...contacts.value].sort((a, b) => {
    const lastNameA = a.lastName.toLowerCase()
    const lastNameB = b.lastName.toLowerCase()
    if (lastNameA < lastNameB) return -1
    if (lastNameA > lastNameB) return 1
    return 0
  })
})

const filteredContacts = computed(() => {
  if (!searchQuery.value) {
    return sortedContacts.value
  }

  const query = searchQuery.value.toLowerCase()
  return sortedContacts.value.filter(contact => {
    const firstName = contact.firstName.toLowerCase()
    const lastName = contact.lastName.toLowerCase()
    return firstName.includes(query) || lastName.includes(query)
  })
})

const handleSearch = (query) => {
  searchQuery.value = query
}
</script>

<style scoped>
.home-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  gap: 15px;
  flex-wrap: wrap;
}

.home-header h2 {
  margin: 0;
}

@media (max-width: 600px) {
  .home-header {
    flex-direction: column;
    align-items: stretch;
  }

  .home-header .btn {
    width: 100%;
    text-align: center;
  }
}
</style>