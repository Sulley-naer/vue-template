<script setup lang="ts">
import type { Record as DetectionRecord, Pagination } from '@/types/apis/user/history_T'
import { Motion } from 'motion-v'
import { computed, defineComponent, h, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { getDetectionRecords } from '@/api/user/history'

// 获取服务器路径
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
const loadingMore = ref(false)
const noMoreData = ref(false)
const currentPage = ref(1)

// API数据
const records = ref<DetectionRecord[]>([])
const pagination = ref<Pagination | null>(null)

// 弹窗相关
const showModal = ref(false)
const isClosing = ref(false)
const selectedRecord = ref<DetectionRecord | null>(null)
const originalCanvas = ref<HTMLCanvasElement | null>(null)
const originalImage = ref<HTMLImageElement | null>(null)
const resultCanvas = ref<HTMLCanvasElement | null>(null)
const resultVideoElement = ref<HTMLVideoElement | null>(null)

// 获取完整图片URL的函数
function getImageUrl(imagePath: string | null) {
  if (!imagePath)
    return
  if (imagePath.startsWith('http'))
    return imagePath
  return `${serverPath}${imagePath.startsWith('/') ? '' : '/'}${imagePath}`
}

// 获取缩略图URL的函数（视频显示第一帧）
function getThumbnailUrl(record: DetectionRecord) {
  // 如果是视频检测且有frame_detections数据，尝试获取第一帧作为缩略图
  if (record.detection_type === 'video' && record.detection_data?.frame_detections && record.detection_data.frame_detections.length > 0) {
    // 这里可以返回视频第一帧的图片URL，如果有的话
    // 暂时返回原始视频文件作为占位
    return getImageUrl(record.original_file)
  }

  // 默认返回原始图片
  return getImageUrl(record.original_file)
}

// 显示详情弹窗
function showDetail(record: DetectionRecord) {
  selectedRecord.value = record
  showModal.value = true
}

// 关闭弹窗
function closeModal() {
  isClosing.value = true
  showModal.value = false
}

// 动画完成回调
function onModalComplete() {
  if (isClosing.value) {
    isClosing.value = false
    selectedRecord.value = null
  }
}

// 原始图片加载完成后的处理
function onOriginalImageLoad() {
  // 等待DOM更新后再绘制
  nextTick(() => {
    drawDetectionsOnCanvas()
  })
}

// 视频时间更新时的处理函数
function onVideoTimeUpdate() {
  if (!selectedRecord.value || !resultVideoElement.value || !resultCanvas.value) {
    return
  }

  const video = resultVideoElement.value
  const canvas = resultCanvas.value
  const ctx = canvas.getContext('2d')

  if (!ctx)
    return

  // 设置画布尺寸与视频一致
  canvas.width = video.videoWidth || video.clientWidth
  canvas.height = video.videoHeight || video.clientHeight

  // 清除之前的绘制内容
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // 获取当前时间对应的帧检测结果
  const currentTime = video.currentTime
  const frame = findFrameByTime(currentTime)

  if (frame && frame.detections.length > 0) {
    // 绘制检测框
    drawDetections(ctx, frame.detections, canvas.width, canvas.height)
  }
}

// 根据时间找到对应的帧
function findFrameByTime(time: number) {
  if (!selectedRecord.value || !selectedRecord.value.detection_data?.frame_detections)
    return null

  // 找到时间戳最接近的帧
  let closestFrame = null
  let minDiff = Infinity

  for (const frame of selectedRecord.value.detection_data.frame_detections) {
    const diff = Math.abs(frame.timestamp - time)
    if (diff < minDiff) {
      minDiff = diff
      closestFrame = frame
    }
  }

  // 如果没有找到帧，返回null
  if (!closestFrame) {
    return null
  }

  return closestFrame
}

// 绘制检测框
function drawDetections(
  ctx: CanvasRenderingContext2D,
  detections: any[],
  videoWidth: number,
  videoHeight: number
) {
  // 设置绘制样式
  ctx.lineWidth = 2
  ctx.font = '14px Arial'
  ctx.textBaseline = 'top'

  for (const detection of detections) {
    // 根据置信度设置颜色
    const confidence = detection.confidence
    let color = 'red'
    if (confidence >= 0.8) {
      color = 'green'
    }
    else if (confidence >= 0.6) {
      color = 'orange'
    }
    else if (confidence >= 0.4) {
      color = 'blue'
    }

    ctx.strokeStyle = color
    ctx.fillStyle = color

    // 计算边界框坐标（假设bbox值是0-1之间的相对坐标）
    // 如果bbox值已经是像素坐标，则不需要乘以videoWidth和videoHeight
    let x, y, width, height

    // 检查bbox值是否在0-1范围内来判断是相对坐标还是绝对坐标
    if (detection.bbox.x1 <= 1 && detection.bbox.y1 <= 1 && detection.bbox.x2 <= 1 && detection.bbox.y2 <= 1) {
      // 相对坐标（0-1之间）
      x = detection.bbox.x1 * videoWidth
      y = detection.bbox.y1 * videoHeight
      width = (detection.bbox.x2 - detection.bbox.x1) * videoWidth
      height = (detection.bbox.y2 - detection.bbox.y1) * videoHeight
    }
    else {
      // 绝对坐标（像素值）
      x = detection.bbox.x1
      y = detection.bbox.y1
      width = detection.bbox.x2 - detection.bbox.x1
      height = detection.bbox.y2 - detection.bbox.y1
    }

    // 绘制边界框
    ctx.strokeRect(x, y, width, height)

    // 绘制标签背景
    const label = `${detection.class_name} ${(confidence * 100).toFixed(1)}%`
    const textMetrics = ctx.measureText(label)
    const textWidth = textMetrics.width
    const textHeight = 14

    ctx.fillStyle = color
    ctx.fillRect(x, y - textHeight - 4, textWidth + 8, textHeight + 4)

    // 绘制标签文字
    ctx.fillStyle = 'white'
    ctx.fillText(label, x + 4, y - textHeight - 2)
  }
}

// 在Canvas上绘制检测框
async function drawDetectionsOnCanvas() {
  if (!selectedRecord.value || !originalCanvas.value || !originalImage.value)
    return

  const canvas = originalCanvas.value
  const ctx = canvas.getContext('2d')
  if (!ctx)
    return

  const img = originalImage.value
  if (!img.complete || !getImageUrl(selectedRecord.value.original_file))
    return

  // 设置Canvas尺寸
  canvas.width = img.naturalWidth
  canvas.height = img.naturalHeight

  // 绘制原始图片
  ctx.drawImage(img, 0, 0)

  // 绘制检测框
  const detections = selectedRecord.value.detection_data?.detections || []
  if (detections.length === 0)
    return

  // 设置绘制样式
  ctx.lineWidth = 2
  ctx.font = '14px Arial'
  ctx.textBaseline = 'top'

  detections.forEach((detection) => {
    const { bbox, class_name, confidence } = detection

    // 为每个类别设置不同的颜色
    const colors = [
      '#FF0000',
      '#00FF00',
      '#0000FF',
      '#FFFF00',
      '#FF00FF',
      '#00FFFF',
      '#FFA500',
      '#800080',
    ]
    const colorIndex = detection.class_id % colors.length
    ctx.strokeStyle = colors[colorIndex]
    ctx.fillStyle = colors[colorIndex]

    // 绘制边界框
    const width = bbox.x2 - bbox.x1
    const height = bbox.y2 - bbox.y1
    ctx.strokeRect(bbox.x1, bbox.y1, width, height)

    // 绘制标签背景
    const label = `${class_name} ${(confidence * 100).toFixed(1)}%`
    const textMetrics = ctx.measureText(label)
    const textWidth = textMetrics.width
    const textHeight = 14

    // 绘制标签背景矩形
    ctx.fillRect(bbox.x1, bbox.y1 - textHeight - 4, textWidth + 4, textHeight + 4)

    // 绘制标签文字
    ctx.fillStyle = '#FFFFFF'
    ctx.fillText(label, bbox.x1 + 2, bbox.y1 - textHeight - 2)
  })
}

// 监听弹窗显示状态，绘制Canvas
watch(showModal, async (newVal) => {
  if (newVal && selectedRecord.value) {
    // 等待DOM更新后再绘制
    await nextTick()
  }
})

async function loadRecords(page: number = 1, append: boolean = false) {
  try {
    if (page === 1) {
      loading.value = true
    }
    else {
      loadingMore.value = true
    }

    const response = await getDetectionRecords({ page, page_size: 10 })
    if (response.code === 200) {
      if (append) {
        // 追加数据到现有记录中
        records.value = [...records.value, ...response.data.records as unknown as DetectionRecord[]]
      }
      else {
        // 替换现有记录
        records.value = response.data.records as unknown as DetectionRecord[]
      }

      // 更新分页信息
      pagination.value = response.data.pagination
      currentPage.value = response.data.pagination.current_page

      // 检查是否还有更多数据
      noMoreData.value = !response.data.pagination.has_next
    }
  }
  catch (error) {
    console.error('加载记录失败:', error)
  }
  finally {
    loading.value = false
    loadingMore.value = false
  }
}

// 加载更多记录
async function loadMoreRecords() {
  if (loading.value || loadingMore.value || noMoreData.value || !pagination.value?.has_next) {
    return
  }

  const nextPage = currentPage.value + 1
  await loadRecords(nextPage, true)
}

// 检查是否滚动到底部
function checkScrollBottom() {
  const scrollPosition = window.innerHeight + window.scrollY
  const pageHeight = document.documentElement.scrollHeight - 100 // 提前100px触发

  if (scrollPosition >= pageHeight) {
    loadMoreRecords()
  }
}

// 页面初始化
onMounted(async () => {
  await loadRecords()

  // 添加滚动事件监听器
  window.addEventListener('scroll', checkScrollBottom)
})

// 组件销毁前移除事件监听器
onBeforeUnmount(() => {
  window.removeEventListener('scroll', checkScrollBottom)
})
</script>

<template>
  <div class="min-h-screen bg-base-100 text-base-content flex flex-col">
    <!-- Hero：历史记录标题 -->
    <section class="pt-24 pb-16 flex items-center justify-center">
      <div class="max-w-4xl w-full px-4 text-center space-y-6">
        <RevealMotion :delay="1">
          <h1 class="text-4xl md:text-6xl font-extrabold tracking-tight">
            检测历史
          </h1>
        </RevealMotion>

        <RevealMotion :delay="1.1">
          <p class="text-lg md:text-xl opacity-70">
            查看您的所有检测记录
          </p>
        </RevealMotion>
      </div>
    </section>

    <!-- 记录列表 -->
    <section class="py-8 flex-1">
      <div class="max-w-6xl mx-auto px-4">
        <!-- 加载状态 -->
        <div v-if="loading" class="flex justify-center py-12">
          <span class="loading loading-spinner loading-lg" />
        </div>

        <!-- 空状态 -->
        <div v-else-if="records.length === 0" class="text-center py-16">
          <RevealMotion :delay="1">
            <div class="opacity-50">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-16 w-16 mx-auto mb-4" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p class="text-lg mb-2">
                暂无检测记录
              </p>
              <p class="text-sm">
                您还没有进行过任何检测
              </p>
            </div>
          </RevealMotion>
        </div>

        <!-- 记录列表 -->
        <div v-else class="space-y-4">
          <RevealMotion v-for="(record, i) in records" :key="record.id" :delay="(i % 7) * 0.08">
            <div class="card bg-base-100 shadow-sm hover:shadow-md transition rounded-2xl cursor-pointer"
              @click="showDetail(record)">
              <div class="card-body p-6">
                <div class="flex justify-between items-start">
                  <div class="flex-1 min-w-0">
                    <div class="flex items-center gap-3 mb-2">
                      <h3 class="font-bold text-lg truncate">
                        {{ record.detected_category || '未识别' }} - {{ record.detected_item || '未知物品' }}
                      </h3>
                      <div class="badge" :class="{
                        'badge-success': record.detection_type === 'image',
                        'badge-primary': record.detection_type === 'video',
                        'badge-ghost': !record.detection_type,
                      }">
                        {{ record.detection_type === 'image' ? '图片' : record.detection_type === 'video' ? '视频' : '未知'
                        }}
                      </div>
                    </div>
                    <div class="flex flex-wrap gap-4 text-sm opacity-70">
                      <div class="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        {{ new Date(record.created_at).toLocaleString() }}
                      </div>
                      <div class="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        置信度: {{ (record.confidence * 100).toFixed(2) }}%
                      </div>
                      <div class="flex items-center gap-1">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        耗时: {{ record.processing_time.toFixed(2) }}ms
                      </div>
                    </div>
                  </div>
                  <div class="flex-shrink-0 ml-4">
                    <div v-if="getImageUrl(record.original_file)" class="avatar">
                      <div class="w-16 h-16 rounded-lg overflow-hidden">
                        <!-- 视频记录显示视频缩略图 -->
                        <video v-if="record.detection_type === 'video'" :src="getImageUrl(record.original_file)"
                          class="w-full h-full object-cover" muted preload="metadata" />
                        <!-- 图片记录显示图片 -->
                        <img v-else :src="getThumbnailUrl(record)"
                          :alt="record.detected_category ? `${record.detected_category} 图片` : '检测图片'"
                          class="w-full h-full object-cover">
                      </div>
                    </div>
                    <div v-else class="w-16 h-16 rounded-lg bg-base-200 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 opacity-50" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </RevealMotion>

          <!-- 加载更多指示器 -->
          <div v-if="loadingMore" class="flex justify-center py-6">
            <span class="loading loading-spinner loading-md" />
            <span class="ml-2">正在加载更多数据...</span>
          </div>

          <!-- 没有更多数据提示 -->
          <div v-else-if="noMoreData" class="text-center py-6 text-base-content/50">
            没有更多数据了
          </div>
        </div>
      </div>
    </section>

    <!-- 详情弹窗 -->
    <!-- 详情弹窗 -->
    <Motion is="div" v-if="showModal" :initial="{ opacity: 0 }" :animate="{ opacity: 1 }" :exit="{ opacity: 0 }"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-20 p-4"
      style="background-color: rgba(0, 0, 0, 0.2);" @click.self="closeModal">
      <Motion :initial="{ scale: 0.9, y: 20, opacity: 0 }" :animate="{ scale: 1, y: 0, opacity: 1 }"
        :exit="{ scale: 0.9, y: 20, opacity: 0 }" :transition="{ duration: 0.3 }"
        class="bg-base-100 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
        @motion-complete="onModalComplete">
        <div class="p-6">
          <div class="flex justify-between items-center mb-4">
            <h2 class="text-2xl font-bold">
              检测详情
            </h2>
            <button class="btn btn-sm btn-circle btn-ghost" @click="closeModal">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div v-if="selectedRecord" class="space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 class="text-lg font-semibold mb-2">
                  原始媒体
                </h3>
                <div class="relative bg-base-200 rounded-lg overflow-hidden">
                  <!-- 视频检测显示视频 -->
                  <video v-if="selectedRecord.detection_type === 'video' && getImageUrl(selectedRecord.original_file)"
                    :src="getImageUrl(selectedRecord.original_file)" controls class="w-full h-auto object-contain" />
                  <!-- 图片检测显示图片 -->
                  <img
                    v-else-if="selectedRecord.detection_type === 'image' && getImageUrl(selectedRecord.original_file)"
                    :src="getImageUrl(selectedRecord.original_file)"
                    :alt="selectedRecord.detected_category ? `${selectedRecord.detected_category} 原始媒体` : '原始媒体'"
                    class="w-full h-auto object-contain">
                  <div v-else class="w-full h-64 flex items-center justify-center text-base-content/50">
                    暂无原始媒体
                  </div>
                </div>
              </div>
              <div>
                <h3 class="text-lg font-semibold mb-2">
                  检测结果
                </h3>
                <div class="relative bg-base-200 rounded-lg overflow-hidden">
                  <!-- 视频检测显示带bbox的视频 -->
                  <div v-if="selectedRecord.detection_type === 'video'" class="relative">
                    <video v-if="getImageUrl(selectedRecord.original_file)" ref="resultVideoElement"
                      :src="getImageUrl(selectedRecord.original_file)" controls class="w-full h-auto object-contain"
                      @timeupdate="onVideoTimeUpdate" />
                    <canvas ref="resultCanvas" class="absolute top-0 left-0 w-full h-full pointer-events-none" />
                    <div v-if="!getImageUrl(selectedRecord.original_file)"
                      class="w-full h-64 flex items-center justify-center text-base-content/50">
                      暂无检测结果视频
                    </div>
                  </div>
                  <!-- 图片检测显示带bbox的图片 -->
                  <div v-else-if="selectedRecord.detection_type === 'image'" class="relative">
                    <img v-if="getImageUrl(selectedRecord.original_file)" ref="originalImage"
                      :src="getImageUrl(selectedRecord.original_file)"
                      :alt="selectedRecord.detected_category ? `${selectedRecord.detected_category} 原始图片` : '原始图片'"
                      class="w-full h-auto object-contain absolute inset-0 opacity-0 pointer-events-none"
                      @load="onOriginalImageLoad">
                    <canvas ref="originalCanvas" class="w-full" />
                    <div v-if="!getImageUrl(selectedRecord.original_file)"
                      class="w-full h-64 flex items-center justify-center text-base-content/50">
                      暂无检测结果图片
                    </div>
                  </div>
                  <div v-else class="w-full h-64 flex items-center justify-center text-base-content/50">
                    暂无检测结果
                  </div>
                </div>
              </div>
            </div>

            <div class="mt-6">
              <h3 class="text-lg font-semibold mb-3">
                检测信息
              </h3>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="space-y-2">
                  <div class="flex justify-between">
                    <span class="opacity-70">检测类型:</span>
                    <span>{{ selectedRecord.detection_type === 'image' ? '图片' : selectedRecord.detection_type
                      === 'video' ? '视频' : '未知' }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="opacity-70">检测时间:</span>
                    <span>{{ new Date(selectedRecord.created_at).toLocaleString() }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="opacity-70">置信度:</span>
                    <span>{{ (selectedRecord.confidence * 100).toFixed(2) }}%</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="opacity-70">处理耗时:</span>
                    <span>{{ selectedRecord.processing_time.toFixed(2) }}ms</span>
                  </div>
                </div>
                <div class="space-y-2">
                  <div class="flex justify-between">
                    <span class="opacity-70">检测类别:</span>
                    <span>{{ selectedRecord.detected_category || '未识别' }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="opacity-70">检测物品:</span>
                    <span>{{ selectedRecord.detected_item || '未知物品' }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="opacity-70">模型设备:</span>
                    <span>{{ selectedRecord.detection_data?.model_info?.device || 'N/A' }}</span>
                  </div>
                  <div class="flex justify-between">
                    <span class="opacity-70">检测结果:</span>
                    <span>{{ selectedRecord.detection_data?.success ? '成功' : '失败' }}</span>
                  </div>
                </div>
              </div>
            </div>

            <div v-if="selectedRecord.detection_data?.detections && selectedRecord.detection_data.detections.length > 0"
              class="mt-6">
              <h3 class="text-lg font-semibold mb-3">
                检测详情
              </h3>
              <div class="overflow-x-auto">
                <table class="table table-zebra">
                  <thead>
                    <tr>
                      <th>类别</th>
                      <th>置信度</th>
                      <th>位置 (x1, y1, x2, y2)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(detection, index) in selectedRecord.detection_data.detections" :key="index">
                      <td>{{ detection.class_name }}</td>
                      <td>{{ (detection.confidence * 100).toFixed(2) }}%</td>
                      <td>
                        ({{ detection.bbox.x1.toFixed(2) }}, {{ detection.bbox.y1.toFixed(2) }}, {{
                          detection.bbox.x2.toFixed(2) }}, {{ detection.bbox.y2.toFixed(2) }})
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </Motion>
    </Motion>
  </div>
</template>

<style scoped>
/* 保持干净的滚动体验 */
html,
body {
  scroll-behavior: smooth;
}

/* 视频缩略图样式 */
video::-webkit-media-controls {
  display: none !important;
}

video {
  pointer-events: none;
}
</style>
