<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import SideMenu from './SideMenu.vue'
import { useInterviewStore } from '../stores/interview'

const store = useInterviewStore()
const router = useRouter()
const route = useRoute()
const sidebarCollapsed = ref(false)

const currentModule = computed<'knowledge' | 'interview'>(() => {
  if (route.path.startsWith('/interview')) return 'interview'
  return 'knowledge'
})

const navTabs = [
  { key: 'knowledge' as const, label: '知识库', path: '/' },
  { key: 'interview' as const, label: '面试模块', path: '/interview/plan' },
]

function switchModule(tab: typeof navTabs[number]) {
  router.push(tab.path)
}

function toggleSidebar() {
  sidebarCollapsed.value = !sidebarCollapsed.value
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
        <div class="header-nav">
          <div
            v-for="tab in navTabs"
            :key="tab.key"
            class="nav-tab"
            :class="{ active: currentModule === tab.key }"
            @click="switchModule(tab)"
          >
            {{ tab.label }}
          </div>
        </div>
      </div>
    </el-header>

    <el-container class="main-container">
      <el-aside :width="sidebarCollapsed ? '64px' : '260px'" class="app-aside">
        <SideMenu :collapsed="sidebarCollapsed" :module="currentModule" />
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

.header-nav {
  display: flex;
  align-items: center;
  margin-left: 32px;
  height: 60px;
}

.nav-tab {
  padding: 0 20px;
  height: 60px;
  line-height: 60px;
  font-size: 15px;
  font-weight: 500;
  color: #606266;
  cursor: pointer;
  border-bottom: 2px solid transparent;
  transition: color 0.2s, border-color 0.2s;
  user-select: none;
}

.nav-tab:hover {
  color: #409eff;
}

.nav-tab.active {
  color: #409eff;
  border-bottom-color: #409eff;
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
