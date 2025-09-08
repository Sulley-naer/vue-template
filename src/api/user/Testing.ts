import type {
  ImageDetectionRequest,
  VideoDetectionRequest,
  ImageDetectionResponse,
  VideoDetectionResponse
} from '@/types/apis/user/Testing_T'
import serviceAxios from '@/http'

// YOLO检测相关接口

// 图片检测
// 依赖：需要上传图片文件，可选依赖YOLO模型ID
export function detectImage(data: FormData): Promise<ImageDetectionResponse> {
  return serviceAxios({
    url: '/yolo/detect/image/',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

// 视频检测
// 依赖：需要上传视频文件，可选依赖YOLO模型ID
export function detectVideo(data: FormData): Promise<VideoDetectionResponse> {
  return serviceAxios({
    url: '/yolo/detect/video/',
    method: 'post',
    data,
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}