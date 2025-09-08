<template>
  <div class="cpu-card rounded-lg shadow-md p-3 relative overflow-hidden">
    <!-- 加载蒙层 -->
    <div v-if="loading" class="absolute inset-0 flex items-center justify-center z-10 loading-mask">
      <div class="flex flex-col items-center">
        <div class="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mb-2"></div>
        <span class="text-xs text-gray">数据更新中...</span>
      </div>
    </div>

    <h3 class="text-sm font-semibold mb-2 text-title">CPU监控</h3>
    <div class="space-y-2">
      <div class="text-xs text-sub">
        <div class="flex justify-between mb-1">
          <span>核心数: {{ cpuInfo.cpu_count || 0 }}</span>
          <span>{{ cpuInfo.cpu_freq?.current || 0 }} MHz</span>
        </div>
      </div>
      <div v-if="cpuInfo.cpu_percent && cpuInfo.cpu_percent.length">
        <div class="space-y-1">
          <div v-for="(percent, index) in cpuInfo.cpu_percent.slice(0, 4)" :key="index" class="flex items-center">
            <span class="text-xs text-sub w-8">{{ index + 1 }}</span>
            <div class="flex-1 bg-track rounded-full h-1.5 mx-1">
              <div class="bg-blue-600 h-1.5 rounded-full transition-all duration-300" :style="{ width: percent + '%' }">
              </div>
            </div>
            <span class="text-xs text-sub w-8">{{ percent }}%</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<script setup>
// 定义props接收父组件传递的CPU数据
defineProps({
  cpuInfo: {
    type: Object,
    default: () => ({})
  },
  loading: {
    type: Boolean,
    default: false
  }
})
</script>
/* CPU监控组件样式 */
<style scoped lang="scss">
.cpu-card {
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

.bg-track {
  background-color: var(--el-fill-color-light);
}
</style>