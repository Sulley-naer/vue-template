<script setup lang="ts">
import { Connection, VideoCamera, VideoPause, VideoPlay } from '@element-plus/icons-vue'
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import WebSocketClient from '@/api/websocket/WebSocket'

const url = ref('ws/detection/') // 默认演示地址
const inputMsg = ref('')
const messages = ref<{ type: 'sent' | 'recv', text: string, image?: string }[]>([])
const isConnected = ref(false)
const statusMsg = ref('')

// 摄像头相关
const videoDevices = ref<MediaDeviceInfo[]>([])
const selectedDeviceId = ref('')
const videoStream = ref<MediaStream | null>(null)
const videoElement = ref<HTMLVideoElement | null>(null)
const canvasElement = ref<HTMLCanvasElement | null>(null)
const isCapturing = ref(false)
const captureInterval = ref<number | null>(null)

// 聊天滚动区域引用
const chatContainer = ref<HTMLDivElement | null>(null)

let wsClient: WebSocketClient | null = null

interface msgbody {
  type: 'frame_data'
  frame: Base64URLString
}

// 检测结果数据结构
interface Detection {
  id: number
  class_id: number
  class_name: string
  confidence: number
  bbox: {
    x1: number
    y1: number
    x2: number
    y2: number
  }
}

interface DetectionResult {
  type: 'detection_result'
  detections: Detection[]
  processing_time: number
  timestamp: string | null
}

// 保存最后一次发送的base64数据
const lastSentBase64 = ref<string>('')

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
    statusMsg.value = '获取摄像头设备失败'
  }
}

// 开始摄像头预览
async function startCamera() {
  if (!selectedDeviceId.value) {
    statusMsg.value = '请选择摄像头设备'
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
    statusMsg.value = '启动摄像头失败: ' + (err as Error).message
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
    statusMsg.value = '请先启动摄像头'
    return
  }

  isCapturing.value = true
  statusMsg.value = '开始捕获视频帧...'

  // 每秒3帧 (约333毫秒一帧)
  captureInterval.value = window.setInterval(() => {
    captureFrame()
  }, 333)
}

// 停止捕获
function stopCapture() {
  isCapturing.value = false
  if (captureInterval.value) {
    clearInterval(captureInterval.value)
    captureInterval.value = null
  }
  statusMsg.value = '停止捕获视频帧'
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

  // 转换为base64
  const base64Data = canvas.toDataURL('image/jpeg', 0.8)

  // 发送到后端
  sendBase64Data(base64Data)
}

// 手动发送一帧
function sendManualFrame() {
  if (!videoStream.value) {
    statusMsg.value = '请先启动摄像头'
    return
  }

  captureFrame()
  statusMsg.value = '手动发送一帧成功'
}

// 发送base64数据到后端
function sendBase64Data(base64Data: string) {
  if (!wsClient || !isConnected.value) {
    statusMsg.value = 'WebSocket未连接'
    return
  }

  // 保存发送的base64数据用于后续的检测结果可视化
  lastSentBase64.value = base64Data

  // 发送base64数据 (去掉data:image/jpeg;base64,前缀)
  const base64Content = base64Data.split(',')[1]
  const msg: msgbody = {
    type: 'frame_data',
    frame: base64Content
  }
  wsClient.send(JSON.stringify(msg))
  messages.value.push({ type: 'sent', text: `[Base64图片数据] 长度: ${base64Data.length}` })
  scrollToBottom()
  console.log(msg)
}

// 处理检测结果，在图像上绘制边界框
function drawDetectionsOnImage(base64Image: string, detections: Detection[]): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      // 创建一个临时canvas来绘制带边界框的图像
      const tempCanvas = document.createElement('canvas')
      const ctx = tempCanvas.getContext('2d')

      if (!ctx) {
        resolve(base64Image) // 如果无法获取context，返回原始图像
        return
      }

      // 设置canvas尺寸与原图一致
      tempCanvas.width = img.width
      tempCanvas.height = img.height

      // 绘制原始图像
      ctx.drawImage(img, 0, 0)

      // 绘制每个检测框
      detections.forEach((detection) => {
        const { bbox, class_name, confidence } = detection
        const { x1, y1, x2, y2 } = bbox

        // 绘制边界框
        ctx.strokeStyle = '#ff0000' // 红色边框
        ctx.lineWidth = 2
        ctx.strokeRect(x1, y1, x2 - x1, y2 - y1)

        // 绘制标签背景
        const label = `${class_name} ${(confidence * 100).toFixed(1)}%`
        ctx.font = '12px Arial'
        const textMetrics = ctx.measureText(label)
        ctx.fillStyle = '#ff0000'
        ctx.fillRect(x1, y1 - 16, textMetrics.width + 4, 16)

        // 绘制标签文字
        ctx.fillStyle = '#ffffff'
        ctx.fillText(label, x1 + 2, y1 - 4)
      })

      // 将绘制后的图像转换为base64
      resolve(tempCanvas.toDataURL('image/jpeg', 0.8))
    }

    img.onerror = () => {
      resolve(base64Image) // 如果图像加载失败，返回原始图像
    }

    img.src = base64Image
  })
}

// 滚动到底部
function scrollToBottom() {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight
    }
  })
}

function handleConnect() {
  if (wsClient)
    return
  statusMsg.value = '正在连接...'
  wsClient = new WebSocketClient(url.value, {
    onOpen: () => {
      isConnected.value = true
      statusMsg.value = '连接成功'
    },
    onMessage: async (data) => {
      try {
        // 尝试解析JSON数据
        const jsonData = JSON.parse(data)

        // 检查是否为检测结果
        if (jsonData.type === 'detection_result') {
          const detectionResult = jsonData as DetectionResult

          // 使用最后一次发送的图像数据绘制检测结果
          if (lastSentBase64.value) {
            const imageWithDetections = await drawDetectionsOnImage(
              lastSentBase64.value,
              detectionResult.detections
            )

            // 添加到消息列表中，包含图像数据
            messages.value.push({
              type: 'recv',
              text: `[检测结果] 发现 ${detectionResult.detections.length} 个目标`,
              image: imageWithDetections
            })
          }
          else {
            // 如果没有图像数据，只显示检测结果信息
            messages.value.push({
              type: 'recv',
              text: `[检测结果] 发现 ${detectionResult.detections.length} 个目标: ${detectionResult.detections.map(d => d.class_name).join(', ')}`
            })
          }
        }
        // 检查是否为连接建立消息（检测失败）
        else if (jsonData.type === 'connection_established') {
          // 显示为检测失败
          messages.value.push({
            type: 'recv',
            text: '检测失败'
          })
        }
        else {
          // 非检测结果消息按原样处理
          messages.value.push({ type: 'recv', text: String(data) })
        }

        // 滚动到底部
        scrollToBottom()
      }
      catch (e) {
        // 如果不是JSON数据，按原样处理
        messages.value.push({ type: 'recv', text: String(data) })
        // 滚动到底部
        scrollToBottom()
      }
    },
    onClose: () => {
      isConnected.value = false
      statusMsg.value = '连接已关闭'
      wsClient = null
    },
    onError: () => {
      statusMsg.value = '连接出错'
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

function handleSend() {
  if (!wsClient || !isConnected.value)
    return
  wsClient.send(inputMsg.value)
  messages.value.push({ type: 'sent', text: inputMsg.value })
  inputMsg.value = ''
  scrollToBottom()
}

// 监听消息变化，自动滚动到底部
watch(messages, () => {
  scrollToBottom()
})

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
  <div class="min-h-screen w-full bg-base-100 p-4">
    <div class="max-w-6xl mx-auto">
      <!-- Header -->
      <div class="text-center mb-6">
        <div class="flex justify-center mb-3" />
        <h1 class="text-2xl font-bold tracking-tight text-base-content">
          目标检测演示
        </h1>
        <p class="text-base-content/70 text-sm mt-1">
          通过摄像头实时捕获视频帧并发送到后端进行目标检测
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left Column - Controls -->
        <div class="lg:col-span-1">
          <div class="card bg-base-100 shadow-lg rounded-xl">
            <div class="card-body p-5">
              <h2 class="card-title text-lg">
                <span class="badge badge-primary badge-sm">控制面板</span>
              </h2>

              <!-- Connection Status -->
              <div class="flex items-center gap-2 mb-4">
                <div class="badge badge-xs" :class="isConnected ? 'badge-success' : 'badge-error'">
                  {{ isConnected ? '已连接' : '未连接' }}
                </div>
                <span v-if="statusMsg" class="text-xs">{{ statusMsg }}</span>
              </div>

              <!-- Connection Controls -->
              <div class="flex flex-wrap gap-2 mb-5">
                <button class="btn btn-primary btn-sm flex-1" :disabled="isConnected" @click="handleConnect">
                  连接服务器
                </button>
                <button class="btn btn-outline btn-error btn-sm flex-1" :disabled="!isConnected"
                  @click="handleDisconnect">
                  断开连接
                </button>
              </div>

              <!-- Device Selection -->
              <div class="form-control mb-4">
                <label class="label p-0 pb-1">
                  <span class="label-text text-xs">选择摄像头设备</span>
                </label>
                <select v-model="selectedDeviceId" class="select select-bordered select-sm w-full"
                  :disabled="isCapturing">
                  <option disabled value="">
                    请选择设备
                  </option>
                  <option v-for="device in videoDevices" :key="device.deviceId" :value="device.deviceId">
                    {{ device.label || `摄像头 ${device.deviceId.slice(0, 5)}` }}
                  </option>
                </select>
              </div>

              <!-- Camera Controls -->
              <div class="grid grid-cols-2 gap-2 mb-4">
                <button class="btn btn-secondary btn-sm" :disabled="!selectedDeviceId || isCapturing"
                  @click="startCamera">
                  <el-icon class="mr-1 text-xs">
                    <VideoCamera />
                  </el-icon>
                  启动
                </button>
                <button class="btn btn-warning btn-sm" :disabled="!videoStream" @click="stopCamera">
                  <el-icon class="mr-1 text-xs">
                    <VideoPause />
                  </el-icon>
                  停止
                </button>
                <button v-if="!isCapturing" class="btn btn-success btn-sm col-span-2"
                  :disabled="!videoStream || !isConnected" @click="startCapture">
                  <el-icon class="mr-1 text-xs">
                    <VideoPlay />
                  </el-icon>
                  开始检测
                </button>
                <button v-else class="btn btn-error btn-sm col-span-2" @click="stopCapture">
                  <el-icon class="mr-1 text-xs">
                    <Stop />
                  </el-icon>
                  停止检测
                </button>
              </div>

              <!-- Status Indicators -->
              <div class="flex justify-between text-xs">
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
            </div>
          </div>

          <!-- Info Card -->
          <div class="card bg-base-100 shadow-lg rounded-xl mt-6">
            <div class="card-body p-5">
              <h2 class="card-title text-lg">
                <span class="badge badge-secondary badge-sm">信息</span>
              </h2>
              <div class="text-xs text-base-content/70 space-y-2">
                <p>• 摄像头以每秒3帧的频率发送图像</p>
                <p>• 图像将被转换为Base64格式发送</p>
                <p>• 后端会返回目标检测结果</p>
                <p>• 请确保网络连接稳定</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column - Preview and Results -->
        <div class="lg:col-span-2 space-y-6">
          <!-- Video Preview -->
          <div class="card bg-base-100 shadow-lg rounded-xl">
            <div class="card-body p-5">
              <h2 class="card-title text-lg">
                <span class="badge badge-accent badge-sm">视频预览</span>
                <!-- Manual Capture Button -->
                <button class="btn btn-sm btn-outline btn-primary ml-auto" :disabled="!videoStream || !isConnected"
                  @click="sendManualFrame">
                  <el-icon class="mr-1 text-xs">
                    <VideoCamera />
                  </el-icon>
                  手动发送一帧
                </button>
              </h2>

              <div
                class="mt-3 bg-base-300 rounded-lg overflow-hidden flex items-center justify-center aspect-video relative">
                <video ref="videoElement" autoplay muted playsinline class="w-full h-full object-contain" />
                <div v-if="!videoStream" class="absolute inset-0 flex items-center justify-center text-base-content/50">
                  <div class="text-center">
                    <div class="text-4xl mb-2">
                      📹
                    </div>
                    <p class="text-sm">
                      请启动摄像头查看预览
                    </p>
                  </div>
                </div>
                <div v-if="isCapturing" class="absolute top-2 right-2 badge badge-success badge-sm animate-pulse">
                  捕获中
                </div>
              </div>
            </div>
          </div>

          <!-- Results -->
          <div class="card bg-base-100 shadow-lg rounded-xl">
            <div class="card-body p-5">
              <h2 class="card-title text-lg">
                <span class="badge badge-secondary badge-sm">检测结果</span>
                <div v-if="messages.length > 0" class="badge badge-outline badge-xs ml-auto">
                  {{ messages.length }} 条消息
                </div>
              </h2>

              <div class="mt-3 h-64 overflow-y-auto bg-base-200 rounded-lg p-4">
                <div v-if="messages.length === 0"
                  class="text-base-content/50 text-center h-full flex items-center justify-center">
                  <div>
                    <div class="text-4xl mb-2">
                      📭
                    </div>
                    <p class="text-sm">
                      暂无检测结果
                    </p>
                  </div>
                </div>
                <div v-else class="space-y-3">
                  <div v-for="(msg, idx) in messages.slice().reverse()" :key="idx" class="chat"
                    :class="msg.type === 'sent' ? 'chat-end' : 'chat-start'">
                    <div class="chat-image avatar">
                      <div class="w-8 rounded-full">
                        <div class="bg-base-300 w-8 h-8 rounded-full flex items-center justify-center">
                          <span v-if="msg.type === 'sent'" class="text-primary text-xs">📤</span>
                          <span v-else class="text-secondary text-xs">📥</span>
                        </div>
                      </div>
                    </div>
                    <div class="chat-header mb-1">
                      <time class="text-xs opacity-50">{{ new Date().toLocaleTimeString() }}</time>
                    </div>
                    <div class="chat-bubble text-xs max-w-xs"
                      :class="msg.type === 'sent' ? 'chat-bubble-primary' : 'chat-bubble-secondary'">
                      <!-- 检测结果图像 -->
                      <div v-if="msg.image" class="mt-2">
                        <img :src="msg.image" alt="检测结果" class="max-w-full h-auto rounded">
                      </div>
                      <!-- 文本消息 -->
                      <div v-else>
                        {{ msg.text }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Hidden Canvas for Image Conversion -->
    <canvas ref="canvasElement" class="hidden" />
  </div>
</template>

<style scoped>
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

/* 聊天消息样式优化 */
.chat-bubble {
  word-break: break-word;
  white-space: pre-wrap;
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
