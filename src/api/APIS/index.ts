import serviceAxios from '@/http'

// 检测分类相关接口
// 依赖：无前置依赖，基础数据接口
export const detectionCategoryApi = {
  // 获取检测分类列表
  // 依赖：无
  getCategories: (params?: {
    search?: string
    category_type?: 'object' | 'person' | 'vehicle' | 'animal' | 'other'
  }) => {
    return serviceAxios({
      url: '/detection/categories/',
      method: 'get',
      params
    })
  },

  // 创建检测分类
  // 依赖：无
  createCategory: (data: {
    name: string
    category_type: 'object' | 'person' | 'vehicle' | 'animal' | 'other'
    description?: string
    handling_method?: string
    icon?: string
    color?: string
  }) => {
    return serviceAxios({
      url: '/detection/categories/',
      method: 'post',
      data
    })
  },

  // 获取检测分类详情
  // 依赖：需要先创建分类或已存在分类ID
  getCategoryDetail: (id: number) => {
    return serviceAxios({
      url: `/detection/categories/${id}/`,
      method: 'get'
    })
  },

  // 更新检测分类
  // 依赖：需要先创建分类或已存在分类ID
  updateCategory: (
    id: number,
    data: {
      name: string
      category_type: 'object' | 'person' | 'vehicle' | 'animal' | 'other'
      description?: string
      handling_method?: string
      icon?: string
      color?: string
    }
  ) => {
    return serviceAxios({
      url: `/detection/categories/${id}/`,
      method: 'put',
      data
    })
  },

  // 删除检测分类
  // 依赖：需要先创建分类或已存在分类ID
  deleteCategory: (id: number) => {
    return serviceAxios({
      url: `/detection/categories/${id}/`,
      method: 'delete'
    })
  }
}

// 检测物品相关接口
// 依赖：需要先创建检测分类（category字段关联分类ID）
export const detectionItemApi = {
  // 获取检测物品列表
  // 依赖：可选依赖检测分类ID进行筛选
  getItems: (params?: {
    category?: number
    search?: string
  }) => {
    return serviceAxios({
      url: '/detection/items/',
      method: 'get',
      params
    })
  },

  // 创建检测物品
  // 依赖：需要先创建检测分类（category字段关联分类ID）
  createItem: (data: FormData) => {
    return serviceAxios({
      url: '/detection/items/',
      method: 'post',
      data,
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }
}

// 检测记录相关接口
// 依赖：需要先创建检测分类和检测物品（detected_category和detected_item字段关联）
export const detectionRecordApi = {
  // 获取检测记录列表
  // 依赖：无，可选筛选参数
  getRecords: (params?: {
    detection_type?: string
    start_date?: string
    end_date?: string
  }) => {
    return serviceAxios({
      url: '/detection/records/',
      method: 'get',
      params
    })
  },

  // 创建检测记录
  // 依赖：需要先创建检测分类和检测物品（detected_category和detected_item字段关联）
  createRecord: (data: FormData) => {
    return serviceAxios({
      url: '/detection/records/',
      method: 'post',
      data,
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }
}

// 知识文章相关接口
// 依赖：无前置依赖，独立内容管理接口
export const knowledgeArticleApi = {
  // 获取知识文章列表
  // 依赖：无
  getArticles: (params?: {
    article_type?: string
    is_published?: boolean
  }) => {
    return serviceAxios({
      url: '/detection/articles/',
      method: 'get',
      params
    })
  },

  // 获取知识文章详情
  // 依赖：需要先创建文章或已存在文章ID
  getArticleDetail: (id: number) => {
    return serviceAxios({
      url: `/detection/articles/${id}/`,
      method: 'get'
    })
  }
}

// 统计相关接口
// 依赖：需要存在检测记录数据
export const statisticsApi = {
  // 获取统计概览
  // 依赖：需要存在检测记录数据
  getOverview: () => {
    return serviceAxios({
      url: '/detection/statistics/overview/',
      method: 'get'
    })
  }
}

// YOLO检测相关接口
// 依赖：需要上传图片/视频文件，可选依赖YOLO模型
export const yoloDetectionApi = {
  // 图片检测
  // 依赖：需要上传图片文件，可选依赖YOLO模型ID
  detectImage: (data: FormData) => {
    return serviceAxios({
      url: '/yolo/detect/image/',
      method: 'post',
      data,
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  },

  // 视频检测
  // 依赖：需要上传视频文件，可选依赖YOLO模型ID
  detectVideo: (data: FormData) => {
    return serviceAxios({
      url: '/yolo/detect/video/',
      method: 'post',
      data,
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })
  }
}

// YOLO模型相关接口
// 依赖：无前置依赖，模型管理接口
export const yoloModelApi = {
  // 获取模型列表
  // 依赖：无
  getModels: () => {
    return serviceAxios({
      url: '/yolo/models/',
      method: 'get'
    })
  },

  // 获取模型详情
  // 依赖：需要先创建模型或已存在模型ID
  getModelDetail: (id: number) => {
    return serviceAxios({
      url: `/yolo/models/${id}/`,
      method: 'get'
    })
  }
}

// 类型定义
export interface ApiResponse<T> {
  code: number
  msg: string | null
  data: T
}

// 检测分类类型
export interface DetectionCategory {
  id: number
  name: string
  category_type: 'object' | 'person' | 'vehicle' | 'animal' | 'other'
  description: string
  handling_method: string
  icon: string
  color: string
  created_at: string
  updated_at: string
}

// 检测物品类型
export interface DetectionItem {
  id: number
  category_name: string
  category_type: string
  name: string
  description: string
  detection_tips: string
  image: string
  created_at: string
  updated_at: string
  category: number
}

// 检测记录类型
export interface DetectionRecord {
  id: number
  user_name: string
  detection_type: string
  original_file: string
  result_image: string
  detected_category: number | null
  category_name: string
  detected_item: number | null
  item_name: string
  confidence: number
  processing_time: number
  is_correct: boolean | null
  user_feedback: string
  detection_data: any
  created_at: string
  user: number
}

// 知识文章类型
export interface KnowledgeArticle {
  id: number
  title: string
  article_type: string
  content: string
  summary: string
  cover_image: string
  is_published: boolean
  view_count: number
  sort_order: number
  created_at: string
  updated_at: string
}

// 统计概览类型
export interface StatisticsOverview {
  total_detections: number
  total_users: number
  accuracy_rate: number
  category_distribution: Array<{
    detected_category__name: string | null
    count: number
  }>
}

// YOLO检测结果类型
export interface YoloDetectionResult {
  success: boolean
  record_id: number
  detections: Array<{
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
  }>
  processing_time: number
  original_image: string
  result_image: string
  detected_category: number | null
}

// YOLO视频检测结果类型
export interface YoloVideoDetectionResult {
  success: boolean
  record_id: number
  frame_detections: Array<{
    frame_index: number
    timestamp: number
    detections: Array<{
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
    }>
  }>
  summary: {
    total_frames: number
    processed_frames: number
    total_detections: number
    unique_classes: string[]
    video_duration: number
    fps: number
  }
  processing_time: number
  original_video: string
  detected_category: number | null
}

// YOLO模型类型
export interface YoloModel {
  id: number
  model_exists: boolean
  name: string
  model_path: string
  confidence_threshold: number
  iou_threshold: number
  max_detections: number
  input_size: number
  is_active: boolean
  created_at: string
  updated_at: string
}