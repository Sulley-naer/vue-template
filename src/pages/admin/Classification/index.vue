<script setup lang="ts">
import type { categories, category_type } from '@/types/factory'
import { Delete, Edit, Grid, Plus, Refresh, View } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { Motion } from 'motion-v'
import { computed, onMounted, reactive, ref } from 'vue'
import { createCategory, deleteCategory, getCategories, updateCategory } from '@/api/admin/Classification'

const loading = ref(false)

// 动画配置
const cardVariants = { initial: { opacity: 0, y: 30, scale: 0.95 }, animate: { opacity: 1, y: 0, scale: 1 }, whileHover: { scale: 1.02, y: -5, transition: { duration: 0.2 } }, transition: { duration: 0.4 } }
const statsCardVariants = { initial: { opacity: 0, y: 40, scale: 0.9 }, animate: { opacity: 1, y: 0, scale: 1 }, whileHover: { scale: 1.05, y: -8, transition: { duration: 0.3 } }, transition: { duration: 0.5 } }

// 表格数据
const categoryList = ref<categories[]>([])

// 获取分类列表
async function fetchCategories() {
  loading.value = true
  try {
    const res = await getCategories()
    if (res.code === 200) {
      categoryList.value = res.data
    }
  }
  finally {
    loading.value = false
  }
}

// stats 统计
const stats = computed(() => ({
  total: categoryList.value.length,
  typeCount: new Set(categoryList.value.map(i => i.category_type)).size,
  withIcon: categoryList.value.filter(i => i.icon).length,
  withColor: categoryList.value.filter(i => i.color).length,
}))

// 表单对象
const formVisible = ref(false)
const detailVisible = ref(false)
const formMode = ref<'create' | 'edit'>('create')
const currentItem = reactive({
  id: null as number | null,
  name: '',
  category_type: '' as category_type | '',
  description: '',
  handling_method: '',
  icon: '',
  color: '#000',
  created_at: '',
  updated_at: '',
})

// 打开创建
function handleCreate() {
  formMode.value = 'create'
  Object.assign(currentItem, { id: null, name: '', category_type: '', description: '', handling_method: '', icon: '', color: '' })
  formVisible.value = true
}

// 打开编辑
function handleEdit(row: categories) {
  formMode.value = 'edit'
  Object.assign(currentItem, row)
  formVisible.value = true
}

// 查看详情
function handleView(row: categories) {
  Object.assign(currentItem, row)
  detailVisible.value = true
}

// 删除
async function handleDelete(row: categories) {
  try {
    const res = await deleteCategory({ id: row.id })
    if (res.code === 200) {
      categoryList.value = categoryList.value.filter(i => i.id !== row.id)
      ElMessage.success('删除成功')
    }
    else {
      ElMessage.error(res.msg || '删除失败')
    }
  }
  catch (error) {
    console.error(error)
    ElMessage.error('请求失败')
  }
}

// 表单保存
async function handleSave() {
  if (formMode.value === 'create') {
    const { name, category_type, description, handling_method, icon, color } = currentItem
    const res = await createCategory({ name, category_type: category_type as category_type, description, handling_method, icon, color })
    if (res.code === 200) {
      categoryList.value.push(res.data)
      ElMessage.success('分类创建成功')
    }
    else {
      ElMessage.error(res.msg || '创建失败')
    }
  }
  else {
    const { id, name, category_type, description, handling_method, icon, color } = currentItem
    if (id !== null) {
      const res = await updateCategory(id, { name, category_type: category_type as category_type, description, handling_method, icon, color })
      if (res.code === 200) {
        const index = categoryList.value.findIndex(i => i.id === id)
        if (index > -1)
          categoryList.value[index] = res.data
        ElMessage.success('分类更新成功')
      }
      else {
        ElMessage.error(res.msg || '更新失败')
      }
    }
  }
  formVisible.value = false
}

// 刷新按钮
async function handleRefresh() {
  loading.value = true
  try {
    await fetchCategories()
    ElMessage.success('分类列表刷新成功')
  }
  catch (error) {
    ElMessage.error('分类列表刷新失败')
  }
  finally {
    loading.value = false
  }
}

onMounted(() => {
  fetchCategories()
})
</script>

<template>
  <div class="category-dashboard">
    <!-- 统计卡片 -->
    <Motion
      :initial="cardVariants.initial" :animate="cardVariants.animate" :while-hover="cardVariants.whileHover as any"
      :transition="{ ...cardVariants.transition, delay: 0.3 } as any"
    >
      <el-card class="mb-6">
        <template #header>
          <div class="flex items-center justify-between">
            <span class="text-lg font-medium">统计信息</span>
            <Motion
              :initial="{ scale: 0.8, opacity: 0 }" :animate="{ scale: 1, opacity: 1 }"
              :while-hover="{ scale: 1.05 }" :transition="{ duration: 0.3, delay: 0.5 }"
            >
              <el-button type="primary" :icon="Refresh" :loading="loading" circle @click="handleRefresh" />
            </Motion>
          </div>
        </template>

        <!-- 统计卡片 -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <Motion
            v-for="(item, index) in [
              { label: '分类总数', value: stats.total, color: 'bg-blue-50 text-blue-600', icon: Grid },
              { label: '类型数', value: stats.typeCount, color: 'bg-green-50 text-green-600', icon: Grid },
              { label: '含图标', value: stats.withIcon, color: 'bg-yellow-50 text-yellow-600', icon: Grid },
              { label: '含颜色', value: stats.withColor, color: 'bg-purple-50 text-purple-600', icon: Grid },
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

    <!-- 分类管理表格 -->
    <Motion
      :initial="cardVariants.initial" :animate="cardVariants.animate" :while-hover="cardVariants.whileHover as any"
      :transition="cardVariants.transition as any"
    >
      <el-card class="mb-6">
        <template #header>
          <div class="flex items-center justify-between">
            <span class="text-lg font-medium">检测分类管理</span>
            <el-button type="primary" :icon="Plus" @click="handleCreate">
              新增分类
            </el-button>
          </div>
        </template>

        <!-- 分类表格 -->
        <el-table :data="categoryList" border stripe>
          <el-table-column prop="id" label="ID" width="60" />
          <el-table-column prop="name" label="名称" />
          <el-table-column prop="category_type" label="类型" width="120" />
          <el-table-column prop="description" label="描述" />
          <el-table-column prop="handling_method" label="处理方式" />
          <el-table-column label="颜色" width="100">
            <template #default="{ row }">
              <div class="w-6 h-6 rounded-full border" :style="{ backgroundColor: row.color }" />
            </template>
          </el-table-column>
          <el-table-column prop="created_at" label="创建时间" width="180" />
          <el-table-column prop="updated_at" label="更新时间" width="180" />
          <el-table-column label="操作" width="200" fixed="right">
            <template #default="{ row }">
              <el-button type="primary" :icon="View" circle size="small" @click="handleView(row)" />
              <el-button type="warning" :icon="Edit" circle size="small" @click="handleEdit(row)" />
              <el-button type="danger" :icon="Delete" circle size="small" @click="handleDelete(row)" />
            </template>
          </el-table-column>
        </el-table>
      </el-card>
    </Motion>

    <!-- 表单弹窗 -->
    <el-dialog v-model="formVisible" :title="formMode === 'create' ? '新增分类' : '编辑分类'" width="500px">
      <el-form label-width="90px">
        <el-form-item label="名称">
          <el-input v-model="currentItem.name" />
        </el-form-item>
        <el-form-item label="类型">
          <el-select v-model="currentItem.category_type" placeholder="选择分类类型">
            <el-option label="物体检测" value="object" />
            <el-option label="人员检测" value="person" />
            <el-option label="车辆检测" value="vehicle" />
            <el-option label="动物检测" value="animal" />
            <el-option label="其他类别" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="currentItem.description" />
        </el-form-item>
        <el-form-item label="处理方式">
          <el-input v-model="currentItem.handling_method" />
        </el-form-item>
        <el-form-item label="图标">
          <el-input v-model="currentItem.icon" />
        </el-form-item>
        <el-form-item label="颜色">
          <el-input v-model="currentItem.color" type="color" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="formVisible = false">
          取消
        </el-button>
        <el-button type="primary" @click="handleSave">
          {{ formMode === 'create' ? '创建' : '更新' }}
        </el-button>
      </template>
    </el-dialog>

    <!-- 详情弹窗 -->
    <el-dialog v-model="detailVisible" title="分类详情" width="500px">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="ID">
          {{ currentItem.id }}
        </el-descriptions-item>
        <el-descriptions-item label="名称">
          {{ currentItem.name }}
        </el-descriptions-item>
        <el-descriptions-item label="类型">
          {{ currentItem.category_type }}
        </el-descriptions-item>
        <el-descriptions-item label="描述">
          {{ currentItem.description }}
        </el-descriptions-item>
        <el-descriptions-item label="处理方式">
          {{ currentItem.handling_method }}
        </el-descriptions-item>
        <el-descriptions-item label="图标">
          {{ currentItem.icon }}
        </el-descriptions-item>
        <el-descriptions-item label="颜色">
          <span
            :style="{ backgroundColor: currentItem.color }"
            class="inline-block w-6 h-6 rounded-full border align-middle"
          />
          <span class="ml-2">{{ currentItem.color }}</span>
        </el-descriptions-item>
        <el-descriptions-item label="创建时间">
          {{ currentItem.created_at }}
        </el-descriptions-item>
        <el-descriptions-item label="更新时间">
          {{ currentItem.updated_at }}
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<style scoped>
.category-dashboard {
  width: 100%;
}
</style>
