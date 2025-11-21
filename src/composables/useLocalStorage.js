import { ref, watch } from 'vue'

export function useLocalStorage(key, defaultValue) {
  const data = ref(defaultValue)

  const loadData = () => {
    const stored = localStorage.getItem(key)
    if (stored) {
      try {
        data.value = JSON.parse(stored)
      } catch (e) {
        console.error('Error parsing stored data:', e)
        data.value = defaultValue
      }
    }
  }

  const saveData = () => {
    localStorage.setItem(key, JSON.stringify(data.value))
  }

  loadData()

  watch(data, saveData, { deep: true })

  return data
}

export function getNextId(contacts) {
  if (contacts.length === 0) return 1
  const maxId = Math.max(...contacts.map(c => c.id))
  return maxId + 1
}