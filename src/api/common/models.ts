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
    method: 'get',
  })
}

// 获取模型详情
// 依赖：需要先创建模型或已存在模型ID
export function getYoloModelDetail(id: number): Promise<YoloModel> {
  return serviceAxios({
    url: `/yolo/models/${id}/`,
    method: 'get',
  })
}

// 数据集相关接口

// 训练过程指标类型
export interface TrainingMetric {
  epoch: number
  train_loss: number
  val_loss: number
  precision: number
  recall: number
  mAP50: number
  mAP50_95: number
  lr: number
}

// 训练过程指标响应类型
export interface TrainingMetricsResponse {
  code: number
  msg: string | null
  data: {
    metrics: TrainingMetric[]
  }
}

// 获取训练过程指标
export function getTrainingMetrics(): Promise<TrainingMetricsResponse> {
  return serviceAxios({
    url: '/detection/dataset/metrics/',
    method: 'get'
  })
}

// 最佳结果类型
export interface BestResultMetric {
  epoch: number
  precision: number
  recall: number
  mAP50: number
  mAP50_95: number
}

export interface BestResultSample {
  image: string
}

// 最佳结果响应类型
export interface BestResultResponse {
  code: number
  msg: string | null
  data: {
    best_result: BestResultMetric
    samples: BestResultSample[]
  }
}

// 获取最佳结果
export function getBestResult(): Promise<BestResultResponse> {
  return serviceAxios({
    url: '/detection/dataset/best_result/',
    method: 'get'
  })
}

// 数据集概览类型
export interface DatasetOverview {
  total_categories: number
  total_images: number
  train_images: number
  val_images: number
  dataset_size: number
}

// 数据集分类类型
export interface DatasetCategory {
  id: string
  name: string
  train_count: number
  val_count: number
  total_count: number
  sample_images: string[]
}

// 数据集配置类型
export interface DatasetConfig {
  train: string
  val: string
  nc: number
  names: string[]
}

// 数据集完整类型
export interface Dataset {
  overview: DatasetOverview
  categories: DatasetCategory[]
  config: DatasetConfig
}

// 获取数据集响应类型
export interface DatasetResponse {
  code: number
  msg: string | null
  data: Dataset
}

// 获取数据集
export function getDataset(): Promise<DatasetResponse> {
  return serviceAxios({
    url: '/detection/dataset/',
    method: 'get',
  })
}
