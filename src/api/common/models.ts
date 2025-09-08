import serviceAxios from '@/http'

// YOLO模型相关接口
// 依赖：无前置依赖，模型管理接口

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

// 获取模型列表响应类型
export interface YoloModelsResponse {
  code: number
  msg: string | null
  data: YoloModel[]
}

// 获取模型列表
// 依赖：无
export function getYoloModels(): Promise<YoloModelsResponse> {
  return serviceAxios({
    url: '/yolo/models/',
    method: 'get'
  })
}

// 获取模型详情
// 依赖：需要先创建模型或已存在模型ID
export function getYoloModelDetail(id: number): Promise<YoloModel> {
  return serviceAxios({
    url: `/yolo/models/${id}/`,
    method: 'get'
  })
}