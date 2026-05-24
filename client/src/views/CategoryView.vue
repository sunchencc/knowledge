<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { fetchQuestions, searchQuestions, fetchCategories, type Question, type Category } from '../api'
import { useInterviewStore } from '../stores/interview'
import QuestionCard from '../components/QuestionCard.vue'

const route = useRoute()
const store = useInterviewStore()

const questions = ref<Question[]>([])
const loading = ref(false)
const total = ref(0)
const page = ref(1)
const pageSize = 20
const categoryInfo = ref<Category | null>(null)
const searchQuery = ref('')

function formatCategorySlug(slug: string): string {
  const parts = slug.split('?')
  return parts[0]
}

async function loadQuestions() {
  const slug = formatCategorySlug(route.params.slug as string)
  const searchQ = route.query.q as string || ''
  searchQuery.value = searchQ

  loading.value = true
  try {
    if (searchQ) {
      const res = await searchQuestions({ q: searchQ, page: page.value, pageSize })
      questions.value = res.questions
      total.value = res.total
    } else {
      const res = await fetchQuestions({ category: slug, page: page.value, pageSize })
      questions.value = res.questions
      total.value = res.total
    }
  } finally {
    loading.value = false
  }
}

async function loadCategoryInfo() {
  const slug = formatCategorySlug(route.params.slug as string)
  if (slug === 'search') return
  try {
    const cats = await fetchCategories()
    for (const cat of cats) {
      if (cat.slug === slug) {
        categoryInfo.value = cat
        return
      }
      if (cat.children) {
        const child = cat.children.find(c => c.slug === slug)
        if (child) {
          categoryInfo.value = child
          return
        }
      }
    }
  } catch {}
}

watch(() => [route.params.slug, route.query.q], () => {
  page.value = 1
  loadQuestions()
  loadCategoryInfo()
}, { immediate: false })

onMounted(() => {
  store.loadCategories()
  loadQuestions()
  loadCategoryInfo()
})
</script>

<template>
  <div class="category-page">
    <div class="category-header">
      <el-breadcrumb separator="/">
        <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
        <el-breadcrumb-item v-if="route.params.slug === 'search'">搜索</el-breadcrumb-item>
        <el-breadcrumb-item v-else-if="categoryInfo?.parentId">
          <router-link :to="`/category/${categoryInfo.parent?.slug || ''}`">
            {{ categoryInfo.parent?.name }}
          </router-link>
        </el-breadcrumb-item>
        <el-breadcrumb-item>
          {{ searchQuery ? `搜索结果: "${searchQuery}"` : (categoryInfo?.name || route.params.slug) }}
        </el-breadcrumb-item>
      </el-breadcrumb>

      <h2 v-if="categoryInfo" class="category-title">{{ categoryInfo.name }}</h2>
      <p v-if="categoryInfo?.description" class="category-desc">{{ categoryInfo.description }}</p>
      <p v-if="searchQuery" class="search-result-info">
        找到 <strong>{{ total }}</strong> 条相关题目
      </p>
    </div>

    <div v-loading="loading" class="question-list">
      <template v-if="questions.length > 0">
        <QuestionCard
          v-for="(q, idx) in questions"
          :key="q.id"
          :question="q"
          :index="(page - 1) * pageSize + idx"
        />
      </template>
      <el-empty v-else-if="!loading" description="暂无题目" />
    </div>

    <div v-if="total > pageSize" class="pagination-wrapper">
      <el-pagination
        v-model:current-page="page"
        :page-size="pageSize"
        :total="total"
        layout="prev, pager, next"
        @current-change="loadQuestions"
      />
    </div>
  </div>
</template>

<style scoped>
.category-page {
  max-width: 900px;
  margin: 0 auto;
}

.category-header {
  margin-bottom: 24px;
}

.category-title {
  font-size: 24px;
  color: #303133;
  margin-top: 12px;
}

.category-desc {
  color: #909399;
  margin-top: 8px;
  font-size: 14px;
}

.search-result-info {
  color: #606266;
  margin-top: 8px;
  font-size: 14px;
}

.question-list {
  min-height: 200px;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 24px;
  padding-bottom: 24px;
}
</style>
