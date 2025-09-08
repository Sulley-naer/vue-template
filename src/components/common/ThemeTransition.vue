<template>
  <Teleport to="body">
    <Transition name="theme-transition" appear>
      <!-- 待集成 -->
      <div />
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { Sunny, Moon } from '@element-plus/icons-vue'
import { useDark } from '@vueuse/core'

const isDark = useDark()
const isTransitioning = ref(false)

// 监听主题变化，触发动画
watch(isDark, () => {
  isTransitioning.value = true

  // 动画持续时间
  setTimeout(() => {
    isTransitioning.value = false
  }, 800)
})
</script>

<style scoped></style>
