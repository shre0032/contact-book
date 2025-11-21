<template>
  <div class="search-bar">
    <input
      type="text"
      v-model="searchQuery"
      @input="onSearch"
      placeholder="Search by first name or last name..."
      class="search-input"
    />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const searchQuery = ref('')

const emit = defineEmits(['search'])

const onSearch = () => {
  emit('search', searchQuery.value)
}
</script>

<style scoped>
.search-bar {
  margin-bottom: 25px;
}

.search-input {
  width: 100%;
  padding: 14px 20px;
  border: 2px solid #e2e8f0;
  border-radius: 8px;
  font-size: 15px;
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.search-input::placeholder {
  color: #a0aec0;
}

@media (max-width: 600px) {
  .search-input {
    padding: 12px 16px;
    font-size: 14px;
  }
}
</style>