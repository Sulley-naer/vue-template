import type { dashboardResponse } from '@/types/apis/admin/common'

import serviceAxios from '@/http'

export function getDashboard() {
  return serviceAxios<dashboardResponse>({
    url: '/admin/dashboard/',
    method: 'get',
  })
}
