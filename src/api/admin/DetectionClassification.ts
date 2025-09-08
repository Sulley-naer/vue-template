// api/categories.ts
import serviceAxios from '@/http'
import type {
  GetCategoriesResponse,
  PostCategoriesParams,
  PostCategoriesResponse,
  GetCategoryDetailParams,
  GetCategoryDetailResponse,
  UpdateCategoryParams,
  UpdateCategoryResponse,
  DeleteCategoryParams,
  DeleteCategoryResponse
} from '@/types/apis/admin'

// 获取检测分类列表
export const getCategories = (params?: {
  search?: string
  category_type?: string
}): Promise<GetCategoriesResponse> => {
  return serviceAxios.get('/detection/categories/', { params })
}

// 创建检测分类
export const createCategory = (
  data: PostCategoriesParams
): Promise<PostCategoriesResponse> => {
  return serviceAxios.post('/detection/categories/', data)
}

// 获取检测分类详情
export const getCategoryDetail = (
  params: GetCategoryDetailParams
): Promise<GetCategoryDetailResponse> => {
  return serviceAxios.get(`/detection/categories/${params.id}/`)
}

// 更新检测分类
export const updateCategory = (
  id: number | string,
  data: UpdateCategoryParams
): Promise<UpdateCategoryResponse> => {
  return serviceAxios.put(`/detection/categories/${id}/`, data)
}

// 删除检测分类
export const deleteCategory = (
  params: DeleteCategoryParams
): Promise<DeleteCategoryResponse> => {
  return serviceAxios.delete(`/detection/categories/${params.id}/`)
}
