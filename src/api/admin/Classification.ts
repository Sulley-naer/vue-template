import type {
  DeleteCategoryParams,
  DeleteCategoryResponse,
  GetCategoriesResponse,
  GetCategoryDetailParams,
  GetCategoryDetailResponse,
  PostCategoriesParams,
  PostCategoriesResponse,
  UpdateCategoryParams,
  UpdateCategoryResponse,
} from '@/types/factory'
// api/categories.ts
import serviceAxios from '@/http'

// 获取检测分类列表
export function getCategories(params?: {
  search?: string
  category_type?: string
}): Promise<GetCategoriesResponse> {
  return serviceAxios.get('/detection/categories/', { params })
}

// 创建检测分类
export function createCategory(data: PostCategoriesParams): Promise<PostCategoriesResponse> {
  return serviceAxios.post('/detection/categories/', data)
}

// 获取检测分类详情
export function getCategoryDetail(params: GetCategoryDetailParams): Promise<GetCategoryDetailResponse> {
  return serviceAxios.get(`/detection/categories/${params.id}/`)
}

// 更新检测分类
export function updateCategory(id: number | string, data: UpdateCategoryParams): Promise<UpdateCategoryResponse> {
  return serviceAxios.put(`/detection/categories/${id}/`, data)
}

// 删除检测分类
export function deleteCategory(params: DeleteCategoryParams): Promise<DeleteCategoryResponse> {
  return serviceAxios.delete(`/detection/categories/${params.id}/`)
}
