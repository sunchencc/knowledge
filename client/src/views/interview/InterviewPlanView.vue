<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useInterviewStore } from '../../stores/interview'

const store = useInterviewStore()
const router = useRouter()

// 计划目标
const targetCompany = ref('')
const targetPosition = ref('')
const targetDate = ref('')
const planCreated = ref(false)

// 选中的准备模块
const selectedCategories = ref<Set<string>>(new Set())

const allModules = computed(() => {
  const modules: { slug: string; name: string; parent: string; questionCount: number }[] = []
  for (const cat of store.categories) {
    if (cat.children) {
      for (const child of cat.children) {
        modules.push({
          slug: child.slug,
          name: child.name,
          parent: cat.name,
          questionCount: child._count?.questions || 0,
        })
      }
    }
  }
  return modules
})

const progress = computed(() => {
  if (selectedCategories.value.size === 0) return 0
  return Math.round((selectedCategories.value.size / allModules.value.length) * 100)
})

function createPlan() {
  if (!targetCompany.value || !targetPosition.value) return
  planCreated.value = true
}

function toggleModule(slug: string) {
  const s = new Set(selectedCategories.value)
  if (s.has(slug)) {
    s.delete(slug)
  } else {
    s.add(slug)
  }
  selectedCategories.value = s
}

function selectAll() {
  if (selectedCategories.value.size === allModules.value.length) {
    selectedCategories.value = new Set()
  } else {
    selectedCategories.value = new Set(allModules.value.map(m => m.slug))
  }
}

function goToCategory(slug: string) {
  router.push(`/category/${slug}`)
}
</script>

<template>
  <div class="interview-plan">
    <section class="hero">
      <h1>面试计划</h1>
      <p class="hero-desc">明确目标、制定计划、系统准备，让每一次面试都有备而来</p>
    </section>

    <!-- Step 1: 设定目标 -->
    <section class="plan-section">
      <h2 class="section-title">设定面试目标</h2>
      <div class="goal-form">
        <el-input
          v-model="targetCompany"
          placeholder="目标公司，如：字节跳动"
          size="large"
          class="goal-input"
          :disabled="planCreated"
        />
        <el-input
          v-model="targetPosition"
          placeholder="目标岗位，如：后端开发工程师"
          size="large"
          class="goal-input"
          :disabled="planCreated"
        />
        <el-date-picker
          v-model="targetDate"
          type="date"
          placeholder="计划面试时间"
          size="large"
          class="goal-input"
          :disabled="planCreated"
          value-format="YYYY-MM-DD"
        />
        <el-button
          v-if="!planCreated"
          type="primary"
          size="large"
          :disabled="!targetCompany || !targetPosition"
          @click="createPlan"
        >
          创建计划
        </el-button>
        <el-tag v-else type="success" size="large" class="plan-badge">
          计划已创建 — {{ targetCompany }} · {{ targetPosition }}
          <template v-if="targetDate"> · {{ targetDate }}</template>
        </el-tag>
      </div>
    </section>

    <!-- Step 2: 选择准备模块 -->
    <section class="plan-section" v-if="planCreated">
      <div class="section-header">
        <h2 class="section-title">选择准备模块</h2>
        <div class="section-actions">
          <el-button text type="primary" @click="selectAll">
            {{ selectedCategories.size === allModules.length ? '取消全选' : '全选' }}
          </el-button>
          <el-progress
            :percentage="progress"
            :stroke-width="8"
            style="width: 120px"
            :color="progress === 100 ? '#67c23a' : '#409eff'"
          />
        </div>
      </div>

      <div class="module-grid">
        <div
          v-for="mod in allModules"
          :key="mod.slug"
          class="module-item"
          :class="{ selected: selectedCategories.has(mod.slug) }"
          @click="toggleModule(mod.slug)"
        >
          <el-checkbox :model-value="selectedCategories.has(mod.slug)" @click.stop />
          <div class="module-info" @click.stop="goToCategory(mod.slug)">
            <span class="module-name">{{ mod.name }}</span>
            <span class="module-parent">{{ mod.parent }} · {{ mod.questionCount }} 题</span>
          </div>
          <el-button
            text
            size="small"
            type="primary"
            class="module-go"
            @click.stop="goToCategory(mod.slug)"
          >
            进入
          </el-button>
        </div>
      </div>
    </section>

    <!-- Step 3: 开始准备 -->
    <section class="plan-section" v-if="planCreated && selectedCategories.size > 0">
      <h2 class="section-title">准备进度</h2>
      <div class="progress-cards">
        <div
          v-for="slug in [...selectedCategories]"
          :key="slug"
          class="progress-card"
          @click="goToCategory(slug)"
        >
          <el-icon :size="20"><component :is="'Document'" /></el-icon>
          <span>{{ allModules.find(m => m.slug === slug)?.name }}</span>
          <span class="progress-parent">{{ allModules.find(m => m.slug === slug)?.parent }}</span>
          <el-tag size="small" type="warning">待开始</el-tag>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.interview-plan {
  max-width: 900px;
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

.plan-section {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
  margin-bottom: 20px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
}

.section-title {
  font-size: 18px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 16px;
}

.section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
}

.section-header .section-title {
  margin-bottom: 0;
}

.section-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.goal-form {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  align-items: center;
}

.goal-input {
  width: 200px;
}

.plan-badge {
  font-size: 14px;
  padding: 8px 16px;
  height: auto;
}

.module-grid {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-height: 400px;
  overflow-y: auto;
}

.module-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 12px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;
}

.module-item:hover {
  background: #f5f7fa;
}

.module-item.selected {
  background: #ecf5ff;
}

.module-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  cursor: pointer;
}

.module-name {
  font-size: 14px;
  font-weight: 500;
  color: #303133;
}

.module-parent {
  font-size: 12px;
  color: #909399;
}

.module-go {
  flex-shrink: 0;
}

.progress-cards {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.progress-card {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 16px;
  background: #f5f7fa;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.15s;
}

.progress-card:hover {
  background: #ecf5ff;
}

.progress-parent {
  font-size: 12px;
  color: #909399;
  margin-right: auto;
}
</style>
