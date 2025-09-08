<template>
  <div class="h-full overflow-y-auto p-5 bg-gradient-to-br from-slate-50 to-blue-100 min-h-screen">
    <!-- 头部操作区 -->
    <FileHeader :file-stats="fileStats" :filters="filters.fileType" @filter-change="filters.fileType = $event"
      @upload="showUploadDialog = true" />


    <!-- 文件列表区域 -->
    <FileList ref="fileListRef" :loading="loading.list" :file-list="fileList" :pagination="pagination"
      :file-stats="fileStats" @file-click="handleFileClick" @file-context-menu="handleFileContextMenu"
      @area-context-menu="handleAreaContextMenu" @view-detail="viewFileDetail" @delete-file="deleteFile"
      @size-change="handleSizeChange" @current-change="handleCurrentChange" />

    <!-- 上传弹窗 -->
    <FileUploadModal v-model:visible="showUploadDialog" :max-file-size="10 * 1024 * 1024"
      accepted-types=".jpg,.jpeg,.png,.doc,.docx,.rar,.zip,.7z,.pptx,.pdf,.mp3,.mp4,.avi" :multiple="true"
      @upload="handleFileUpload" @success="handleUploadSuccess" @error="handleUploadError" />

    <!-- 文件详情对话框 -->
    <FileDetailDialog v-model="showDetailDialog" :file="selectedFile" @download="downloadFile"
      @delete="deleteFileFromDetail" />

    <!-- 右键菜单 -->
    <FileContextMenu :visible="contextMenu.visible" :x="contextMenu.x" :y="contextMenu.y" :type="contextMenu.type"
      :file="contextMenu.file" :sort-by="sortBy" @hide="hideContextMenu" @view-detail="viewFileDetail"
      @delete="deleteFile" @copy-address="copyFileAddress" @refresh="refreshFileList" @sort="setSortBy" />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted, onUnmounted, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { uploadFile } from '@/api/common/file'
import { getUploadUrl } from '@/api/admin/files'
import { getUserFiles, getUserFileDetail, deleteUserFiles } from '@/api/admin/files'
import type { FileItem } from '@/types/factory'

import FileUploadModal from '@/components/common/FileUploadModal/index.vue'
import FileHeader from '@/components/pages/admin/files/FileHeader.vue'
import FileList from '@/components/pages/admin/files/FileList.vue'
import FileDetailDialog from '@/components/pages/admin/files/FileDetailDialog.vue'
import FileContextMenu from '@/components/pages/admin/files/FileContextMenu.vue'

// 组件引用
const fileListRef = ref()

// 响应式数据
const loading = reactive({
  list: false,
  upload: false,
  detail: false
})

const pagination = reactive({
  page: 1,
  pageSize: 20
})

// ✅ filters 改成 ref
const filters = ref({ fileType: '' })

const fileStats = reactive({
  total: 0
})

const fileList = ref<FileItem[]>([])
const selectedFile = ref<FileItem | null>(null)
const showUploadDialog = ref(false)
const showDetailDialog = ref(false)
const showSortSubmenu = ref(false)
const sortBy = ref('time')

// 右键菜单相关
const contextMenu = reactive({
  visible: false,
  x: 0,
  y: 0,
  type: '' as 'file' | 'area',
  file: null as FileItem | null
})

// 方法
const loadFileList = async () => {
  loading.list = true
  try {
    const params = {
      page: pagination.page,
      page_size: pagination.pageSize,
      ...(filters.value.fileType && { file_type: filters.value.fileType })
    }

    let response = await getUserFiles(params)
    let files = response.data.files

    // 应用排序
    if (sortBy.value) {
      files = files.sort((a, b) => {
        switch (sortBy.value) {
          case 'name':
            return a.file_name.localeCompare(b.file_name)
          case 'size':
            return a.file_size - b.file_size
          case 'time':
            return new Date(b.upload_time).getTime() - new Date(a.upload_time).getTime()
          case 'type':
            return a.file_type.localeCompare(b.file_type)
          default:
            return 0
        }
      })
    }

    fileList.value = files
    fileStats.total = response.data.total
  } catch (error) {
    ElMessage.error('获取文件列表失败')
  } finally {
    loading.list = false
  }
}

const handleFileClick = (file: FileItem) => {
  selectedFile.value = file
}

// 右键菜单
const handleFileContextMenu = (event: MouseEvent, file: FileItem) => {
  event.stopPropagation()
  hideContextMenu()
  setTimeout(() => {
    contextMenu.visible = true
    contextMenu.x = event.clientX
    contextMenu.y = event.clientY
    contextMenu.type = 'file'
    contextMenu.file = file
    showSortSubmenu.value = false
  }, 10)
}

const handleAreaContextMenu = (event: MouseEvent) => {
  const target = event.target as HTMLElement
  if (target.closest('.file-item')) return
  hideContextMenu()
  setTimeout(() => {
    contextMenu.visible = true
    contextMenu.x = event.clientX
    contextMenu.y = event.clientY
    contextMenu.type = 'area'
    contextMenu.file = null
    showSortSubmenu.value = false
  }, 10)
}

const hideContextMenu = () => {
  contextMenu.visible = false
  showSortSubmenu.value = false
}

const copyFileAddress = async (file: FileItem) => {
  try {
    const fileUrl = getFileUrl(file.file_path)
    await navigator.clipboard.writeText(fileUrl)
    ElMessage.success('文件地址已复制到剪贴板')
  } catch {
    ElMessage.error('复制失败')
  }
  hideContextMenu()
}

const refreshFileList = () => {
  loadFileList()
  hideContextMenu()
}

const setSortBy = (sort: string) => {
  sortBy.value = sort
  loadFileList()
  hideContextMenu()
}

const viewFileDetail = async (file: FileItem) => {
  hideContextMenu()
  loading.detail = true
  try {
    const response = await getUserFileDetail(file.id)
    selectedFile.value = response.data
    showDetailDialog.value = true
  } catch {
    ElMessage.error('获取文件详情失败')
  } finally {
    loading.detail = false
  }
}

const deleteFile = async (file: FileItem) => {
  hideContextMenu()
  try {
    await ElMessageBox.confirm(`确定要删除文件 "${file.file_name}" 吗？`, '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await deleteUserFiles({ file_ids: [file.id] })
    ElMessage.success('删除成功')
    await loadFileList()
  } catch (error) {
    if (error !== 'cancel') ElMessage.error('删除失败')
  }
}

const handleFileUpload = async (files: File[]) => {
  loading.upload = true
  try {
    const uploadUrl = getUploadUrl()
    await Promise.all(files.map(file => uploadFile(file, uploadUrl)))
    ElMessage.success('上传成功')
    handleUploadSuccess()
    showUploadDialog.value = false
  } catch {
    ElMessage.error('上传失败')
  } finally {
    loading.upload = false
  }
}

const handleUploadSuccess = async () => {
  setTimeout(async () => {
    await loadFileList()
  }, 2000)
  showUploadDialog.value = false
}

const handleUploadError = () => {
  ElMessage.error('上传失败')
}

const handleSizeChange = (size: number) => {
  pagination.pageSize = size
  pagination.page = 1
  loadFileList()
}

const handleCurrentChange = (page: number) => {
  pagination.page = page
  loadFileList()
}

const getFileUrl = (filePath: string) => {
  return `${import.meta.env.VITE_SERVER_PATH}/${filePath}`
}

const downloadFile = (file: FileItem) => {
  const url = getFileUrl(file.file_path)
  const link = document.createElement('a')
  link.href = url
  link.download = file.file_name
  link.target = '_blank'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

const deleteFileFromDetail = async (file: FileItem) => {
  try {
    await ElMessageBox.confirm(`确定要删除文件 "${file.file_name}" 吗？`, '删除确认', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await deleteUserFiles({ file_ids: [file.id] })
    ElMessage.success('删除成功')
    showDetailDialog.value = false
    await loadFileList()
  } catch (error) {
    if (error !== 'cancel') ElMessage.error('删除失败')
  }
}

// watch filters
watch(
  () => filters.value.fileType,
  () => {
    pagination.page = 1
    loadFileList()
  }
)

// 阻止默认右键
const handleGlobalContextMenu = (e: MouseEvent) => {
  const container = document.querySelector('.file-manager-container')
  if (container && container.contains(e.target as Node)) e.preventDefault()
}

onMounted(() => {
  loadFileList()
  document.addEventListener('contextmenu', handleGlobalContextMenu)
})

onUnmounted(() => {
  document.removeEventListener('contextmenu', handleGlobalContextMenu)
})
</script>

<style scoped>
.file-item-enter-active,
.file-item-leave-active {
  transition: all 0.3s ease;
}

.file-item-enter-from {
  opacity: 0;
  transform: scale(0.8);
}

.file-item-leave-to {
  opacity: 0;
  transform: scale(0.8);
}

:deep(.el-dialog__body) {
  padding: 0 !important;
}
</style>
