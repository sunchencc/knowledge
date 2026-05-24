<script setup lang="ts">
import { computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useInterviewStore } from '../stores/interview'

const props = defineProps<{ collapsed: boolean }>()
const store = useInterviewStore()
const router = useRouter()
const route = useRoute()

const currentSlug = computed(() => route.params.slug as string || '')

function isActive(slug: string): boolean {
  return currentSlug.value === slug || route.path.startsWith(`/category/${slug}`)
}

function goToCategory(slug: string) {
  router.push(`/category/${slug}`)
}

function goHome() {
  router.push('/')
}
</script>

<template>
  <el-menu
    :default-active="currentSlug || 'home'"
    :collapse="props.collapsed"
    class="side-menu"
  >
    <el-menu-item index="home" @click="goHome">
      <el-icon><HomeFilled /></el-icon>
      <template #title>首页</template>
    </el-menu-item>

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
