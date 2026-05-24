<script setup lang="ts">
</script>

<template>
  <div class="interview-summary">
    <div class="page-header">
      <h2>面试总结</h2>
      <p class="page-desc">记录和复盘每一次面试经验</p>
    </div>
    <el-empty description="面试总结功能开发中" :image-size="120" />
  </div>
</template>

<style scoped>
.interview-summary {
  max-width: 900px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 32px;
}

.page-header h2 {
  font-size: 24px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
}

.page-desc {
  color: #909399;
  font-size: 14px;
}
</style>
