<script setup lang="ts">
import type { Dataset, YoloModel } from '@/api/common/models'
import { Motion } from 'motion-v'
import { computed, defineComponent, h, onBeforeUnmount, onMounted, ref } from 'vue'
import { getDataset, getYoloModels } from '@/api/common/models'

// 获取页脚文本
const footerText = import.meta.env.VITE_APP_FOOTER || '版权所有 © 2025 HZSYSTEM'
const serverPath = import.meta.env.VITE_SERVER_PATH || ''

// RevealMotion 组件定义（复用首页的动画组件）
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

// 响应式数据
const loading = ref(false)
const error = ref('')
const tooltipVisible = ref(false)
const tooltipContent = ref<YoloModel | null>(null)
const tooltipPosition = ref({ x: 0, y: 0 })
const tooltipTimer = ref<number | null>(null)

// API数据
const models = ref<YoloModel[]>([])
const dataset = ref<Dataset | null>(null)
const datasetLoading = ref(false)
const datasetError = ref('')

// 技术优势特性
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

// 加载模型数据
async function loadModels() {
  try {
    loading.value = true
    error.value = ''

    const response = await getYoloModels()
    if (response.code === 200) {
      models.value = response.data
    }
    else {
      error.value = response.msg || '加载模型数据失败'
    }
  }
  catch (err) {
    console.error('加载模型失败:', err)
    error.value = '加载模型数据时发生错误'
  }
  finally {
    loading.value = false
  }
}

// 加载数据集
async function loadDataset() {
  try {
    datasetLoading.value = true
    datasetError.value = ''

    const response = await getDataset()
    if (response.code === 200) {
      dataset.value = response.data
    }
    else {
      datasetError.value = response.msg || '加载数据集失败'
    }
  }
  catch (err) {
    console.error('加载数据集失败:', err)
    datasetError.value = '加载数据集时发生错误'
  }
  finally {
    datasetLoading.value = false
  }
}

// 显示模型详情tooltip
function showModelTooltip(model: YoloModel, event: MouseEvent) {
  // 清除之前的定时器
  if (tooltipTimer.value) {
    clearTimeout(tooltipTimer.value)
  }

  // 立即更新位置
  updateTooltipPosition(event)

  // 设置0.3秒延迟显示
  tooltipTimer.value = window.setTimeout(() => {
    tooltipContent.value = model
    tooltipVisible.value = true
  }, 300)
}

// 隐藏模型详情tooltip
function hideModelTooltip() {
  // 清除定时器
  if (tooltipTimer.value) {
    clearTimeout(tooltipTimer.value)
    tooltipTimer.value = null
  }

  tooltipVisible.value = false
  tooltipContent.value = null
}

// 更新tooltip位置
function updateTooltipPosition(event: MouseEvent) {
  // 添加边界检查，确保tooltip不会超出视窗
  const tooltipWidth = 320 // 80 * 4 (w-80 = 20rem = 320px)
  const tooltipHeight = 240 // 估计高度

  let x = event.clientX + 10
  let y = event.clientY + 10

  // 边界检查
  if (x + tooltipWidth > window.innerWidth) {
    x = window.innerWidth - tooltipWidth - 10
  }

  if (y + tooltipHeight > window.innerHeight) {
    y = window.innerHeight - tooltipHeight - 10
  }

  tooltipPosition.value = { x, y }
}

// 页面初始化
onMounted(async () => {
  await loadModels()
  await loadDataset()
})
</script>

<template>
  <div class="min-h-screen bg-base-100 text-base-content flex flex-col">
    <!-- Hero：关于页面标题 -->
    <section class="pt-24 pb-16 flex items-center justify-center">
      <div class="max-w-4xl w-full px-4 text-center space-y-6">
        <RevealMotion :delay="0">
          <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight">
            关于我们
          </h1>
        </RevealMotion>

        <RevealMotion :delay="0.1">
          <p class="text-lg md:text-xl opacity-70">
            了解我们的技术实力和产品特色
          </p>
        </RevealMotion>
      </div>
    </section>

    <!-- 公司介绍 -->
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
                  我们是一家专注于人工智能和计算机视觉技术的创新公司。致力于为用户提供最先进的目标检测解决方案，
                  基于YOLO算法构建高效、准确的检测系统。
                </p>
                <p class="text-base opacity-80">
                  我们的团队由经验丰富的AI工程师、数据科学家和软件开发人员组成，专注于将前沿的科研成果转化为
                  实用的商业产品，帮助企业和个人提升工作效率和决策质量。
                </p>
              </div>
            </div>
          </div>
        </RevealMotion>
      </div>
    </section>

    <!-- 技术优势 -->
    <section class="py-8">
      <div class="max-w-6xl mx-auto px-4">
        <RevealMotion :delay="0">
          <h2 class="text-3xl font-bold text-center mb-12">
            技术优势
          </h2>
        </RevealMotion>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <RevealMotion v-for="(feature, i) in features" :key="feature.title" :delay="i * 0.1">
            <div class="card bg-base-100 shadow-sm hover:shadow-md transition rounded-2xl">
              <div class="card-body p-6">
                <div class="flex items-center mb-4">
                  <div class="p-3 rounded-full bg-primary/10 text-primary mr-4">
                    <svg
                      xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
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

    <!-- 模型训练指标 -->
    <section class="py-16 bg-base-200">
      <div class="max-w-6xl mx-auto px-4">
        <RevealMotion :delay="0">
          <h2 class="text-3xl font-bold text-center mb-12">
            AI模型
          </h2>
          <h2 class="text-3xl font-bold text-center mb-12">模型训练指标</h2>
        </RevealMotion>

        <!-- 加载状态 -->
        <div v-if="loading" class="flex justify-center py-12">
          <span class="loading loading-spinner loading-lg" />
        <div v-if="metricsLoading" class="flex justify-center py-12">
          <span class="loading loading-spinner loading-lg"></span>
        </div>

        <!-- 错误状态 -->
        <div v-else-if="metricsError" class="alert alert-error shadow-lg mb-8 rounded-2xl">
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg" class="stroke-current flex-shrink-0 h-6 w-6" fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{{ metricsError }}</span>
          </div>
        </div>

        <!-- 模型列表 -->
        <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <RevealMotion v-for="(model, i) in models" :key="model.id" :delay="i * 0.1">
            <div
              class="card bg-base-100 shadow-sm hover:shadow-md transition rounded-2xl"
              @mouseenter="showModelTooltip(model, $event)" @mouseleave="hideModelTooltip"
              @mousemove="updateTooltipPosition"
            >
              <div class="card-body p-6">
                <div class="flex justify-between items-start mb-4">
                  <h3 class="card-title text-lg m-0">
                    {{ model.name }}
                  </h3>
                  <div class="badge" :class="model.is_active ? 'badge-success' : 'badge-ghost'">
                    {{ model.is_active ? '激活' : '未激活' }}
                  </div>
                </div>

                <div class="space-y-3">
                  <div class="flex justify-between">
                    <span class="opacity-70">置信度阈值</span>
                    <span class="font-mono">{{ model.confidence_threshold.toFixed(2) }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="opacity-70">IOU阈值</span>
                    <span class="font-mono">{{ model.iou_threshold.toFixed(2) }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="opacity-70">最大检测数</span>
                    <span class="font-mono">{{ model.max_detections }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="opacity-70">输入尺寸</span>
                    <span class="font-mono">{{ model.input_size }}×{{ model.input_size }}</span>
                  </div>
                </div>

                <div class="card-actions justify-between mt-4">
                  <div class="text-sm opacity-70">
                    创建于 {{ new Date(model.created_at).toLocaleDateString() }}
                  </div>
                  <div v-if="model.model_exists" class="badge badge-outline badge-sm">
                    模型文件存在
                  </div>
                </div>
              </div>
            </div>
          </RevealMotion>
        <!-- 训练指标图表 -->
        <div v-else class="card bg-base-100 shadow-sm rounded-2xl p-6">
          <div class="h-80">
            <VChart class="w-full h-full" :option="trainingMetricsChartOptions" autoresize />
          </div>
        </div>
      </div>
    </section>

    <!-- 最佳结果指标 -->
    <section class="py-16">
      <div class="max-w-6xl mx-auto px-4">
        <RevealMotion :delay="0">
          <h2 class="text-3xl font-bold text-center mb-12">
            数据集概览
          </h2>
          <h2 class="text-3xl font-bold text-center mb-12">最佳结果指标</h2>
        </RevealMotion>

        <!-- 加载状态 -->
        <div v-if="datasetLoading" class="flex justify-center py-12">
          <span class="loading loading-spinner loading-lg" />
        <div v-if="bestResultLoading" class="flex justify-center py-12">
          <span class="loading loading-spinner loading-lg"></span>
        </div>

        <!-- 错误状态 -->
        <div v-else-if="bestResultError" class="alert alert-error shadow-lg mb-8 rounded-2xl">
          <div>
            <svg
              xmlns="http://www.w3.org/2000/svg" class="stroke-current flex-shrink-0 h-6 w-6" fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <span>{{ bestResultError }}</span>
          </div>
        </div>

        <!-- 最佳结果图表和示例 -->
        <div v-else>
          <!-- 指标图表 -->
          <RevealMotion :delay="0.1">
            <div class="card bg-base-100 shadow-sm rounded-2xl mb-8">
              <div class="card-body">
                <h3 class="card-title text-xl mb-4">
                  整体统计
                </h3>
                <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div class="stat">
                    <div class="stat-title">
                      分类数量
                    </div>
                    <div class="stat-value text-2xl">
                      {{ dataset.overview.total_categories }}
                    </div>
                  </div>
                  <div class="stat">
                    <div class="stat-title">
                      图片总数
                    </div>
                    <div class="stat-value text-2xl">
                      {{ dataset.overview.total_images.toLocaleString() }}
                    </div>
                  </div>
                  <div class="stat">
                    <div class="stat-title">
                      训练集
                    </div>
                    <div class="stat-value text-2xl">
                      {{ dataset.overview.train_images.toLocaleString() }}
                    </div>
                  </div>
                  <div class="stat">
                    <div class="stat-title">
                      验证集
                    </div>
                    <div class="stat-value text-2xl">
                      {{ dataset.overview.val_images.toLocaleString() }}
                    </div>
                  </div>
                  <div class="stat">
                    <div class="stat-title">
                      数据集大小
                    </div>
                    <div class="stat-value text-2xl">
                      {{ dataset.overview.dataset_size.toFixed(2) }} MB
                    </div>
                  </div>
                <h3 class="card-title text-xl mb-4">最终模型效果</h3>
                <div class="h-80">
                  <VChart class="w-full h-full" :option="bestResultChartOptions" autoresize />
                </div>
              </div>
            </div>
          </RevealMotion>
        </div>

        <!-- 分类详情 -->
        <div v-if="dataset" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <RevealMotion v-for="(category, i) in dataset.categories" :key="category.id" :delay="(i % 5) * 0.1">
            <div class="card bg-base-100 shadow-sm hover:shadow-md transition rounded-2xl">
              <div class="card-body p-6">
                <h3 class="card-title text-lg m-0 mb-2 flex justify-between">
                  <span>{{ category.name }}</span>
                  <span class="badge badge-primary">{{ category.id }}</span>
                </h3>

                <div class="space-y-3">
                  <div class="flex justify-between">
                    <span class="opacity-70">训练集数量</span>
                    <span class="font-mono">{{ category.train_count.toLocaleString() }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="opacity-70">验证集数量</span>
                    <span class="font-mono">{{ category.val_count.toLocaleString() }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="opacity-70">总计</span>
                    <span class="font-mono">{{ category.total_count.toLocaleString() }}</span>
                  </div>
                </div>

                <div class="mt-4">
                  <div class="text-sm opacity-70 mb-2">
                    样本图片
                  </div>
                  <div class="flex flex-wrap gap-1">
                    <div
                      v-for="(img, imgIndex) in category.sample_images.slice(0, 3)" :key="imgIndex"
                      class="w-12 h-12 rounded-lg overflow-hidden border border-base-200"
                    >
                      <img
                        :src="`${serverPath}${img}`" :alt="`${category.name} sample ${imgIndex + 1}`"
                        class="w-full h-full object-cover"
                      >
                    </div>
                    <div
                      v-if="category.sample_images.length > 3"
                      class="w-12 h-12 rounded-lg overflow-hidden border border-base-200 flex items-center justify-center"
                    >
                      <span class="text-xs opacity-70">+{{ category.sample_images.length - 3 }}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealMotion>

        </div>
      </div>
    </section>
  </div>

  <!-- 页脚 -->
  <footer class="border-t border-base-200 py-4 text-center text-sm opacity-70">
    {{ footerText }}
  </footer>

  <!-- 模型详情tooltip -->
  <transition name="tooltip-fade">
    <div
      v-if="tooltipVisible && tooltipContent"
      class="fixed z-50 bg-base-300 border border-base-200 rounded-lg shadow-lg p-4 w-80 pointer-events-none"
      :style="{ left: `${tooltipPosition.x}px`, top: `${tooltipPosition.y}px` }"
    >
      <div class="font-bold text-lg mb-2">
        {{ tooltipContent.name }}
      </div>
      <div class="space-y-2 text-sm">
        <div class="flex justify-between">
          <span class="opacity-70">模型路径:</span>
          <span class="font-mono truncate max-w-[120px]">{{ tooltipContent.model_path }}</span>
        </div>
        <div class="flex justify-between">
          <span class="opacity-70">置信度阈值:</span>
          <span>{{ tooltipContent.confidence_threshold.toFixed(2) }}</span>
        </div>
        <div class="flex justify-between">
          <span class="opacity-70">IOU阈值:</span>
          <span>{{ tooltipContent.iou_threshold.toFixed(2) }}</span>
        </div>
        <div class="flex justify-between">
          <span class="opacity-70">最大检测数:</span>
          <span>{{ tooltipContent.max_detections }}</span>
        </div>
        <div class="flex justify-between">
          <span class="opacity-70">输入尺寸:</span>
          <span>{{ tooltipContent.input_size }}×{{ tooltipContent.input_size }}</span>
        </div>
        <div class="flex justify-between">
          <span class="opacity-70">状态:</span>
          <span :class="tooltipContent.is_active ? 'text-success' : 'text-error'">
            {{ tooltipContent.is_active ? '已激活' : '未激活' }}
          </span>
        </div>
        <div class="flex justify-between">
          <span class="opacity-70">模型文件:</span>
          <span :class="tooltipContent.model_exists ? 'text-success' : 'text-error'">
            {{ tooltipContent.model_exists ? '存在' : '不存在' }}
          </span>
        </div>
        <div class="flex justify-between">
          <span class="opacity-70">更新时间:</span>
          <span>{{ new Date(tooltipContent.updated_at).toLocaleString() }}</span>
        </div>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { h, defineComponent, onMounted, onBeforeUnmount, ref, computed } from "vue";
import { Motion } from "motion-v";
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, BarChart, PieChart } from 'echarts/charts'
import {
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent
} from 'echarts/components'
import VChart from 'vue-echarts'
import { getTrainingMetrics, getBestResult } from '@/api/common/models'
import type { TrainingMetric, BestResultResponse } from '@/api/common/models'
import * as echarts from 'echarts'

// 注册 echarts 组件
use([
  CanvasRenderer,
  LineChart,
  BarChart,
  PieChart,
  GridComponent,
  TooltipComponent,
  TitleComponent,
  LegendComponent
])

// 获取页脚文本
const footerText = import.meta.env.VITE_APP_FOOTER || "版权所有 © 2025 HZSYSTEM";
const serverPath = import.meta.env.VITE_SERVER_PATH || "";

// RevealMotion 组件定义（复用首页的动画组件）
type RevealProps = { delay?: number };
const RevealMotion = defineComponent<RevealProps>({
  name: "RevealMotion",
  props: { delay: { type: Number, default: 0 } },
  setup(props, { slots }) {
    const el = ref<HTMLElement | null>(null);
    const inView = ref(false);
    let io: IntersectionObserver | null = null;

    const animateProps = computed(() => {
      return inView.value
        ? { opacity: 1, y: 0, transition: { duration: 0.6, delay: props.delay } }
        : { opacity: 0, y: 16 };
    });

    onMounted(() => {
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              inView.value = true;
              io?.unobserve(e.target);
            }
          });
        },
        { threshold: 0.15 }
      );
      if (el.value) io.observe(el.value);
    });

    onBeforeUnmount(() => io?.disconnect());

    return () =>
      h(
        "div",
        { ref: el },
        [
          h(
            Motion as any,
            {
              initial: { opacity: 0, y: 16 },
              animate: animateProps.value,
            },
            slots
          )
        ]
      );
  },
});

// 响应式数据
const metricsLoading = ref(false);
const metricsError = ref('');
const bestResultLoading = ref(false);
const bestResultError = ref('');

// API数据
const metrics = ref<TrainingMetric[]>([]);
const bestResult = ref<BestResultResponse | null>(null);

// 技术优势特性
const features = [
  {
    title: "高性能检测",
    description: "基于YOLO算法，实现毫秒级目标检测，满足实时应用需求。",
    icon: "M13 10V3L4 14h7v7l9-11h-7z"
  },
  {
    title: "多模型支持",
    description: "支持多种YOLO模型版本，可根据需求选择最适合的模型。",
    icon: "M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
  },
  {
    title: "高精度识别",
    description: "通过深度学习训练，实现高精度目标识别和分类。",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
  },
  {
    title: "易于集成",
    description: "提供简洁的API接口，轻松集成到现有系统中。",
    icon: "M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
  },
  {
    title: "灵活配置",
    description: "支持多种参数配置，满足不同场景的检测需求。",
    icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
  },
  {
    title: "持续更新",
    description: "持续优化算法和模型，不断提升检测性能和准确率。",
    icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
  }
];

// 图表配置
const trainingMetricsChartOptions = ref({
  title: {
    text: '训练过程指标',
    left: 'center'
  },
  tooltip: {
    trigger: 'axis'
  },
  legend: {
    data: ['训练损失', '验证损失', '精确率', '召回率', 'mAP50', '学习率'],
    top: '10%'
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: [] as number[]
  },
  yAxis: [
    {
      type: 'value',
      name: '损失/指标',
      position: 'left'
    },
    {
      type: 'value',
      name: '学习率',
      position: 'right',
      axisLabel: {
        formatter: (value: number) => value.toExponential(1)
      }
    }
  ],
  series: [
    {
      name: '训练损失',
      type: 'line',
      data: [] as number[],
      smooth: true,
      showSymbol: false
    },
    {
      name: '验证损失',
      type: 'line',
      data: [] as number[],
      smooth: true,
      showSymbol: false
    },
    {
      name: '精确率',
      type: 'line',
      data: [] as number[],
      smooth: true,
      showSymbol: false
    },
    {
      name: '召回率',
      type: 'line',
      data: [] as number[],
      smooth: true,
      showSymbol: false
    },
    {
      name: 'mAP50',
      type: 'line',
      data: [] as number[],
      smooth: true,
      showSymbol: false
    },
    {
      name: '学习率',
      type: 'line',
      yAxisIndex: 1,
      data: [] as number[],
      smooth: true,
      showSymbol: false
    }
  ]
})

// 最佳结果图表配置
const bestResultChartOptions = ref({
  title: {
    text: '最终模型效果指标',
    left: 'center'
  },
  tooltip: {
    trigger: 'axis'
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '3%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: ['精确率', '召回率', 'mAP50', 'mAP50-95']
  },
  yAxis: {
    type: 'value'
  },
  series: [
    {
      name: '指标值',
      type: 'bar',
      data: [0, 0, 0, 0],
      itemStyle: {
        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
          { offset: 0, color: '#83bff6' },
          { offset: 0.5, color: '#188df0' },
          { offset: 1, color: '#188df0' }
        ])
      },
      emphasis: {
        itemStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            { offset: 0, color: '#2378f7' },
            { offset: 0.7, color: '#2378f7' },
            { offset: 1, color: '#83bff6' }
          ])
        }
      },
      showSymbol: false
    }
  ]
})

// 加载训练指标数据
const loadTrainingMetrics = async () => {
  try {
    metricsLoading.value = true;
    metricsError.value = '';

    const response = await getTrainingMetrics();
    if (response.code === 200) {
      metrics.value = response.data.metrics;
      updateTrainingMetricsChart();
    } else {
      metricsError.value = response.msg || '加载训练指标失败';
    }
  } catch (err) {
    console.error('加载训练指标失败:', err);
    metricsError.value = '加载训练指标时发生错误';
  } finally {
    metricsLoading.value = false;
  }
};

// 加载最佳结果数据
const loadBestResult = async () => {
  try {
    bestResultLoading.value = true;
    bestResultError.value = '';

    const response = await getBestResult();
    if (response.code === 200) {
      bestResult.value = response;
      updateBestResultChart();
    } else {
      bestResultError.value = response.msg || '加载最佳结果失败';
    }
  } catch (err) {
    console.error('加载最佳结果失败:', err);
    bestResultError.value = '加载最佳结果时发生错误';
  } finally {
    bestResultLoading.value = false;
  }
};


// 更新训练指标图表
const updateTrainingMetricsChart = () => {
  if (metrics.value.length === 0) return;

  // 更新x轴数据
  trainingMetricsChartOptions.value.xAxis.data = metrics.value.map(m => m.epoch);

  // 更新各系列数据
  trainingMetricsChartOptions.value.series[0].data = metrics.value.map(m => m.train_loss);
  trainingMetricsChartOptions.value.series[1].data = metrics.value.map(m => m.val_loss);
  trainingMetricsChartOptions.value.series[2].data = metrics.value.map(m => m.precision);
  trainingMetricsChartOptions.value.series[3].data = metrics.value.map(m => m.recall);
  trainingMetricsChartOptions.value.series[4].data = metrics.value.map(m => m.mAP50);
  trainingMetricsChartOptions.value.series[5].data = metrics.value.map(m => m.lr);
};

// 更新最佳结果图表
const updateBestResultChart = () => {
  if (!bestResult.value?.data?.best_result) return;

  const bestMetric = bestResult.value.data.best_result;
  bestResultChartOptions.value.series[0].data = [
    bestMetric.precision,
    bestMetric.recall,
    bestMetric.mAP50,
    bestMetric.mAP50_95
  ];
};

// 页面初始化
onMounted(async () => {
  await Promise.all([
    loadTrainingMetrics(),
    loadBestResult(),
  ]);
});
</script>

<style scoped>
/* 保持干净的滚动体验 */
html,
body {
  scroll-behavior: smooth;
}

/* 文本样式 */
.prose {
  color: inherit;
}

.prose p {
  margin-bottom: 1rem;
}

/* Tooltip 渐显动画 */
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
