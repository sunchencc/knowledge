<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import SideMenu from './SideMenu.vue'
import { useInterviewStore } from '../stores/interview'

const store = useInterviewStore()
const router = useRouter()
const searchKeyword = ref('')
const sidebarCollapsed = ref(false)

function toggleSidebar() {
  sidebarCollapsed.value = !sidebarCollapsed.value
}

function handleSearch() {
  const q = searchKeyword.value.trim()
  if (q) {
    router.push(`/category/search?q=${encodeURIComponent(q)}`)
  }
}

onMounted(() => {
  store.loadCategories()
})
</script>

<template>
  <el-container class="app-container">
    <el-header class="app-header">
      <div class="header-left">
        <el-button
          :icon="sidebarCollapsed ? 'Expand' : 'Fold'"
          @click="toggleSidebar"
          text
          class="toggle-btn"
        />
        <router-link to="/" class="logo">
          <el-icon :size="24"><Reading /></el-icon>
          <span class="logo-text">InterviewHub</span>
        </router-link>
      </div>
      <div class="header-center">
        <el-input
          v-model="searchKeyword"
          placeholder="搜索面试题..."
          clearable
          :prefix-icon="Search"
          class="search-input"
          @keyup.enter="handleSearch"
        />
      </div>
      <div class="header-right" />
    </el-header>

    <el-container class="main-container">
      <el-aside :width="sidebarCollapsed ? '64px' : '260px'" class="app-aside">
        <SideMenu :collapsed="sidebarCollapsed" />
      </el-aside>

      <el-main class="app-main">
        <slot />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.app-container {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-bottom: 1px solid #e4e7ed;
  padding: 0 20px;
  height: 60px;
  flex-shrink: 0;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.toggle-btn {
  font-size: 18px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
  color: #303133;
}

.logo-text {
  font-size: 18px;
  font-weight: 600;
}

.header-center {
  flex: 1;
  max-width: 500px;
  margin: 0 40px;
}

.search-input {
  width: 100%;
}

.main-container {
  flex: 1;
  overflow: hidden;
}

.app-aside {
  background: #fff;
  border-right: 1px solid #e4e7ed;
  transition: width 0.3s;
  overflow-y: auto;
}

.app-main {
  background: #f5f7fa;
  overflow-y: auto;
  padding: 24px;
}
</style>
