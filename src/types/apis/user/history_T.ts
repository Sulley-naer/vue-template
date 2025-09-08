// 检测记录相关类型定义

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
  data: DetectionRecord[]
}