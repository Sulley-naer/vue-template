<template>
  <el-tooltip :content="isDark ? '切换到亮色模式' : '切换到深色模式'" placement="bottom">
    <el-button type="text" circle class="switch-dark-btn" @click="toggleDark()">
      <el-icon size="22" class="theme-icon">
        <transition name="fade-rotate" mode="out-in">
          <component :is="isDark ? 'Moon' : 'Sunny'" :key="isDark" />
        </transition>
      </el-icon>
    </el-button>
  </el-tooltip>
</template>

<script setup lang="ts">
import { Sunny, Moon } from '@element-plus/icons-vue'
import { useDark, useToggle } from '@vueuse/core'

// 是否深色模式
const isDark = useDark({
  selector: 'html',      // 默认是 html，这里改为 body（和你之前保持一致）
  attribute: 'class',    // 通过 class 切换
  valueDark: 'dark',
  valueLight: 'light',
  storageKey: 'theme',   // 存到 localStorage.theme
})

// 切换函数
const toggleDark = useToggle(isDark)
</script>

<style scoped>
.switch-dark-btn {
  padding: 4px;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
}

.fade-rotate-enter-active,
.fade-rotate-leave-active {
  transition: all 0.3s ease;
}

.fade-rotate-enter-from {
  opacity: 0;
  transform: rotate(-90deg) scale(0.8);
}

.fade-rotate-leave-to {
  opacity: 0;
  transform: rotate(90deg) scale(0.8);
}
</style>
