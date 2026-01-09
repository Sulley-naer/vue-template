<script setup lang="ts">
import * as echarts from 'echarts'
import { BarChart, LineChart } from 'echarts/charts'
import {
  GridComponent,
  LegendComponent,
  TitleComponent,
  TooltipComponent,
} from 'echarts/components'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { Motion } from 'motion-v'
import { computed, defineComponent, h, onBeforeUnmount, onMounted, ref } from 'vue'
import VChart from 'vue-echarts'

// 注册 echarts 组件（用于本地静态图表）
use([
  CanvasRenderer,
  LineChart,
  BarChart,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent,
])

const footerText = import.meta.env.VITE_APP_FOOTER || '版权所有 © 2025 HZSYSTEM'

// 简单复用的 RevealMotion（用于视图进入动画）
interface RevealProps { delay?: number }
const RevealMotion = defineComponent<RevealProps>({
  name: 'RevealMotion',
  props: { delay: { type: Number, default: 0 } },
  setup(props, { slots }) {
    const el = ref<HTMLElement | null>(null)
    const inView = ref(false)
    let io: IntersectionObserver | null = null

    const animateProps = computed(() => {
      return inView.value
        ? { opacity: 1, y: 0, transition: { duration: 0.6, delay: props.delay } }
        : { opacity: 0, y: 16 }
    })

    onMounted(() => {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              inView.value = true
              io?.unobserve(e.target)
            }
          })
        },
        { threshold: 0.15 },
      )
      if (el.value)
        io.observe(el.value)
    })

    onBeforeUnmount(() => io?.disconnect())

    return () =>
      h(
        'div',
        { ref: el },
        [
          h(
            Motion as any,
            {
              initial: { opacity: 0, y: 16 },
              animate: animateProps.value,
            },
            slots,
          ),
        ],
      )
  },
})

// 技术优势静态内容
const features = [
  {
    title: '高性能检测',
    description: '基于YOLO算法，实现毫秒级目标检测，满足实时应用需求。',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z',
  },
  {
    title: '多模型支持',
    description: '支持多种YOLO模型版本，可根据需求选择最适合的模型。',
    icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10',
  },
  {
    title: '高精度识别',
    description: '通过深度学习训练，实现高精度目标识别和分类。',
    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  },
  {
    title: '易于集成',
    description: '提供简洁的API接口，轻松集成到现有系统中。',
    icon: 'M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
  },
  {
    title: '灵活配置',
    description: '支持多种参数配置，满足不同场景的检测需求。',
    icon: 'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z',
  },
  {
    title: '持续更新',
    description: '持续优化算法和模型，不断提升检测性能和准确率。',
    icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15',
  },
]

// 静态示例训练数据（无需接口）
const sampleMetrics = Array.from({ length: 12 }).map((_, i) => ({
  epoch: i + 1,
  train_loss: Math.max(0.02, 1.2 * Math.exp(-0.2 * i) + Math.random() * 0.05),
  val_loss: Math.max(0.02, 1.4 * Math.exp(-0.18 * i) + Math.random() * 0.06),
  precision: Math.min(1, 0.6 + 0.03 * i + Math.random() * 0.02),
  recall: Math.min(1, 0.55 + 0.035 * i + Math.random() * 0.02),
  mAP50: Math.min(1, 0.5 + 0.04 * i + Math.random() * 0.02),
  lr: 0.01 * 0.97 ** i,
}))

// 静态最佳结果
const sampleBest = {
  precision: 0.82,
  recall: 0.79,
  mAP50: 0.81,
  mAP50_95: 0.62,
}

// 训练指标图表配置（静态）
const trainingMetricsChartOptions = ref({
  title: { text: '训练过程指标（示例）', left: 'center' },
  tooltip: { trigger: 'axis' },
  legend: { data: ['训练损失', '验证损失', '精确率', '召回率', 'mAP50', '学习率'], top: '8%' },
  grid: { left: '3%', right: '4%', bottom: '6%', containLabel: true },
  xAxis: { type: 'category', boundaryGap: false, data: sampleMetrics.map(m => m.epoch) },
  yAxis: [
    { type: 'value', name: '损失/指标', position: 'left' },
    {
      type: 'value',
      name: '学习率',
      position: 'right',
      axisLabel: { formatter: (v: number) => v.toExponential(1) },
    },
  ],
  series: [
    { name: '训练损失', type: 'line', data: sampleMetrics.map(m => Number.parseFloat(m.train_loss.toFixed(3))), smooth: true, showSymbol: false },
    { name: '验证损失', type: 'line', data: sampleMetrics.map(m => Number.parseFloat(m.val_loss.toFixed(3))), smooth: true, showSymbol: false },
    { name: '精确率', type: 'line', data: sampleMetrics.map(m => Number.parseFloat((m.precision * 100).toFixed(1))), smooth: true, showSymbol: false },
    { name: '召回率', type: 'line', data: sampleMetrics.map(m => Number.parseFloat((m.recall * 100).toFixed(1))), smooth: true, showSymbol: false },
    { name: 'mAP50', type: 'line', data: sampleMetrics.map(m => Number.parseFloat((m.mAP50 * 100).toFixed(1))), smooth: true, showSymbol: false },
    { name: '学习率', type: 'line', yAxisIndex: 1, data: sampleMetrics.map(m => Number.parseFloat(m.lr.toExponential(1))), smooth: true, showSymbol: false },
  ],
})

// 最佳结果图表配置（静态）
const bestResultChartOptions = ref({
  title: { text: '最终模型效果（示例）', left: 'center' },
  tooltip: { trigger: 'axis' },
  grid: { left: '3%', right: '4%', bottom: '3%', containLabel: true },
  xAxis: { type: 'category', data: ['精确率', '召回率', 'mAP50', 'mAP50-95'] },
  yAxis: { type: 'value' },
  series: [
    {
      name: '指标值',
      type: 'bar',
      data: [
        Math.round(sampleBest.precision * 100),
        Math.round(sampleBest.recall * 100),
        Math.round(sampleBest.mAP50 * 100),
        Math.round(sampleBest.mAP50_95 * 100),
      ],
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#83bff6' },
          { offset: 0.5, color: '#188df0' },
          { offset: 1, color: '#188df0' },
        ]),
      },
    },
  ],
})

// 页面初始化（无需接口）
onMounted(() => {
  // 图表数据已由静态 sampleMetrics / sampleBest 填充
})
</script>

<template>
  <div class="min-h-screen bg-base-100 text-base-content flex flex-col">
    <section class="pt-24 pb-16 flex items-center justify-center">
      <div class="max-w-4xl w-full px-4 text-center space-y-6">
        <RevealMotion :delay="0">
          <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight">
            关于我们
          </h1>
        </RevealMotion>

        <RevealMotion :delay="0.1">
          <p class="text-lg md:text-xl opacity-70">
            这是一个使用本地静态数据的关于页面示例，无需后端接口。
          </p>
        </RevealMotion>
      </div>
    </section>

    <section class="py-16">
      <div class="max-w-4xl mx-auto px-4">
        <RevealMotion :delay="0">
          <div class="card bg-base-100 shadow-sm rounded-2xl">
            <div class="card-body">
              <h2 class="card-title text-2xl mb-4">
                公司简介
              </h2>
              <div class="prose max-w-none">
                <p class="text-base opacity-80">
                  我们是一家专注于人工智能和计算机视觉的公司，致力于把研究成果落地为产品。
                </p>
                <p class="text-base opacity-80">
                  本页面为示例页面，演示静态训练指标和最终模型效果展示，不依赖任何网络请求。
                </p>
              </div>
            </div>
          </div>
        </RevealMotion>
      </div>
    </section>

    <section class="py-8">
      <div class="max-w-6xl mx-auto px-4">
        <RevealMotion :delay="0">
          <h2 class="text-3xl font-bold text-center mb-12">
            技术优势
          </h2>
        </RevealMotion>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <RevealMotion v-for="(feature, i) in features" :key="feature.title" :delay="i * 0.08">
            <div class="card bg-base-100 shadow-sm hover:shadow-md transition rounded-2xl">
              <div class="card-body p-6">
                <div class="flex items-center mb-4">
                  <div class="p-3 rounded-full bg-primary/10 text-primary mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                      stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="feature.icon" />
                    </svg>
                  </div>
                  <h3 class="card-title text-lg m-0">
                    {{ feature.title }}
                  </h3>
                </div>
                <p class="opacity-70">
                  {{ feature.description }}
                </p>
              </div>
            </div>
          </RevealMotion>
        </div>
      </div>
    </section>

    <section class="py-16 bg-base-200">
      <div class="max-w-6xl mx-auto px-4">
        <RevealMotion :delay="0">
          <h2 class="text-3xl font-bold text-center mb-12">
            模型训练指标（示例）
          </h2>
        </RevealMotion>

        <div class="card bg-base-100 shadow-sm rounded-2xl p-6">
          <div class="h-80">
            <VChart class="w-full h-full" :option="trainingMetricsChartOptions" autoresize />
          </div>
        </div>
      </div>
    </section>

    <section class="py-16">
      <div class="max-w-6xl mx-auto px-4">
        <RevealMotion :delay="0">
          <h2 class="text-3xl font-bold text-center mb-12">
            最终模型效果（示例）
          </h2>
        </RevealMotion>

        <RevealMotion :delay="0.1">
          <div class="card bg-base-100 shadow-sm rounded-2xl mb-8">
            <div class="card-body">
              <h3 class="card-title text-xl mb-4">
                指标概览（百分制）
              </h3>
              <div class="h-80">
                <VChart class="w-full h-full" :option="bestResultChartOptions" autoresize />
              </div>
            </div>
          </div>
        </RevealMotion>
      </div>
    </section>

    <footer class="border-t border-base-200 py-4 text-center text-sm opacity-70">
      {{ footerText }}
    </footer>
  </div>
</template>

<style scoped>
html,
body {
  scroll-behavior: smooth;
}

.prose {
  color: inherit;
}

.prose p {
  margin-bottom: 1rem;
}

.tooltip-fade-enter-active {
  transition: opacity 0.2s ease-out;
}

.tooltip-fade-enter-from {
  opacity: 0;
}

.tooltip-fade-enter-to {
  opacity: 1;
}
</style>
