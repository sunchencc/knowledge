<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useInterviewStore } from '../stores/interview'

const store = useInterviewStore()
const router = useRouter()

function goToCategory(slug: string) {
  router.push(`/category/${slug}`)
}
</script>

<template>
  <div class="home-page">
    <div class="page-title">
      <h2>面试题库</h2>
      <p class="subtitle">按分类浏览，系统性准备面试</p>
    </div>

    <el-row :gutter="20" v-loading="store.loading">
      <el-col
        v-for="cat in store.categories"
        :key="cat.id"
        :xs="24"
        :sm="12"
        :md="8"
        :lg="6"
        class="category-col"
      >
        <el-card
          class="category-card"
          shadow="hover"
          @click="goToCategory(cat.slug)"
        >
          <div class="card-content">
            <el-icon :size="32" class="card-icon">
              <component :is="cat.icon || 'Folder'" />
            </el-icon>
            <h3 class="card-title">{{ cat.name }}</h3>
            <p class="card-desc" v-if="cat.description">{{ cat.description }}</p>
            <div class="card-meta">
              <el-tag
                v-for="child in (cat.children || [])"
                :key="child.slug"
                size="small"
                class="child-tag"
                @click.stop="goToCategory(child.slug)"
              >
                {{ child.name }}
              </el-tag>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>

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

.page-title {
  margin-bottom: 24px;
}

.page-title h2 {
  font-size: 24px;
  color: #303133;
}

.subtitle {
  color: #909399;
  margin-top: 8px;
  font-size: 14px;
}

.category-col {
  margin-bottom: 20px;
}

.category-card {
  cursor: pointer;
  border-radius: 8px;
  height: 100%;
  transition: transform 0.2s;
}

.category-card:hover {
  transform: translateY(-2px);
}

.card-content {
  text-align: center;
  padding: 8px 0;
}

.card-icon {
  color: #409eff;
  margin-bottom: 12px;
}

.card-title {
  font-size: 18px;
  color: #303133;
  margin-bottom: 8px;
}

.card-desc {
  font-size: 13px;
  color: #909399;
  margin-bottom: 16px;
  line-height: 1.5;
  min-height: 40px;
}

.card-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  justify-content: center;
}

.child-tag {
  cursor: pointer;
}
</style>
