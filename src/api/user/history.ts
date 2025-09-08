import type {
  DetectionRecordsRequest,
  DetectionRecordsResponse
} from '@/types/apis/user/history_T'
import serviceAxios from '@/http'

// 检测记录相关接口

// 获取检测记录列表
// 依赖：无，可选筛选参数
export function getDetectionRecords(params?: DetectionRecordsRequest): Promise<DetectionRecordsResponse> {
  return serviceAxios({
    url: '/detection/records/',
    method: 'get',
    params,
  })
}