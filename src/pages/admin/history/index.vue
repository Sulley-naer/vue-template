<script setup lang="ts">
import type { DetectionRecord, Pagination } from '@/types/factory' // 导入类型
import { DataLine, Delete, Edit, Grid, Refresh } from '@element-plus/icons-vue'
import { Motion } from 'motion-v'
import { computed, onMounted, ref } from 'vue'
import { deleteDetectionRecord, getDetectionRecords } from '@/api/admin/history' // 导入真实接口请求
import serverConfig from '@/configs'

// 数据
const detectionRecords = ref<DetectionRecord[]>([]) // 用来存储检测记录
const pagination = ref<Pagination>({
  current_page: 1,
  page_size: 10,
  total_pages: 1,
  total_count: 0,
  has_next: true,
  has_previous: false,
}) // 用来存储分页信息

const loading = ref(false)
const showModal = ref(false)
const modalData = ref<any>(null) // 用来存储弹窗数据

// 动画配置
const cardVariants = {
  initial: { opacity: 0, y: 30, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  transition: { duration: 0.4, ease: ['easeOut'] },
}

const statsCardVariants = {
  initial: { opacity: 0, y: 40, scale: 0.9 },
  animate: { opacity: 1, y: 0, scale: 1 },
  whileHover: {
    scale: 1.05,
    y: -8,
    transition: { duration: 0.3, ease: ['easeOut'] },
  },
  transition: { duration: 0.5, ease: ['easeOut'] },
}

// 统计信息计算
const stats = computed(() => ({
  total: detectionRecords.value.length,
  imageCount: detectionRecords.value.filter(record => record.detection_type === 'image').length,
  videoCount: detectionRecords.value.filter(record => record.detection_type === 'video').length,
  withFeedback: detectionRecords.value.filter(record => record.user_feedback).length,
}))

// 获取检测记录列表
async function fetchDetectionRecords(page: number = 1) {
  loading.value = true
  try {
    const params = {
      detection_type: 'image', // 按需筛选
      start_date: '', // 可根据需要设置日期筛选
      end_date: '', // 可根据需要设置日期筛选
      page, // 当前页码
      page_size: pagination.value.page_size, // 每页记录数
    }

    const response = await getDetectionRecords(params)
    detectionRecords.value = response.data.records // 设置检测记录
    pagination.value = response.data.pagination // 更新分页信息
  }
  catch (error) {
    console.error('获取检测记录失败', error)
  }
  finally {
    loading.value = false
  }
}

// 查看详情
function viewDetails(record: DetectionRecord) {
  modalData.value = record
  showModal.value = true
}

// 编辑记录
function editRecord(id: number) {
  console.log('编辑记录 ID:', id)
}

// 删除记录
async function deleteRecord(id: string) {
  try {
    await deleteDetectionRecord({ id }) // 调用删除接口
    // 删除成功后重新获取检测记录列表
    fetchDetectionRecords(pagination.value.current_page)
  }
  catch (error) {
    console.error('删除检测记录失败', error)
  }
}

// 分页处理
function handlePageChange(page: number) {
  pagination.value.current_page = page
  fetchDetectionRecords(page)
}

function handlePageSizeChange(size: number) {
  pagination.value.page_size = size
  fetchDetectionRecords(1) // 修改每页数量时，返回第一页
}

// 页面初始化时获取数据
onMounted(() => {
  fetchDetectionRecords()
})
</script>

<template>
  <div class="dashboard">
    <!-- 统计卡片 -->
    <Motion
      :initial="cardVariants.initial" :animate="cardVariants.animate" :transition="{ ...cardVariants.transition, delay: 0.3 } as any"
    >
      <el-card class="mb-6">
        <template #header>
          <div class="flex items-center justify-between">
            <span class="text-lg font-medium">统计信息</span>
            <Motion
              :initial="{ scale: 0.8, opacity: 0 }" :animate="{ scale: 1, opacity: 1 }"
              :while-hover="{ scale: 1.05 }" :transition="{ duration: 0.3, delay: 0.5 }"
            >
              <el-button type="primary" :icon="Refresh" :loading="loading" circle @click="fetchDetectionRecords(pagination.current_page)" />
            </Motion>
          </div>
        </template>

        <!-- 统计卡片 -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Motion
            v-for="(item, index) in [
              { label: '总记录数', value: stats.total, color: 'bg-blue-50 text-blue-600', icon: Grid },
              { label: '图像检测', value: stats.imageCount, color: 'bg-green-50 text-green-600', icon: Grid },
              { label: '视频检测', value: stats.videoCount, color: 'bg-yellow-50 text-yellow-600', icon: Grid },
              { label: '含反馈', value: stats.withFeedback, color: 'bg-purple-50 text-purple-600', icon: Grid },
            ]" :key="index" :initial="statsCardVariants.initial" :animate="statsCardVariants.animate"
            :while-hover="statsCardVariants.whileHover as any"
            :transition="{ ...statsCardVariants.transition, delay: 0.3 + index * 0.1 } as any"
            class="p-6 rounded-lg cursor-pointer" :class="item.color"
          >
            <div class="flex items-center justify-between">
              <div>
                <p class="text-sm font-medium">
                  {{ item.label }}
                </p>
                <p class="text-2xl font-bold">
                  {{ item.value }}
                </p>
              </div>
              <el-icon size="32">
                <component :is="item.icon" />
              </el-icon>
            </div>
          </Motion>
        </div>
      </el-card>
    </Motion>

    <!-- 检测记录表格 -->
    <Motion
      :initial="cardVariants.initial" :animate="cardVariants.animate"
      :transition="{ ...cardVariants.transition, delay: 0.4 } as any"
    >
      <el-card class="mb-6">
        <template #header>
          <div class="flex items-center justify-between">
            <span class="text-lg font-medium">检测记录</span>
            <Motion
              :initial="{ scale: 0.8, opacity: 0 }" :animate="{ scale: 1, opacity: 1 }"
              :transition="{ duration: 0.3, delay: 0.6 }"
            >
              <el-button
                type="primary" :icon="Refresh" :loading="loading" circle
                @click="fetchDetectionRecords(pagination.current_page)"
              />
            </Motion>
          </div>
        </template>

        <!-- 检测记录表格 -->
        <el-table :data="detectionRecords" border>
          <el-table-column label="ID" prop="id" width="80" />
          <el-table-column label="用户名" prop="user_name" />
          <el-table-column label="检测类型" prop="detection_type" />
          <el-table-column label="创建时间" prop="created_at" />
          <el-table-column label="置信度" prop="confidence" />
          <el-table-column label="操作" width="180">
            <template #default="{ row }">
              <el-button type="text" size="small" :icon="DataLine" @click="viewDetails(row)" />
              <el-button type="text" size="small" :icon="Edit" @click="editRecord(row.id)" />
              <el-button type="text" size="small" :icon="Delete" @click="deleteRecord(row.id)" />
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </Motion>

    <!-- 分页 -->
    <div class="flex justify-center mt-6">
      <el-pagination
        v-if="pagination.total_count > 0" :current-page="pagination.current_page"
        :page-size="pagination.page_size" :page-sizes="[10, 20, 50, 100]" :total="pagination.total_count" background
        layout="total, sizes, prev, pager, next, jumper" @current-change="handlePageChange"
        @size-change="handlePageSizeChange"
      />
    </div>

    <!-- 查看详情弹窗 -->
    <el-dialog v-model="showModal" title="查看详情" width="60%" custom-class="rounded-xl shadow-lg">
      <div v-if="modalData" class="space-y-6 p-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 text-base">
          <div class="flex flex-col space-y-1">
            <span class="font-semibold" :style="{ color: 'var(--el-text-color-secondary)' }">用户名</span>
            <span :style="{ color: 'var(--el-text-color-regular)' }">{{ modalData.user_name }}</span>
          </div>
          <div class="flex flex-col space-y-1">
            <span class="font-semibold" :style="{ color: 'var(--el-text-color-secondary)' }">检测类型</span>
            <span :style="{ color: 'var(--el-text-color-regular)' }">{{ modalData.detection_type }}</span>
          </div>
          <div class="flex flex-col space-y-1">
            <span class="font-semibold" :style="{ color: 'var(--el-text-color-secondary)' }">创建时间</span>
            <span :style="{ color: 'var(--el-text-color-regular)' }">{{ modalData.created_at }}</span>
          </div>
          <div class="flex flex-col space-y-1">
            <span class="font-semibold" :style="{ color: 'var(--el-text-color-secondary)' }">置信度</span>
            <span :style="{ color: 'var(--el-text-color-regular)' }">{{ modalData.confidence }}</span>
          </div>
          <div class="flex flex-col md:col-span-2 space-y-1">
            <span class="font-semibold" :style="{ color: 'var(--el-text-color-secondary)' }">用户反馈</span>
            <p
              :style="{ color: 'var(--el-text-color-regular)', backgroundColor: 'var(--el-fill-color-lighter)' }"
              class="p-3 rounded-lg mt-1"
            >
              {{ modalData.user_feedback }}
            </p>
          </div>
        </div>
        <div
          class="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t"
          :style="{ borderColor: 'var(--el-border-color-light)' }"
        >
          <div v-if="modalData.original_file" class="space-y-2">
            <p class="font-semibold" :style="{ color: 'var(--el-text-color-secondary)' }">
              原始文件
            </p>
            <img
              :src="serverConfig.SERVER_PATH + modalData.original_file" alt="原始文件"
              class="w-full h-auto rounded-lg shadow-md object-contain max-h-96 border"
              :style="{ borderColor: 'var(--el-border-color-light)' }"
            >
          </div>
          <div v-if="modalData.result_image" class="space-y-2">
            <p class="font-semibold" :style="{ color: 'var(--el-text-color-secondary)' }">
              结果图片
            </p>
            <img
              :src="serverConfig.SERVER_PATH + modalData.result_image" alt="结果图片"
              class="w-full h-auto rounded-lg shadow-md object-contain max-h-96 border"
              :style="{ borderColor: 'var(--el-border-color-light)' }"
            >
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer px-4 pb-4">
          <el-button type="primary" class="w-full sm:w-auto px-8" @click="showModal = false">
            关闭
          </el-button>
        </div>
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

.cursor-pointer {
  cursor: pointer;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: box-shadow 0.3s ease;
}

.cursor-pointer:hover {
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.max-w-full {
  max-width: 100%;
}

.max-h-96 {
  max-height: 24rem;
}
</style>
