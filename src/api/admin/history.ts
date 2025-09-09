// api/detection.ts
import type { DeleteDetectionRecordParams, DeleteDetectionRecordResponse, GetDetectionRecordsParams, GetDetectionRecordsResponse } from '@/types/factory'
import serviceAxios from '@/http'

// 获取检测记录列表接口
export function getDetectionRecords(params: GetDetectionRecordsParams): Promise<GetDetectionRecordsResponse> {
  return serviceAxios.get('/detection/records/', { params })
}

// 删除检测记录接口
export function deleteDetectionRecord(params: DeleteDetectionRecordParams): Promise<DeleteDetectionRecordResponse> {
  return serviceAxios.delete(`/detection/records/${params.id}/`)
}
