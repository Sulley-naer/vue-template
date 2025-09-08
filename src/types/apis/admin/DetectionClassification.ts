import { type Response } from "../../factory";

// ---  分类列表接口 Get ---- \\
export interface categories {
  "id": number,
  "name": string,
  "category_type": category_type,
  "description": string,
  "handling_method": string,
  "icon": string,
  "color": string,
  "created_at": string | Date,
  "updated_at": string | Date
}

export enum category_type {
  object = "object",
  text = "text"
}

export interface GetCategoriesResponse extends Response<categories[]> {
  code: number
  msg: string
  data: categories[]
}

// ---  新增分类接口 Post ---- \\

export interface PostCategoriesParams {
  "name": string,
  "category_type": category_type,
  "description": string,
  "handling_method": string,
  "icon": string,
  "color": string
}

export interface PostCategoriesResponse extends Response<categories> {
  code: number
  msg: string
  data: categories
}


// --- 获取检测详情接口 Get ---- \\
export interface GetCategoryDetailParams {
  id: number | string
}

export interface GetCategoryDetailResponse extends Response<categories> {
  code: number
  msg: string
  data: categories
}

// --- 更新检测接口 Put ---- \\
export interface UpdateCategoryParams {
  name: string
  category_type: category_type
  description: string
  handling_method: string
  icon: string
  color: string
}

export interface UpdateCategoryResponse extends Response<categories> {
  code: number
  msg: string
  data: categories
}

// --- 删除分类接口 Delete ---- \\
export interface DeleteCategoryParams {
  id: number | string
}

export interface DeleteCategoryResponse extends Response<null> {
  code: number
  msg: string
  data: null
}