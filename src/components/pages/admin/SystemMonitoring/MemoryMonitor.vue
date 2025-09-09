<script setup>
defineProps({
  memoryInfo: {
    type: Object,
    default: () => ({}),
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

function formatBytes(bytes) {
  if (bytes === 0)
    return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${Number.parseFloat((bytes / k ** i).toFixed(2))} ${sizes[i]}`
}
</script>

<template>
  <div class="memory-card">
    <!-- 加载蒙层 -->
    <div v-if="loading" class="loading-mask">
      <div class="loading-content">
        <div class="spinner" />
        <span>数据更新中...</span>
      </div>
    </div>

    <h3 class="card-title">
      内存监控
    </h3>
    <div class="card-body">
      <div>
        <div class="progress-header">
          <span>使用率</span>
          <span>{{ memoryInfo.memory?.percent || 0 }}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: `${memoryInfo.memory?.percent || 0}%` }" />
        </div>
      </div>
      <div class="info-grid">
        <div>
          <p class="label">
            总内存
          </p>
          <p class="value">
            {{ formatBytes(memoryInfo.memory?.total || 0) }}
          </p>
        </div>
        <div>
          <p class="label">
            已使用
          </p>
          <p class="value">
            {{ formatBytes(memoryInfo.memory?.used || 0) }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.memory-card {
  position: relative;
  background-color: var(--el-bg-color);
  border-radius: 8px;
  box-shadow: var(--el-box-shadow-light);
  padding: 12px;
  color: var(--el-text-color-primary);
}

.loading-mask {
  position: absolute;
  inset: 0;
  background-color: var(--el-mask-color);
  color: var(--el-text-color-regular);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 12px;
  color: var(--el-text-color-secondary);
}

.spinner {
  width: 24px;
  height: 24px;
  border: 2px solid transparent;
  border-bottom-color: var(--el-color-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin-bottom: 6px;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.card-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
  color: var(--el-text-color-primary);
}

.card-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.progress-header {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: var(--el-text-color-secondary);
  margin-bottom: 4px;
}

.progress-bar {
  background-color: var(--el-border-color-light);
  border-radius: 4px;
  height: 8px;
  overflow: hidden;
}

.progress-fill {
  background-color: var(--el-color-success);
  height: 100%;
  border-radius: 4px;
  transition: width 0.3s;
}

.info-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  font-size: 12px;
}

.label {
  color: var(--el-text-color-secondary);
}

.value {
  font-weight: 600;
  color: var(--el-text-color-primary);
}
</style>
