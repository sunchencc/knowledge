<script setup lang="ts">
import { ref, computed } from 'vue'
import { marked } from 'marked'
import type { Question } from '../api'

const props = defineProps<{ question: Question; index: number }>()
const expanded = ref(false)

const renderedAnswer = computed(() => {
  if (!props.question.answer) return ''
  return marked(props.question.answer)
})

const difficultyConfig: Record<string, { label: string; type: string }> = {
  easy: { label: '简单', type: 'success' },
  medium: { label: '中等', type: 'warning' },
  hard: { label: '困难', type: 'danger' },
}
</script>

<template>
  <div class="question-card" :class="{ expanded }">
    <div class="question-header" @click="expanded = !expanded">
      <div class="question-left">
        <span class="question-index">{{ index + 1 }}</span>
        <span class="question-title">{{ question.title }}</span>
        <el-tag
          v-if="question.difficulty"
          :type="(difficultyConfig[question.difficulty] || { type: 'info' }).type as any"
          size="small"
          class="difficulty-tag"
        >
          {{ (difficultyConfig[question.difficulty] || { label: question.difficulty }).label }}
        </el-tag>
      </div>
      <el-icon class="expand-icon" :class="{ rotated: expanded }">
        <ArrowDown />
      </el-icon>
    </div>

    <el-collapse-transition>
      <div v-show="expanded" class="question-answer">
        <div class="answer-content" v-html="renderedAnswer" />
      </div>
    </el-collapse-transition>
  </div>
</template>

<style scoped>
.question-card {
  background: #fff;
  border-radius: 8px;
  margin-bottom: 12px;
  border: 1px solid #e4e7ed;
  transition: box-shadow 0.2s;
}

.question-card:hover {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}

.question-card.expanded {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  border-color: #c6e2ff;
}

.question-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 20px;
  cursor: pointer;
  user-select: none;
}

.question-left {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
  min-width: 0;
}

.question-index {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 6px;
  background: #ecf5ff;
  color: #409eff;
  font-size: 13px;
  font-weight: 600;
  flex-shrink: 0;
}

.question-title {
  font-size: 15px;
  color: #303133;
  line-height: 1.5;
  word-break: break-word;
}

.difficulty-tag {
  flex-shrink: 0;
  margin-left: 8px;
}

.expand-icon {
  font-size: 16px;
  color: #909399;
  transition: transform 0.3s;
  flex-shrink: 0;
  margin-left: 12px;
}

.expand-icon.rotated {
  transform: rotate(180deg);
}

.question-answer {
  border-top: 1px solid #ebeef5;
}

.answer-content {
  padding: 20px;
  font-size: 15px;
  line-height: 1.8;
  color: #303133;
}

.answer-content :deep(code) {
  background: #f5f7fa;
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 13px;
  color: #e6a23c;
}

.answer-content :deep(pre) {
  background: #1e1e1e;
  color: #d4d4d4;
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 12px 0;
}

.answer-content :deep(pre code) {
  background: none;
  color: inherit;
  padding: 0;
}

.answer-content :deep(table) {
  border-collapse: collapse;
  width: 100%;
  margin: 12px 0;
}

.answer-content :deep(th),
.answer-content :deep(td) {
  border: 1px solid #e4e7ed;
  padding: 8px 12px;
  text-align: left;
}

.answer-content :deep(th) {
  background: #f5f7fa;
  font-weight: 600;
}

.answer-content :deep(ul),
.answer-content :deep(ol) {
  padding-left: 24px;
}

.answer-content :deep(blockquote) {
  border-left: 4px solid #409eff;
  padding: 8px 16px;
  margin: 12px 0;
  background: #ecf5ff;
  border-radius: 0 4px 4px 0;
}

.answer-content :deep(h1),
.answer-content :deep(h2),
.answer-content :deep(h3) {
  margin: 16px 0 8px;
  color: #303133;
}
</style>
