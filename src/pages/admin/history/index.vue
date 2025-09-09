<script setup lang="ts">
import { ref } from 'vue'
import { Motion } from 'motion-v'
import { Refresh, Edit, Delete, DataLine } from '@element-plus/icons-vue'

// 假数据
const detectionRecords = ref([
  {
    id: 1,
    user_name: 'admin1',
    detection_type: 'image',
    created_at: '2025-09-08 15:50:51',
    original_file: '/uploads/images/detection_1.png',
    result_image: '/detection_results/result_1.png',
    confidence: 0.85,
    user_feedback: '反馈1',
  },
  {
    id: 2,
    user_name: 'admin2',
    detection_type: 'video',
    created_at: '2025-09-08 15:53:01',
    original_file: '/uploads/images/detection_2.png',
    result_image: '/detection_results/result_2.png',
    confidence: 0.92,
    user_feedback: '反馈2',
  },
  // 更多假数据...
])

// 动画配置
const cardVariants = {
  initial: { opacity: 0, y: 30, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  whileHover: { scale: 1.05, y: -5, transition: { duration: 0.2, ease: ['easeOut'] } },
  transition: { duration: 0.4, ease: ['easeOut'] }
}

const loading = ref(false)

// 弹窗状态
const showModal = ref(false)
const modalData = ref<any>(null) // 用来存储弹窗数据

// 模拟刷新操作
const fetchDetectionRecords = () => {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 1000)
}

// 查看详情
const viewDetails = (record: any) => {
  console.log(record);

  modalData.value = record
  showModal.value = true
}

// 编辑记录
const editRecord = (id: number) => {
  console.log('编辑记录 ID:', id)
}

// 删除记录
const deleteRecord = (id: number) => {
  console.log('删除记录 ID:', id)
}
</script>

<template>
  <div class="dashboard">
    <!-- 仪表板页面 -->
    <Motion :initial="cardVariants.initial" :animate="cardVariants.animate" :whileHover="cardVariants.whileHover as any"
      :transition="{ ...cardVariants.transition, delay: 0.3 } as any">
      <el-card class="mb-6">
        <template #header>
          <div class="flex items-center justify-between">
            <span class="text-lg font-medium">检测记录</span>
            <Motion :initial="{ scale: 0.8, opacity: 0 }" :animate="{ scale: 1, opacity: 1 }"
              :whileHover="{ scale: 1.05 }" :transition="{ duration: 0.3, delay: 0.5 }">
              <el-button type="primary" :icon="Refresh" :loading="loading" circle @click="fetchDetectionRecords" />
            </Motion>
          </div>
        </template>

        <!-- 统计卡片 -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <!-- 总用户数 -->
          <Motion :initial="cardVariants.initial" :animate="cardVariants.animate"
            :whileHover="cardVariants.whileHover as any" :transition="{ ...cardVariants.transition, delay: 0.4 } as any"
            class="bg-blue-50 p-6 rounded-lg cursor-pointer">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-blue-600 text-sm font-medium">总用户数</p>
                <p class="text-2xl font-bold text-blue-900">1,234</p>
              </div>
            </div>
          </Motion>

          <!-- 今日订单 -->
          <Motion :initial="cardVariants.initial" :animate="cardVariants.animate"
            :whileHover="cardVariants.whileHover as any" :transition="{ ...cardVariants.transition, delay: 0.5 } as any"
            class="bg-green-50 p-6 rounded-lg cursor-pointer">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-green-600 text-sm font-medium">今日订单</p>
                <p class="text-2xl font-bold text-green-900">567</p>
              </div>
            </div>
          </Motion>

          <!-- 总收入 -->
          <Motion :initial="cardVariants.initial" :animate="cardVariants.animate"
            :whileHover="cardVariants.whileHover as any" :transition="{ ...cardVariants.transition, delay: 0.6 } as any"
            class="bg-yellow-50 p-6 rounded-lg cursor-pointer">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-yellow-600 text-sm font-medium">总收入</p>
                <p class="text-2xl font-bold text-yellow-900">¥89,012</p>
              </div>
            </div>
          </Motion>

          <!-- 活跃用户 -->
          <Motion :initial="cardVariants.initial" :animate="cardVariants.animate"
            :whileHover="cardVariants.whileHover as any" :transition="{ ...cardVariants.transition, delay: 0.7 } as any"
            class="bg-purple-50 p-6 rounded-lg cursor-pointer">
            <div class="flex items-center justify-between">
              <div>
                <p class="text-purple-600 text-sm font-medium">活跃用户</p>
                <p class="text-2xl font-bold text-purple-900">345</p>
              </div>
            </div>
          </Motion>
        </div>
      </el-card>
    </Motion>

    <!-- 检测记录表格 -->
    <Motion :initial="cardVariants.initial" :animate="cardVariants.animate" :whileHover="cardVariants.whileHover as any"
      :transition="{ ...cardVariants.transition, delay: 0.3 } as any">
      <el-card class="mb-6">
        <el-table :data="detectionRecords" border>
          <el-table-column label="ID" prop="id" width="80" />
          <el-table-column label="用户名" prop="user_name" />
          <el-table-column label="检测类型" prop="detection_type" />
          <el-table-column label="创建时间" prop="created_at" />
          <el-table-column label="置信度" prop="confidence" />
          <el-table-column label="操作" width="180">
            <template #default="{ row }">
              <el-button type="text" size="small" @click="viewDetails(row)" :icon="DataLine" />
              <el-button type="text" size="small" @click="editRecord(row.id)" :icon="Edit" />
              <el-button type="text" size="small" @click="deleteRecord(row.id)" :icon="Delete" />
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </Motion>

    <!-- 查看详情弹窗 -->
    <el-dialog v-model="showModal" title="查看详情" width="60%">
      <div v-if="modalData">
        <p><strong>用户名:</strong> {{ modalData.user_name }}</p>
        <p><strong>检测类型:</strong> {{ modalData.detection_type }}</p>
        <p><strong>创建时间:</strong> {{ modalData.created_at }}</p>
        <p><strong>置信度:</strong> {{ modalData.confidence }}</p>
        <p><strong>用户反馈:</strong> {{ modalData.user_feedback }}</p>
        <div v-if="modalData.original_file">
          <p><strong>原始文件:</strong></p>
          <img :src="modalData.original_file" alt="原始文件" class="max-w-full max-h-96 object-contain" />
        </div>
        <div v-if="modalData.result_image">
          <p><strong>结果图片:</strong></p>
          <img :src="modalData.result_image" alt="结果图片" class="max-w-full max-h-96 object-contain" />
        </div>
      </div>
      <template #footer>
        <el-button @click="showModal = false">关闭</el-button>
      </template>
    </el-dialog>

  </div>
</template>

<style scoped>
.dashboard {
  width: 100%;
}

.el-card {
  border-radius: 12px;
  border: none;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.el-card:hover {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
}

.max-w-full {
  max-width: 100%;
}

.max-h-96 {
  max-height: 24rem;
}
</style>
