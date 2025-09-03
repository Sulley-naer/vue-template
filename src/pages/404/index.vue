<template>
    <div class="relative w-full h-[95vh]">
        <!-- CurvedLoop 背景层 -->
        <div class="absolute inset-0">
            <CurvedLoop marquee-text="404 Not Found  " :speed="2" :curve-amount="400" direction="left"
                :interactive="true" />
        </div>
        <!-- 404文字前景层，不阻止事件 -->
        <div class="absolute inset-0 flex items-center justify-center pointer-events-none">
            <FuzzyText text="404" :font-size="250" font-weight="900" :use-theme-color="true" :enable-hover="true"
                :base-intensity="0.2" :hover-intensity="0.5" />
        </div>
    </div>
</template>

<script setup lang="ts">
import FuzzyText from "@/components/404/FuzzyText.vue";
import CurvedLoop from "@/components/404/Squares.vue";
</script>
