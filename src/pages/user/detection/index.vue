<script setup lang="ts">
import { VideoCamera, VideoPause, VideoPlay } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { Motion } from 'motion-v'
import { computed, defineComponent, h, onBeforeUnmount, onMounted, onUnmounted, ref } from 'vue'
import WebSocketClient from '@/api/websocket/WebSocket'

const url = ref('ws/detection/') // 默认演示地址
const isConnected = ref(false)

// 摄像头相关
const videoDevices = ref<MediaDeviceInfo[]>([])
const selectedDeviceId = ref('')
const videoStream = ref<MediaStream | null>(null)
const videoElement = ref<HTMLVideoElement | null>(null)
const canvasElement = ref<HTMLCanvasElement | null>(null)
const overlayCanvas = ref<HTMLCanvasElement | null>(null)
const isCapturing = ref(false)
const captureInterval = ref<number | null>(null)

// 检测配置参数
const confidence = ref(0.8)
const iouThreshold = ref(0.45)
const frameRate = ref(3)
const confidenceFormatted = computed(() => Number(confidence.value).toFixed(2))
const iouThresholdFormatted = computed(() => Number(iouThreshold.value).toFixed(2))
const frameRateFormatted = computed(() => Number(frameRate.value).toFixed(0))
const frameInterval = computed(() => Math.round(1000 / frameRate.value))

let wsClient: WebSocketClient | null = null

// RevealMotion 组件定义（复用Testing页面的动画组件）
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

    return () => h(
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

interface msgbody {
  type: 'frame_data'
  frame: string
  timestamp: string
  config: {
    confidence: number
    iou_threshold: number
  }
}

interface Detection {
  class_id: number
  class_name: string
  confidence: number
  bbox: { x1: number, y1: number, x2: number, y2: number }
}

interface DetectionResult {
  type: 'detection_result'
  detections: Detection[]
  processing_time: number
  timestamp: string | null
}

// 获取摄像头设备列表
async function getVideoDevices() {
  try {
    // 先请求权限以获取设备信息
    const stream = await navigator.mediaDevices.getUserMedia({ video: true })
    stream.getTracks().forEach(track => track.stop()) // 立即停止不需要的流

    // 枚举设备
    const devices = await navigator.mediaDevices.enumerateDevices()
    videoDevices.value = devices.filter(device => device.kind === 'videoinput')

    // 设置默认设备
    if (videoDevices.value.length > 0) {
      selectedDeviceId.value = videoDevices.value[0].deviceId
    }
  }
  catch (err) {
    console.error('获取摄像头设备失败:', err)
    ElMessage.error('获取摄像头设备失败')
  }
}

// 开始摄像头预览
async function startCamera() {
  if (!selectedDeviceId.value) {
    ElMessage.warning('请选择摄像头设备')
    return
  }

  try {
    // 停止现有的流
    if (videoStream.value) {
      videoStream.value.getTracks().forEach(track => track.stop())
    }

    // 获取新的流
    const constraints = {
      video: { deviceId: selectedDeviceId.value ? { exact: selectedDeviceId.value } : undefined }
    }

    videoStream.value = await navigator.mediaDevices.getUserMedia(constraints)

    if (videoElement.value) {
      videoElement.value.srcObject = videoStream.value
    }
  }
  catch (err) {
    console.error('启动摄像头失败:', err)
    ElMessage.error('启动摄像头失败: ' + (err as Error).message)
  }
}

// 停止摄像头
function stopCamera() {
  if (videoStream.value) {
    videoStream.value.getTracks().forEach(track => track.stop())
    videoStream.value = null
  }

  if (videoElement.value) {
    videoElement.value.srcObject = null
  }
}

// 开始捕获视频帧
function startCapture() {
  if (!videoStream.value) {
    ElMessage.warning('请先启动摄像头')
    return
  }

  isCapturing.value = true
  ElMessage.success(`开始以每秒${frameRate.value}帧的速率捕获视频帧...`)

  // 使用配置的帧率
  captureInterval.value = window.setInterval(() => {
    captureFrame()
  }, frameInterval.value)
}

// 停止捕获
function stopCapture() {
  isCapturing.value = false
  if (captureInterval.value) {
    clearInterval(captureInterval.value)
    captureInterval.value = null
  }
  ElMessage.info('停止捕获视频帧')
}

// 捕获单帧并转换为base64
function captureFrame() {
  if (!videoElement.value || !canvasElement.value)
    return

  const video = videoElement.value
  const canvas = canvasElement.value
  const ctx = canvas.getContext('2d')

  if (!ctx)
    return

  // 设置canvas尺寸与视频一致
  canvas.width = video.videoWidth
  canvas.height = video.videoHeight

  // 绘制当前视频帧到canvas
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height)

  // 转换为base64 PNG
  const base64Data = canvas.toDataURL('image/png')

  // 发送到后端
  sendBase64Data(base64Data)
}

// 手动发送一帧
function sendManualFrame() {
  if (!videoStream.value) {
    ElMessage.warning('请先启动摄像头')
    return
  }

  captureFrame()
  ElMessage.success('手动发送一帧成功')
}

// 发送base64数据到后端
function sendBase64Data(base64Data: string) {
  if (!wsClient || !isConnected.value) {
    ElMessage.error('WebSocket未连接')
    return
  }

  // 发送base64数据 (去掉data:image/png;base64,前缀)
  const base64Content = base64Data.split(',')[1]
  const msg: msgbody = {
    type: 'frame_data',
    frame: base64Content, // 只发送base64内容，不包含前缀
    timestamp: new Date().toISOString(), // ISO 8601格式的时间戳
    config: {
      confidence: confidence.value,
      iou_threshold: iouThreshold.value
    }
  }
  wsClient.send(JSON.stringify(msg))
  console.log('发送消息', msg)
}

// 在视频预览上实时绘制检测框
function drawDetectionsOnVideo(detections: Detection[]) {
  if (!videoElement.value || !overlayCanvas.value)
    return

  const video = videoElement.value
  const canvas = overlayCanvas.value
  const ctx = canvas.getContext('2d')

  if (!ctx)
    return

  // 设置canvas尺寸与视频一致
  canvas.width = video.videoWidth || video.clientWidth
  canvas.height = video.videoHeight || video.clientHeight

  // 清除之前的绘制
  ctx.clearRect(0, 0, canvas.width, canvas.height)

  // 绘制每个检测框
  detections.forEach((detection) => {
    const { bbox, class_name, confidence } = detection
    const { x1, y1, x2, y2 } = bbox

    // 计算缩放比例
    const scaleX = canvas.width / video.videoWidth
    const scaleY = canvas.height / video.videoHeight

    // 绘制边界框
    ctx.strokeStyle = '#ff0000' // 红色边框
    ctx.lineWidth = 2
    ctx.strokeRect(x1 * scaleX, y1 * scaleY, (x2 - x1) * scaleX, (y2 - y1) * scaleY)

    // 绘制标签背景
    const label = `${class_name} ${(confidence * 100).toFixed(1)}%`
    ctx.font = '12px Arial'
    const textMetrics = ctx.measureText(label)
    ctx.fillStyle = '#ff0000'
    ctx.fillRect(x1 * scaleX, y1 * scaleY - 16, textMetrics.width + 4, 16)

    // 绘制标签文字
    ctx.fillStyle = '#ffffff'
    ctx.fillText(label, x1 * scaleX + 2, y1 * scaleY - 4)
  })
}

function handleConnect() {
  if (wsClient)
    return
  ElMessage.info('正在连接...')
  wsClient = new WebSocketClient(url.value, {
    onOpen: () => {
      isConnected.value = true
      ElMessage.success('连接成功')
    },
    onMessage: async (data) => {
      try {
        // 尝试解析JSON数据
        const jsonData = JSON.parse(data as string)
        console.log('收到消息:', jsonData)
        // 检查是否为检测结果
        if (jsonData.type === 'detection_result') {
          const detectionResult = jsonData as DetectionResult

          // 在视频预览上实时绘制检测框
          drawDetectionsOnVideo(detectionResult.detections)
        }
        // 检查是否为连接建立消息（检测失败）
        else if (jsonData.type === 'connection_established') {
          // 显示为检测失败
          ElMessage.error('检测失败')
        }
        else {
          // 非检测结果消息按原样处理
          ElMessage.info(String(data))
        }
      }
      catch (e) {
        // 如果不是JSON数据，按原样处理
        ElMessage.info(String(data))
      }
    },
    onClose: () => {
      isConnected.value = false
      ElMessage.warning('连接已关闭')
      wsClient = null
    },
    onError: () => {
      ElMessage.error('连接出错')
    },
  })
  wsClient.connect()
}

function handleDisconnect() {
  // 停止捕获和摄像头
  stopCapture()
  stopCamera()

  wsClient?.close()
  wsClient = null
}

// 组件挂载时获取设备列表
onMounted(() => {
  getVideoDevices()
})

// 组件卸载时清理资源
onUnmounted(() => {
  stopCapture()
  stopCamera()
  handleDisconnect()
})
</script>

<template>
  <div class="min-h-screen bg-base-100 text-base-content flex flex-col">
    <!-- Hero：实时目标检测标题 -->
    <section class="pt-20 pb-12 flex items-center justify-center">
      <div class="max-w-4xl w-full px-4 text-center space-y-6">
        <RevealMotion :delay="0.1">
          <h1 class="text-4xl md:text-5xl font-extrabold tracking-tight from-primary to-secondary">
            实时目标检测
          </h1>
        </RevealMotion>

        <RevealMotion :delay="0.2">
          <p class="text-lg md:text-xl opacity-80 max-w-2xl mx-auto">
            通过摄像头实时捕获视频帧并发送到后端进行目标检测
          </p>
        </RevealMotion>
      </div>
    </section>

    <!-- 检测区域 -->
    <section class="py-6 flex-1">
      <div class="max-w-6xl mx-auto px-4">
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Left Column - Controls -->
          <div class="lg:col-span-1">
            <RevealMotion :delay="0.3">
              <div class="card bg-base-100 shadow-lg rounded-2xl mb-6 border border-base-200">
                <div class="card-body p-6">
                  <RevealMotion :delay="0.35">
                    <h2 class="card-title text-2xl mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      控制面板
                    </h2>
                  </RevealMotion>

                  <!-- Connection Status -->
                  <RevealMotion :delay="0.4">
                    <div class="flex items-center gap-2 mb-4">
                      <div class="badge badge-xs" :class="isConnected ? 'badge-success' : 'badge-error'">
                        {{ isConnected ? '已连接' : '未连接' }}
                      </div>
                    </div>
                  </RevealMotion>

                  <!-- Connection Controls -->
                  <RevealMotion :delay="0.45">
                    <div class="flex flex-wrap gap-2 mb-5">
                      <button class="btn btn-primary btn-lg flex-1" :disabled="isConnected" @click="handleConnect">
                        连接服务器
                      </button>
                      <button class="btn btn-error btn-lg flex-1" :disabled="!isConnected" @click="handleDisconnect">
                        断开连接
                      </button>
                    </div>
                  </RevealMotion>

                  <!-- Device Selection -->
                  <RevealMotion :delay="0.5">
                    <div class="form-control mb-4">
                      <label class="label">
                        <span class="label-text font-medium">选择摄像头设备</span>
                      </label>
                      <select v-model="selectedDeviceId" class="select select-bordered w-full" :disabled="isCapturing">
                        <option disabled value="">
                          请选择设备
                        </option>
                        <option v-for="device in videoDevices" :key="device.deviceId" :value="device.deviceId">
                          {{ device.label || `摄像头 ${device.deviceId.slice(0, 5)}` }}
                        </option>
                      </select>
                    </div>
                  </RevealMotion>

                  <!-- Detection Configuration -->
                  <RevealMotion :delay="0.55">
                    <div class="form-control mb-4">
                      <label class="label">
                        <span class="label-text font-medium">置信度 ({{ confidenceFormatted }})</span>
                      </label>
                      <input v-model.number="confidence" type="range" min="0.01" max="1" step="0.01"
                        class="range range-primary">
                      <div class="text-xs text-warning mt-1">
                        置信度太高可能无结果
                      </div>
                    </div>
                  </RevealMotion>

                  <RevealMotion :delay="0.6">
                    <div class="form-control mb-4">
                      <label class="label">
                        <span class="label-text font-medium">IoU 阈值 ({{ iouThresholdFormatted }})</span>
                      </label>
                      <input v-model.number="iouThreshold" type="range" min="0.01" max="1" step="0.01"
                        class="range range-primary">
                    </div>
                  </RevealMotion>

                  <RevealMotion :delay="0.625">
                    <div class="form-control mb-4">
                      <label class="label">
                        <span class="label-text font-medium">帧率 ({{ frameRateFormatted }} FPS)</span>
                      </label>
                      <input v-model.number="frameRate" type="range" min="1" max="30" step="1"
                        class="range range-primary" :disabled="isCapturing">
                      <div class="text-xs text-info mt-1">
                        帧率越高，检测频率越快，但可能增加网络负载
                      </div>
                    </div>
                  </RevealMotion>

                  <!-- Camera Controls -->
                  <RevealMotion :delay="0.65">
                    <div class="grid grid-cols-2 gap-2 mb-4">
                      <button class="btn btn-secondary btn-lg" :disabled="!selectedDeviceId || isCapturing"
                        @click="startCamera">
                        <el-icon class="mr-1">
                          <VideoCamera />
                        </el-icon>
                        启动
                      </button>
                      <button class="btn btn-warning btn-lg" :disabled="!videoStream" @click="stopCamera">
                        <el-icon class="mr-1">
                          <VideoPause />
                        </el-icon>
                        停止
                      </button>
                      <button v-if="!isCapturing" class="btn btn-success btn-lg col-span-2"
                        :disabled="!videoStream || !isConnected" @click="startCapture">
                        <el-icon class="mr-1">
                          <VideoPlay />
                        </el-icon>
                        开始检测
                      </button>
                      <button v-else class="btn btn-error btn-lg col-span-2" @click="stopCapture">
                        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24"
                          stroke="currentColor">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                        </svg>
                        停止检测
                      </button>
                    </div>
                  </RevealMotion>

                  <!-- Status Indicators -->
                  <RevealMotion :delay="0.7">
                    <div class="flex justify-between">
                      <div class="flex items-center gap-1">
                        <div class="badge badge-xs" :class="videoStream ? 'badge-success' : 'badge-neutral'" />
                        <span>摄像头</span>
                      </div>
                      <div class="flex items-center gap-1">
                        <div class="badge badge-xs" :class="isCapturing ? 'badge-success' : 'badge-neutral'" />
                        <span>捕获中</span>
                      </div>
                      <div class="flex items-center gap-1">
                        <div class="badge badge-xs" :class="isConnected ? 'badge-success' : 'badge-neutral'" />
                        <span>连接</span>
                      </div>
                    </div>
                  </RevealMotion>
                </div>
              </div>
            </RevealMotion>

            <!-- Info Card -->
            <RevealMotion :delay="0.75">
              <div class="card bg-base-100 shadow-lg rounded-2xl border border-base-200">
                <div class="card-body p-6">
                  <RevealMotion :delay="0.8">
                    <h2 class="card-title text-2xl mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      信息
                    </h2>
                  </RevealMotion>
                  <RevealMotion :delay="0.85">
                    <div class="text-base-content/70 space-y-2">
                      <p>• 可配置的帧率 (1-30 FPS)</p>
                      <p>• 图像将被转换为PNG格式发送</p>
                      <p>• 后端会返回目标检测结果</p>
                      <p>• 置信度越高，检测结果越严格，但可能无结果</p>
                      <p>• 请确保网络连接稳定</p>
                    </div>
                  </RevealMotion>
                </div>
              </div>
            </RevealMotion>
          </div>

          <!-- Right Column - Preview -->
          <div class="lg:col-span-2">
            <RevealMotion :delay="0.9">
              <div class="card bg-base-100 shadow-lg rounded-2xl border border-base-200">
                <div class="card-body p-6">
                  <RevealMotion :delay="0.95">
                    <h2 class="card-title text-2xl mb-4">
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24"
                        stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                      视频预览
                      <!-- Manual Capture Button -->
                      <button class="btn btn-primary ml-auto" :disabled="!videoStream || !isConnected"
                        @click="sendManualFrame">
                        <el-icon class="mr-1">
                          <VideoCamera />
                        </el-icon>
                        手动发送一帧
                      </button>
                    </h2>
                  </RevealMotion>

                  <RevealMotion :delay="1.0">
                    <div
                      class="mt-3 bg-base-200 rounded-xl overflow-hidden flex items-center justify-center aspect-video relative">
                      <video ref="videoElement" autoplay muted playsinline class="w-full h-full object-contain" />
                      <canvas ref="overlayCanvas" class="absolute inset-0 w-full h-full pointer-events-none" />
                      <div v-if="!videoStream"
                        class="absolute inset-0 flex items-center justify-center text-base-content/50">
                        <div class="text-center">
                          <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mx-auto mb-2 opacity-50" fill="none"
                            viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                              d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                          </svg>
                          <p class="text-sm">
                            请启动摄像头查看预览
                          </p>
                        </div>
                      </div>
                      <div v-if="isCapturing" class="absolute top-2 right-2 badge badge-success badge-sm animate-pulse">
                        捕获中
                      </div>
                    </div>
                  </RevealMotion>
                </div>
              </div>
            </RevealMotion>
          </div>
        </div>
      </div>
    </section>

    <!-- Hidden Canvas for Image Conversion -->
    <canvas ref="canvasElement" class="hidden" />
  </div>
</template>

<style scoped>
/* 保持干净的滚动体验 */
html,
body {
  scroll-behavior: smooth;
}

.card {
  border: 1px solid hsl(var(--b3));
}

/* 滚动条样式 */
.overflow-y-auto {
  scrollbar-width: thin;
  scrollbar-color: hsl(var(--b3)) transparent;
}

.overflow-y-auto::-webkit-scrollbar {
  width: 6px;
}

.overflow-y-auto::-webkit-scrollbar-track {
  background: transparent;
}

.overflow-y-auto::-webkit-scrollbar-thumb {
  background-color: hsl(var(--b3));
  border-radius: 3px;
}

/* 动画效果 */
.animate-pulse {
  animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {

  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: .5;
  }
}
</style>
