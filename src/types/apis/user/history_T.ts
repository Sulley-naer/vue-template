// 获取检测记录列表请求参数
export interface DetectionRecordsRequest {
  detection_type?: string
  start_date?: string
  end_date?: string
  page?: number
  page_size?: number
}

// 根响应
export interface DetectionRecordsResponse {
  code: number
  msg: any
  data: Data
}

export interface Data {
  records: Record[]
  pagination: Pagination
}

// 检测记录
export interface Record {
  id: number
  user_name?: string
  detection_type: string
  original_file: string
  result_image?: string
  confidence: number
  processing_time: number
  is_correct: any
  user_feedback: string
  detection_data: DetectionData
  created_at: string
  user?: number
  detected_category: any
  detected_item: any
}

// 检测数据
export interface DetectionData {
  success: boolean
  detections?: Detection[]
  processing_time: number
  image_size?: number[]
  model_info: ModelInfo
  frame_detections?: FrameDetection[]
  summary?: Summary
}

// 单帧检测结果
export interface Detection {
  id: number
  class_id: number
  class_name: string
  confidence: number
  bbox: Bbox
}

export interface Bbox {
  x1: number
  y1: number
  x2: number
  y2: number
}

// 模型信息
export interface ModelInfo {
  device: string
  confidence_threshold: number
  iou_threshold: number
  frame_skip?: number
}

// 视频帧检测
export interface FrameDetection {
  frame_index: number
  timestamp: number
  detections: Detection2[]
}

export interface Detection2 {
  id: number
  class_id: number
  class_name: string
  confidence: number
  bbox: Bbox2
}

export interface Bbox2 {
  x1: number
  y1: number
  x2: number
  y2: number
}

// 视频检测总结
export interface Summary {
  total_frames: number
  processed_frames: number
  total_detections: number
  unique_classes: string[]
  video_duration: number
  fps: number
}

// 分页信息
export interface Pagination {
  current_page: number
  page_size: number
  total_pages: number
  total_count: number
  has_next: boolean
  has_previous: boolean
}
