import { defineStore } from 'pinia'
import { ref } from 'vue'
import { fetchCategories, type Category } from '../api'

export const useInterviewStore = defineStore('interview', () => {
  const categories = ref<Category[]>([])
  const loading = ref(false)
  const sidebarCollapsed = ref(false)

  async function loadCategories() {
    if (categories.value.length > 0) return
    loading.value = true
    try {
      categories.value = await fetchCategories()
    } finally {
      loading.value = false
    }
  }

  function toggleSidebar() {
    sidebarCollapsed.value = !sidebarCollapsed.value
  }

  return { categories, loading, sidebarCollapsed, loadCategories, toggleSidebar }
})
