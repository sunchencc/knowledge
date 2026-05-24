<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useInterviewStore } from '../stores/interview'

const props = defineProps<{ collapsed: boolean; module: 'knowledge' | 'interview' }>()
const store = useInterviewStore()
const router = useRouter()
const route = useRoute()

const homePath = computed(() => {
  return props.module === 'interview' ? '/interview/plan' : '/'
})

const activeIndex = computed(() => {
  const p = route.path
  if (p === '/' || p === '/interview/plan') return 'home'
  if (p.startsWith('/interview/summary')) return 'interview-summary'
  if (p.startsWith('/interview/jobs')) return 'interview-jobs'
  if (route.params.slug) return route.params.slug as string
  return 'home'
})

const interviewItems = [
  { index: 'interview-summary', label: '面试总结', icon: 'Notebook', path: '/interview/summary' },
  { index: 'interview-jobs', label: '在线岗位', icon: 'Briefcase', path: '/interview/jobs' },
]

function goToCategory(slug: string) {
  router.push(`/category/${slug}`)
}

function goTo(path: string) {
  router.push(path)
}

function goHome() {
  router.push(homePath.value)
}
</script>

<template>
  <el-menu
    :default-active="activeIndex"
    :collapse="props.collapsed"
    class="side-menu"
  >
    <el-menu-item index="home" @click="goHome">
      <el-icon><HomeFilled /></el-icon>
      <template #title>首页</template>
    </el-menu-item>

    <!-- 知识库：分类树 -->
    <template v-if="props.module === 'knowledge'">
      <template v-for="cat in store.categories" :key="cat.id">
        <el-sub-menu
          v-if="cat.children && cat.children.length > 0"
          :index="cat.slug"
        >
          <template #title>
            <el-icon v-if="cat.icon">
              <component :is="cat.icon" />
            </el-icon>
            <span>{{ cat.name }}</span>
          </template>
          <el-menu-item
            v-for="child in cat.children"
            :key="child.slug"
            :index="child.slug"
            @click="goToCategory(child.slug)"
          >
            <span>{{ child.name }}</span>
            <el-tag v-if="child._count?.questions" size="small" round class="question-count">
              {{ child._count.questions }}
            </el-tag>
          </el-menu-item>
        </el-sub-menu>
        <el-menu-item
          v-else
          :index="cat.slug"
          @click="goToCategory(cat.slug)"
        >
          <el-icon v-if="cat.icon">
            <component :is="cat.icon" />
          </el-icon>
          <template #title>
            <span>{{ cat.name }}</span>
            <el-tag v-if="cat._count?.questions" size="small" round class="question-count">
              {{ cat._count.questions }}
            </el-tag>
          </template>
        </el-menu-item>
      </template>
    </template>

    <!-- 面试模块：功能入口 -->
    <template v-if="props.module === 'interview'">
      <el-menu-item
        v-for="item in interviewItems"
        :key="item.index"
        :index="item.index"
        @click="goTo(item.path)"
      >
        <el-icon><component :is="item.icon" /></el-icon>
        <template #title>{{ item.label }}</template>
      </el-menu-item>
    </template>
  </el-menu>

  <el-empty
    v-if="!store.loading && store.categories.length === 0"
    description="暂无分类数据"
    :image-size="80"
  />
</template>

<style scoped>
.side-menu {
  border-right: none;
  height: 100%;
}

.question-count {
  margin-left: auto;
}
</style>
