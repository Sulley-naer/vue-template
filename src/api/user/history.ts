import type {
  DetectionRecordsRequest,
  DetectionRecordsResponse
} from '@/types/apis/user/history_T'
import serviceAxios from '@/http'

// 检测记录相关接口

// 获取检测记录列表
// 依赖：无，可选筛选参数
export function getDetectionRecords(params?: DetectionRecordsRequest): Promise<DetectionRecordsResponse> {
  // 设置默认分页参数
  const defaultParams = {
    page: params?.page || 1,
    page_size: params?.page_size || 10,
    ...params
  };
  
  return serviceAxios({
    url: '/detection/records/',
    method: 'get',
    params: defaultParams,
  })
}