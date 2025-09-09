<script setup>
defineProps({
  processInfo: {
    type: Object,
    default: () => ({ processes: [] }),
  },
  processSortBy: {
    type: String,
    default: 'cpu_percent',
  },
  processLimit: {
    type: String,
    default: '10',
  },
  loading: {
    type: Boolean,
    default: false,
  },
})

defineEmits(['update-sort', 'update-limit'])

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
  <div class="process-card">
    <!-- 加载蒙层 -->
    <div v-if="loading" class="loading-mask">
      <div class="loading-content">
        <div class="spinner" />
        <span class="loading-text">数据更新中...</span>
      </div>
    </div>

    <div class="header">
      <h3 class="title">
        进程监控 (总数: {{ processInfo.total_processes || 0 }})
      </h3>
      <div class="controls">
        <select :value="processSortBy" @change="$emit('update-sort', $event.target.value)">
          <option value="cpu_percent">
            按CPU排序
          </option>
          <option value="memory_percent">
            按内存排序
          </option>
        </select>
        <select :value="processLimit" @change="$emit('update-limit', $event.target.value)">
          <option value="10">
            显示10个
          </option>
          <option value="15">
            显示15个
          </option>
        </select>
      </div>
    </div>

    <div class="table-container">
      <table class="process-table">
        <thead>
          <tr>
            <th>PID</th>
            <th>进程名</th>
            <th>CPU%</th>
            <th>内存%</th>
            <th>内存使用</th>
            <th>状态</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="process in processInfo.processes" :key="process.pid">
            <td>{{ process.pid }}</td>
            <td class="truncate">
              {{ process.name }}
            </td>
            <td>
              <span
                class="tag" :class="{
                  'tag-red': process.cpu_percent > 50,
                  'tag-yellow': process.cpu_percent > 20 && process.cpu_percent <= 50,
                  'tag-green': process.cpu_percent <= 20,
                }"
              >
                {{ process.cpu_percent }}%
              </span>
            </td>
            <td>
              <span
                class="tag" :class="{
                  'tag-red': process.memory_percent > 10,
                  'tag-yellow': process.memory_percent > 5 && process.memory_percent <= 10,
                  'tag-green': process.memory_percent <= 5,
                }"
              >
                {{ process.memory_percent.toFixed(2) }}%
              </span>
            </td>
            <td>{{ formatBytes(process.memory_info?.rss || 0) }}</td>
            <td>
              <span
                class="tag" :class="{
                  'tag-green': process.status === 'running',
                  'tag-yellow': process.status === 'sleeping',
                  'tag-red': process.status === 'stopped',
                }"
              >
                {{ process.status }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped lang="scss">
.process-card {
  position: relative;
  background-color: var(--el-bg-color);
  border-radius: 8px;
  box-shadow: var(--el-box-shadow-light);
  padding: 12px;
  color: var(--el-text-color-primary);

  /* 保证加载蒙版可以居中显示 */
  min-height: 150px;
  /* 或根据实际需要 */
}

/* 加载蒙版 */
.loading-mask {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  background-color: var(--el-mask-color);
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

.loading-text {
  color: var(--el-text-color-secondary);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* 表格和控制器样式 */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.title {
  font-size: 14px;
  font-weight: 600;
  color: var(--el-text-color-primary);
}

.controls {
  display: flex;
  gap: 6px;
}

.controls select {
  font-size: 12px;
  padding: 2px 6px;
  border-radius: 4px;
  border: 1px solid var(--el-border-color-light);
  background-color: var(--el-fill-color-light);
  color: var(--el-text-color-regular);
}

.table-container {
  overflow: hidden;
}

.process-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
}

.process-table thead {
  background-color: var(--el-fill-color-light);
}

.process-table th {
  padding: 4px 6px;
  text-align: left;
  font-weight: 500;
  color: var(--el-text-color-secondary);
}

.process-table td {
  padding: 4px 6px;
  color: var(--el-text-color-primary);
  max-width: 120px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}

.process-table tr:hover {
  background-color: var(--el-fill-color);
}

.tag {
  display: inline-flex;
  align-items: center;
  padding: 1px 6px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.tag-green {
  background-color: var(--el-color-success-light-9);
  color: var(--el-color-success);
}

.tag-yellow {
  background-color: var(--el-color-warning-light-9);
  color: var(--el-color-warning);
}

.tag-red {
  background-color: var(--el-color-danger-light-9);
  color: var(--el-color-danger);
}
</style>
