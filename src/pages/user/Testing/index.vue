<script setup lang="ts">
import type { YoloModel } from '@/api/common/models'
import type { YoloDetectionResult, YoloVideoDetectionResult } from '@/types/apis/user/Testing_T'
import { Motion } from 'motion-v'
import { computed, defineComponent, h, onBeforeUnmount, onMounted, ref } from 'vue'
import { getYoloModels } from '@/api/common/models'
import { detectImage, detectVideo } from '@/api/user/Testing'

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
const error = ref('')

// 视频相关引用
const resultVideoElement = ref<HTMLVideoElement | null>(null)
const overlayCanvas = ref<HTMLCanvasElement | null>(null)

// API数据
const models = ref<YoloModel[]>([])
const selectedModelId = ref<number | null>(null)

// 文件相关
const selectedFile = ref<File | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)

// 检测结果
const detectionResult = ref<YoloDetectionResult | null>(null)
const videoDetectionResult = ref<YoloVideoDetectionResult | null>(null)

// 图片URL
const originalImage = computed(() => {
  if (detectionResult.value?.original_image) {
    return getImageUrl(detectionResult.value.original_image)
  }
  return null
})

const resultImage = computed(() => {
  if (detectionResult.value?.result_image) {
    return getImageUrl(detectionResult.value.result_image)
  }
  return null
})

// 视频URL
const originalVideo = computed(() => {
  if (videoDetectionResult.value?.original_video) {
    return getImageUrl(videoDetectionResult.value.original_video)
  }
  return null
})

const resultVideo = computed(() => {
  // 对于视频检测，结果视频可能与原视频相同或者需要特殊处理
  // 这里我们返回原视频作为占位，实际应用中可能需要根据API返回的结果调整
  if (videoDetectionResult.value?.original_video) {
    return getImageUrl(videoDetectionResult.value.original_video)
  }
  return null
})

// 获取置信度对应的样式类
function getConfidenceClass(confidence: number) {
  if (confidence >= 0.8)
    return 'badge-success'
  if (confidence >= 0.6)
    return 'badge-warning'
  if (confidence >= 0.4)
    return 'badge-info'
  return 'badge-error'
}

// 获取完整URL的函数
function getImageUrl(path: string | null) {
  if (!path)
    return null
  if (path.startsWith('http'))
    return path
  return `${serverPath}${path.startsWith('/') ? '' : '/'}${path}`
}

// 加载模型数据
async function loadModels() {
  try {
    const response = await getYoloModels()
    if (response.code === 200) {
      models.value = response.data
      // 默认选择第一个激活的模型
      const activeModel = response.data.find(model => model.is_active)
      if (activeModel) {
        selectedModelId.value = activeModel.id
      }
    }
  }
  catch (err) {
    console.error('加载模型失败:', err)
    error.value = '加载模型失败'
  }
}

// 处理文件选择
function handleFileSelect(event: Event) {
  const target = event.target as HTMLInputElement
  if (target.files && target.files.length > 0) {
    selectedFile.value = target.files[0]
    error.value = ''
  }
}

// 执行检测
async function performDetection() {
  if (!selectedFile.value) {
    error.value = '请先选择文件'
    return
  }

  if (!selectedModelId.value) {
    error.value = '请选择模型'
    return
  }

  try {
    loading.value = true
    error.value = ''

    const formData = new FormData()
    formData.append('image', selectedFile.value)
    if (selectedModelId.value) {
      formData.append('model_id', selectedModelId.value.toString())
    }

    // 根据文件类型选择检测方法
    if (selectedFile.value.type.startsWith('image/')) {
      // 图片检测
      const response = await detectImage(formData)
      if (response.code === 200) {
        detectionResult.value = response.data
        videoDetectionResult.value = null
      }
      else {
        error.value = response.msg || '图片检测失败'
      }
    }
    else if (selectedFile.value.type.startsWith('video/')) {
      // 视频检测
      // 为视频检测创建新的FormData（因为字段名不同）
      const videoFormData = new FormData()
      videoFormData.append('video', selectedFile.value)
      if (selectedModelId.value) {
        videoFormData.append('model_id', selectedModelId.value.toString())
      }

      const response = await detectVideo(videoFormData)
      if (response.code === 200) {
        videoDetectionResult.value = response.data
        detectionResult.value = null
      }
      else {
        error.value = response.msg || '视频检测失败'
      }
    }
    else {
      error.value = '不支持的文件类型'
    }
  }
  catch (err) {
    console.error('检测失败:', err)
    error.value = '检测失败，请重试'
  }
  finally {
    loading.value = false
  }
}

// 重置
function reset() {
  selectedFile.value = null
  detectionResult.value = null
  videoDetectionResult.value = null
  error.value = ''
  if (fileInput.value) {
    fileInput.value.value = ''
  }

  // 清空画布
  if (overlayCanvas.value) {
    const ctx = overlayCanvas.value.getContext('2d')
    if (ctx) {
      ctx.clearRect(0, 0, overlayCanvas.value.width, overlayCanvas.value.height)
    }
  }
}

// 视频时间更新时的处理函数
function onVideoTimeUpdate() {
  if (!videoDetectionResult.value || !resultVideoElement.value || !overlayCanvas.value) {
    return
  }

  const video = resultVideoElement.value
  const canvas = overlayCanvas.value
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
  if (!videoDetectionResult.value)
    return null

  // 找到时间戳最接近的帧
  let closestFrame = null
  let minDiff = Infinity

  for (const frame of videoDetectionResult.value.frame_detections) {
    const diff = Math.abs(frame.timestamp - time)
    if (diff < minDiff) {
      minDiff = diff
      closestFrame = frame
    }
  }

  // 如果时间差超过0.1秒，则认为没有对应的帧
  // 但为了更好的用户体验，我们仍然返回最接近的帧
  // 只有当没有检测帧时才返回null
  if (!closestFrame) {
    return null
  }

  return closestFrame
}

// 绘制检测框
function drawDetections(
  ctx: CanvasRenderingContext2D,
  detections: YoloVideoDetectionResult['frame_detections'][0]['detections'],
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

// 页面初始化
onMounted(async () => {
  await loadModels()
})
</script>

<template>
  <div class="min-h-screen bg-base-100 text-base-content flex flex-col">
    <!-- Hero：YOLO检测标题 -->
    <section class="pt-20 pb-12 flex items-center justify-center">
      <div class="max-w-4xl w-full px-4 text-center space-y-6">
        <RevealMotion :delay="1.0">
          <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight  from-primary to-secondary">
            YOLO目标检测
          </h1>
        </RevealMotion>

        <RevealMotion :delay="1.1">
          <p class="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
            上传图片或视频，使用先进的YOLO算法进行实时目标检测
          </p>
        </RevealMotion>
      </div>
    </section>

    <!-- 检测区域 -->
    <section class="py-6 flex-1">
      <div class="max-w-4xl mx-auto px-4">
        <!-- 选择文件区域 -->
        <RevealMotion :delay="1.2">
          <div class="card bg-base-100 shadow-lg rounded-2xl mb-8 border border-base-200">
            <div class="card-body p-6">
              <RevealMotion :delay="1.25">
                <h2 class="card-title text-2xl mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  上传文件
                </h2>
              </RevealMotion>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <!-- 模型选择 -->
                <RevealMotion :delay="1.3">
                  <div class="form-control w-full">
                    <label class="label">
                      <span class="label-text font-medium">选择检测模型</span>
                    </label>
                    <select v-model="selectedModelId" class="select select-bordered w-full">
                      <option disabled :value="null">
                        请选择检测模型
                      </option>
                      <option v-for="model in models" :key="model.id" :value="model.id">
                        {{ model.name }}
                        <span v-if="model.is_active" class="badge badge-success badge-sm ml-2">激活</span>
                      </option>
                    </select>
                    <label class="label">
                      <span class="label-text-alt">选择用于检测的YOLO模型</span>
                    </label>
                  </div>
                </RevealMotion>

                <!-- 文件上传 -->
                <RevealMotion :delay="1.35">
                  <div class="form-control w-full">
                    <label class="label">
                      <span class="label-text font-medium">上传媒体文件</span>
                    </label>
                    <input ref="fileInput" type="file" class="file-input file-input-bordered w-full"
                      accept="image/*,video/*" @change="handleFileSelect">
                    <label class="label">
                      <span class="label-text-alt">支持 JPG, PNG, MP4, AVI 等格式</span>
                    </label>
                  </div>
                </RevealMotion>
              </div>

              <!-- 检测按钮 -->
              <RevealMotion :delay="1.4">
                <div class="card-actions justify-center mt-6">
                  <button class="btn btn-primary btn-lg w-full md:w-auto"
                    :disabled="!selectedFile || loading || !selectedModelId" @click="performDetection">
                    <span v-if="loading" class="loading loading-spinner" />
                    <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                      stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                    </svg>
                    {{ loading ? '检测中...' : '开始检测' }}
                  </button>
                  <button class="btn btn-ghost mt-2 md:mt-0 md:ml-2" @click="reset">
                    <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24"
                      stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    重置
                  </button>
                </div>
              </RevealMotion>
            </div>
          </div>
        </RevealMotion>

        <!-- 检测结果 -->
        <RevealMotion v-if="detectionResult || videoDetectionResult" :delay="1.45">
          <div class="card bg-base-100 shadow-lg rounded-2xl border border-base-200">
            <div class="card-body p-6">
              <RevealMotion :delay="1.5">
                <h2 class="card-title text-2xl mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                    stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  检测结果
                </h2>
              </RevealMotion>

              <!-- 图片检测结果 -->
              <div v-if="detectionResult">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <!-- 原图 -->
                  <RevealMotion :delay="1.55">
                    <div class="bg-base-200 rounded-xl p-4">
                      <h3 class="font-bold text-lg mb-3 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        原始图片
                      </h3>
                      <div class="rounded-lg overflow-hidden bg-base-300 flex items-center justify-center"
                        style="min-height: 300px;">
                        <img v-if="originalImage" :src="originalImage" alt="原图"
                          class="max-w-full max-h-80 object-contain">
                        <div v-if="!originalImage" class="text-center p-8">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 opacity-50 mx-auto" fill="none"
                            viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <p class="mt-2 opacity-70">
                            无图片
                          </p>
                        </div>
                      </div>
                    </div>
                  </RevealMotion>

                  <!-- 结果图 -->
                  <RevealMotion :delay="1.6">
                    <div class="bg-base-200 rounded-xl p-4">
                      <h3 class="font-bold text-lg mb-3 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        检测结果
                      </h3>
                      <div class="rounded-lg overflow-hidden bg-base-300 flex items-center justify-center"
                        style="min-height: 300px;">
                        <img v-if="resultImage" :src="resultImage" alt="检测结果"
                          class="max-w-full max-h-80 object-contain">
                        <div v-if="!resultImage" class="text-center p-8">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 opacity-50 mx-auto" fill="none"
                            viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <p class="mt-2 opacity-70">
                            等待检测结果
                          </p>
                        </div>
                      </div>
                    </div>
                  </RevealMotion>
                </div>

                <!-- 检测信息 -->
                <div class="mt-8">
                  <RevealMotion :delay="1.65">
                    <h3 class="font-bold text-lg mb-4 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      检测详情
                    </h3>
                  </RevealMotion>

                  <RevealMotion :delay="1.7">
                    <div class="overflow-x-auto">
                      <table class="table table-zebra w-full">
                        <thead>
                          <tr>
                            <th>检测项</th>
                            <th>置信度</th>
                            <th>边界框坐标</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr v-for="(detection, index) in detectionResult.detections" :key="index">
                            <td>
                              <div class="flex items-center">
                                <div class="badge badge-primary mr-2">
                                  {{ detection.class_id }}
                                </div>
                                {{ detection.class_name }}
                              </div>
                            </td>
                            <td>
                              <div class="w-32">
                                <div class="flex items-center">
                                  <div class="w-full bg-base-200 rounded-full h-2 mr-2">
                                    <div class="bg-primary h-2 rounded-full"
                                      :style="{ width: `${detection.confidence * 100}%` }" />
                                  </div>
                                  <span>{{ (detection.confidence * 100).toFixed(1) }}%</span>
                                </div>
                              </div>
                            </td>
                            <td>
                              <div class="text-sm">
                                <div>({{ detection.bbox.x1.toFixed(1) }}, {{ detection.bbox.y1.toFixed(1) }})</div>
                                <div>({{ detection.bbox.x2.toFixed(1) }}, {{ detection.bbox.y2.toFixed(1) }})</div>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </RevealMotion>

                  <RevealMotion :delay="1.75">
                    <div class="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div class="stat bg-base-200 rounded-box">
                        <div class="stat-figure text-primary">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div class="stat-title">
                          检测耗时
                        </div>
                        <div class="stat-value text-2xl">
                          {{ detectionResult.processing_time.toFixed(2) }}ms
                        </div>
                      </div>

                      <div class="stat bg-base-200 rounded-box">
                        <div class="stat-figure text-secondary">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <div class="stat-title">
                          检测数量
                        </div>
                        <div class="stat-value text-2xl">
                          {{ detectionResult.detections.length }}
                        </div>
                      </div>

                      <div class="stat bg-base-200 rounded-box">
                        <div class="stat-figure text-success">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div class="stat-title">
                          检测状态
                        </div>
                        <div class="stat-value text-2xl"
                          :class="detectionResult.success ? 'text-success' : 'text-error'">
                          {{ detectionResult.success ? '成功' : '失败' }}
                        </div>
                      </div>
                    </div>
                  </RevealMotion>
                </div>
              </div>

              <!-- 视频检测结果 -->
              <div v-if="videoDetectionResult">
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <!-- 原视频 -->
                  <RevealMotion :delay="0.55">
                    <div class="bg-base-200 rounded-xl p-4">
                      <h3 class="font-bold text-lg mb-3 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                        </svg>
                        原始视频
                      </h3>
                      <div class="rounded-lg overflow-hidden bg-base-300 flex items-center justify-center"
                        style="min-height: 300px;">
                        <video v-if="originalVideo" :src="originalVideo" controls class="max-w-full max-h-80" />
                        <div v-if="!originalVideo" class="text-center p-8">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 opacity-50 mx-auto" fill="none"
                            viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          <p class="mt-2 opacity-70">
                            无视频
                          </p>
                        </div>
                      </div>
                    </div>
                  </RevealMotion>

                  <!-- 结果视频 -->
                  <RevealMotion :delay="0.6">
                    <div class="bg-base-200 rounded-xl p-4">
                      <h3 class="font-bold text-lg mb-3 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        检测结果
                      </h3>
                      <div class="rounded-lg overflow-hidden bg-base-300 flex items-center justify-center relative"
                        style="min-height: 300px;">
                        <video v-if="resultVideo" ref="resultVideoElement" :src="resultVideo" controls
                          class="max-w-full max-h-80" @timeupdate="onVideoTimeUpdate" />
                        <canvas ref="overlayCanvas" class="absolute top-0 left-0 w-full h-full pointer-events-none" />
                        <div v-if="!resultVideo" class="text-center p-8">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 opacity-50 mx-auto" fill="none"
                            viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <p class="mt-2 opacity-70">
                            等待检测结果
                          </p>
                        </div>
                      </div>
                    </div>
                  </RevealMotion>
                </div>

                <!-- 视频检测信息 -->
                <div class="mt-8">
                  <RevealMotion :delay="0.65">
                    <h3 class="font-bold text-lg mb-4 flex items-center">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      帧检测详情
                    </h3>
                  </RevealMotion>

                  <RevealMotion :delay="0.7">
                    <div class="overflow-x-auto">
                      <table class="table table-zebra w-full">
                        <thead>
                          <tr>
                            <th>帧索引</th>
                            <th>时间戳</th>
                            <th>检测数量</th>
                            <th>检测项</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr v-for="(frame, index) in videoDetectionResult.frame_detections" :key="index">
                            <td>{{ frame.frame_index }}</td>
                            <td>{{ frame.timestamp.toFixed(2) }}s</td>
                            <td>{{ frame.detections.length }}</td>
                            <td>
                              <div class="flex flex-wrap gap-1">
                                <span v-for="(detection, dIndex) in frame.detections" :key="dIndex"
                                  class="badge badge-sm" :class="getConfidenceClass(detection.confidence)">
                                  {{ detection.class_name }} ({{ (detection.confidence * 100).toFixed(0) }}%)
                                </span>
                              </div>
                            </td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </RevealMotion>

                  <RevealMotion :delay="0.75">
                    <div class="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div class="stat bg-base-200 rounded-box">
                        <div class="stat-figure text-primary">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
                          </svg>
                        </div>
                        <div class="stat-title">
                          总帧数
                        </div>
                        <div class="stat-value text-2xl">
                          {{ videoDetectionResult.summary.total_frames }}
                        </div>
                      </div>

                      <div class="stat bg-base-200 rounded-box">
                        <div class="stat-figure text-secondary">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                          </svg>
                        </div>
                        <div class="stat-title">
                          处理帧数
                        </div>
                        <div class="stat-value text-2xl">
                          {{ videoDetectionResult.summary.processed_frames }}
                        </div>
                      </div>

                      <div class="stat bg-base-200 rounded-box">
                        <div class="stat-figure text-accent">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                          </svg>
                        </div>
                        <div class="stat-title">
                          检测总数
                        </div>
                        <div class="stat-value text-2xl">
                          {{ videoDetectionResult.summary.total_detections }}
                        </div>
                      </div>

                      <div class="stat bg-base-200 rounded-box">
                        <div class="stat-figure text-success">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                        <div class="stat-title">
                          检测耗时
                        </div>
                        <div class="stat-value text-2xl">
                          {{ videoDetectionResult.processing_time.toFixed(2) }}ms
                        </div>
                      </div>
                    </div>
                  </RevealMotion>
                </div>
              </div>
            </div>
          </div>
        </RevealMotion>

        <!-- 错误信息 -->
        <RevealMotion v-if="error" :delay="0.8">
          <div class="alert alert-error shadow-lg mb-8 rounded-2xl">
            <div>
              <svg xmlns="http://www.w3.org/2000/svg" class="stroke-current flex-shrink-0 h-6 w-6" fill="none"
                viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{{ error }}</span>
            </div>
          </div>
        </RevealMotion>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* 保持干净的滚动体验 */
html,
body {
  scroll-behavior: smooth;
}
</style>
