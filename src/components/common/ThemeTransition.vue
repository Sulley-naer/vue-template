<script setup lang="ts">
import { useDark } from '@vueuse/core'
import { ref, watch } from 'vue'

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

<template>
  <Teleport to="body">
    <Transition name="theme-transition" appear>
      <!-- 待集成 -->
      <div />
    </Transition>
  </Teleport>
</template>

<style scoped></style>
