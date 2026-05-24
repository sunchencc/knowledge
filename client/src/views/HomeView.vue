<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useInterviewStore } from '../stores/interview'

const store = useInterviewStore()
const router = useRouter()

const stats = computed(() => {
  const categories = store.categories
  const totalCategories = categories.length
  let totalSubCategories = 0
  let totalQuestions = 0

  for (const cat of categories) {
    totalSubCategories += (cat.children || []).length
    totalQuestions += cat._count?.questions || 0
    if (cat.children) {
      for (const child of cat.children) {
        totalQuestions += child._count?.questions || 0
      }
    }
  }

  return { totalCategories, totalSubCategories, totalQuestions }
})

const difficultyColors: Record<string, string> = {
  easy: '#67c23a',
  medium: '#e6a23c',
  hard: '#f56c6c',
}

function goToCategory(slug: string) {
  router.push(`/category/${slug}`)
}
</script>

<template>
  <div class="home-page">
    <section class="hero">
      <h1>面试题库</h1>
      <p class="hero-desc">系统性准备技术面试，覆盖后端开发核心知识体系</p>
    </section>

    <section class="stats-row">
      <div class="stat-card">
        <div class="stat-num">{{ stats.totalCategories }}</div>
        <div class="stat-label">技术方向</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">{{ stats.totalSubCategories }}</div>
        <div class="stat-label">细分模块</div>
      </div>
      <div class="stat-card">
        <div class="stat-num">{{ stats.totalQuestions }}</div>
        <div class="stat-label">面试题目</div>
      </div>
    </section>

    <section class="category-section" v-loading="store.loading">
      <h2 class="section-title">浏览知识模块</h2>
      <el-row :gutter="20">
        <el-col
          v-for="cat in store.categories"
          :key="cat.id"
          :xs="24"
          :sm="12"
          :md="8"
          :lg="6"
          class="category-col"
        >
          <el-card class="category-card" shadow="hover" @click="goToCategory(cat.slug)">
            <div class="card-top">
              <el-icon :size="36" class="card-icon">
                <component :is="cat.icon || 'Folder'" />
              </el-icon>
              <div class="card-info">
                <h3 class="card-title">{{ cat.name }}</h3>
                <span class="card-count">
                  {{ (cat.children || []).length }} 个模块
                  <template v-if="cat._count?.questions">
                    · {{ cat._count.questions }} 题
                  </template>
                </span>
              </div>
            </div>
            <p class="card-desc" v-if="cat.description">{{ cat.description }}</p>
            <div class="card-tags" v-if="cat.children && cat.children.length > 0">
              <el-tag
                v-for="child in cat.children?.slice(0, 4)"
                :key="child.slug"
                size="small"
                class="child-tag"
                @click.stop="goToCategory(child.slug)"
              >
                {{ child.name }}
              </el-tag>
              <el-tag v-if="(cat.children || []).length > 4" size="small" type="info">
                +{{ (cat.children || []).length - 4 }}
              </el-tag>
            </div>
          </el-card>
        </el-col>
      </el-row>
    </section>

    <el-empty
      v-if="!store.loading && store.categories.length === 0"
      description="暂无分类，请先运行 seed 脚本初始化数据"
    />
  </div>
</template>

<style scoped>
.home-page {
  max-width: 1200px;
  margin: 0 auto;
}

.hero {
  text-align: center;
  padding: 40px 0 32px;
}

.hero h1 {
  font-size: 28px;
  font-weight: 700;
  color: #303133;
  margin-bottom: 8px;
}

.hero-desc {
  font-size: 15px;
  color: #909399;
}

.stats-row {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-bottom: 40px;
}

.stat-card {
  flex: 1;
  max-width: 200px;
  text-align: center;
  background: #fff;
  border-radius: 12px;
  padding: 20px 16px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.stat-num {
  font-size: 32px;
  font-weight: 700;
  color: #409eff;
  line-height: 1.2;
}

.stat-label {
  font-size: 13px;
  color: #909399;
  margin-top: 4px;
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 20px;
}

.category-col {
  margin-bottom: 20px;
}

.category-card {
  cursor: pointer;
  border-radius: 10px;
  transition: transform 0.2s, box-shadow 0.2s;
}

.category-card:hover {
  transform: translateY(-3px);
}

.card-top {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 8px;
}

.card-icon {
  color: #409eff;
  flex-shrink: 0;
}

.card-info {
  flex: 1;
  min-width: 0;
}

.card-title {
  font-size: 17px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 4px;
}

.card-count {
  font-size: 12px;
  color: #909399;
}

.card-desc {
  font-size: 13px;
  color: #909399;
  line-height: 1.5;
  margin-bottom: 12px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.child-tag {
  cursor: pointer;
}
</style>
