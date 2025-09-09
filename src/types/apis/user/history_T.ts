// 检测记录相关类型定义

// 分页信息类型
export interface Pagination {
  current_page: number
  page_size: number
  total_pages: number
  total_count: number
  has_next: boolean
  has_previous: boolean
}

// 检测框信息
export interface Bbox {
  x1: number
  y1: number
  x2: number
  y2: number
}

// 检测结果详情
export interface DetectionDetail {
  id: number
  class_id: number
  class_name: string
  confidence: number
  bbox: Bbox
}

// 模型信息
export interface ModelInfo {
  device: string
  confidence_threshold: number
  iou_threshold: number
}

// 检测数据
export interface DetectionData {
  success: boolean
  detections: DetectionDetail[]
  processing_time: number
  image_size: [number, number] // [width, height]
  model_info: ModelInfo
}

export interface DetectionRecord {
  id: number
  user_name: string
  detection_type: string
  original_file: string
  result_image: string
  detected_category: number | null
  category_name: string | null
  detected_item: number | null
  item_name: string | null
  confidence: number
  processing_time: number
  is_correct: boolean | null
  user_feedback: string
  detection_data: DetectionData
  created_at: string
  user: number
}

// 获取检测记录列表请求参数
export interface DetectionRecordsRequest {
  detection_type?: string
  start_date?: string
  end_date?: string
  page?: number
  page_size?: number
}

// 获取检测记录列表响应
export interface DetectionRecordsResponse {
  code: number
  msg: string | null
  data: {
    records: DetectionRecord[]
    pagination: Pagination
  }
}
