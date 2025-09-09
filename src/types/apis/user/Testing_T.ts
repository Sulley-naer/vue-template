// YOLO检测相关类型定义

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

// 图片检测请求参数
export interface ImageDetectionRequest {
  image: File
  model_id?: number
}

// 视频检测请求参数
export interface VideoDetectionRequest {
  video: File
  model_id?: number
}

// 图片检测响应
export interface ImageDetectionResponse {
  code: number
  msg: string | null
  data: YoloDetectionResult
}

// 视频检测响应
export interface VideoDetectionResponse {
  code: number
  msg: string | null
  data: YoloVideoDetectionResult
}
