<script setup>
const props = defineProps({
  diskInfo: {
    type: Object,
    default: () => ({ disk_info: [] }),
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
  <div class="disk-card rounded-lg shadow-md p-3 relative overflow-hidden">
    <!-- 加载蒙层 -->
    <div v-if="loading" class="absolute inset-0 flex items-center justify-center z-10 loading-mask">
      <div class="flex flex-col items-center">
        <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-primary mb-2" />
        <span class="text-xs text-sub">数据更新中...</span>
      </div>
    </div>

    <div class="flex items-center justify-between mb-2">
      <h3 class="text-sm font-semibold text-title">
        磁盘使用率
      </h3>
      <div class="text-xs text-sub">
        {{ diskInfo.disk_info?.length || 0 }} 个磁盘
      </div>
    </div>
    <div class="space-y-2">
      <div
        v-for="disk in diskInfo.disk_info.slice(0, 2)" :key="disk.device"
        class="border-b border-line pb-2 last:border-b-0"
      >
        <div class="flex justify-between items-center mb-1">
          <span class="text-xs font-medium text-title">{{ disk.device }}</span>
          <span class="text-xs text-sub">{{ disk.percent }}%</span>
        </div>
        <div class="bg-track rounded-full h-1.5 mb-1">
          <div class="bg-warning h-1.5 rounded-full transition-all duration-300" :style="{ width: `${disk.percent}%` }" />
        </div>
        <div class="text-xs text-sub">
          <div class="flex justify-between">
            <span>{{ formatBytes(disk.used) }}</span>
            <span>{{ formatBytes(disk.total) }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.disk-card {
  background-color: var(--el-bg-color);
  color: var(--el-text-color-primary);
}

.loading-mask {
  background-color: var(--el-mask-color);
  color: var(--el-text-color-regular);
}

.text-title {
  color: var(--el-text-color-primary);
}

.text-sub {
  color: var(--el-text-color-secondary);
}

.border-line {
  border-color: var(--el-border-color-light);
}

.bg-track {
  background-color: var(--el-fill-color-light);
}

.bg-warning {
  background-color: var(--el-color-warning);
}

.border-primary {
  border-color: var(--el-color-primary);
}
</style>
