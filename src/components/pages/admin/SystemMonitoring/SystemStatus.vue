<script setup>
const props = defineProps({
  systemOverview: {
    type: Object,
    default: () => ({}),
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

function getStatusText(status) {
  switch (status) {
    case 'healthy':
      return '正常'
    case 'warning':
      return '警告'
    case 'critical':
      return '严重'
    default:
      return '未知'
  }
}
</script>

<template>
  <div class="rounded-lg shadow-md p-3 relative overflow-hidden system-card">
    <!-- 加载蒙层 -->
    <div v-if="loading" class="absolute inset-0 flex items-center justify-center z-10 loading-mask">
      <div class="flex flex-col items-center">
        <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mb-2" />
        <span class="text-xs">数据更新中...</span>
      </div>
    </div>

    <div class="flex items-center justify-between mb-2">
      <h3 class="text-sm font-semibold">
        系统状态
      </h3>
      <div
        class="text-xs status-text" :class="{
          'text-green-600': systemOverview.status === 'healthy',
          'text-yellow-600': systemOverview.status === 'warning',
          'text-red-600': systemOverview.status === 'critical',
        }"
      >
        {{ getStatusText(systemOverview.status) }}
      </div>
    </div>

    <div v-if="systemOverview.alerts && systemOverview.alerts.length" class="space-y-1">
      <div
        v-for="(alert, index) in systemOverview.alerts.slice(0, 3)" :key="index"
        class="flex items-center p-2 rounded text-xs alert-box" :class="{
          'bg-yellow-50 border border-yellow-200': alert.type === 'warning',
          'bg-red-50 border border-red-200': alert.type === 'error',
          'bg-blue-50 border border-blue-200': alert.type === 'info',
        }"
      >
        <div class="flex-1">
          <p
            class="font-medium alert-text" :class="{
              'text-yellow-800': alert.type === 'warning',
              'text-red-800': alert.type === 'error',
              'text-blue-800': alert.type === 'info',
            }"
          >
            {{ alert.message }}
          </p>
        </div>
      </div>
    </div>
    <div v-else class="text-xs text-gray-500 text-center py-4 no-alert">
      系统运行正常
    </div>
  </div>
</template>

<style scoped>
/* 深色模式适配 */
.system-card {
  background-color: var(--el-bg-color);
  color: var(--el-text-color-primary);
  overflow: hidden;
  position: relative;
}

.status-text {
  color: var(--el-text-color-primary);
}

.alert-box {
  background-color: var(--el-fill-color-light);
  border: 1px solid var(--el-border-color-light);
}

.alert-text {
  color: var(--el-text-color-primary);
}

.no-alert {
  color: var(--el-text-color-secondary);
}

.loading-mask {
  background-color: var(--el-mask-color);
  display: flex;
  align-items: center;
  justify-content: center;
  inset: 0;
  position: absolute;
  z-index: 10;
}

.loading-mask span {
  color: var(--el-text-color-secondary);
}
</style>
