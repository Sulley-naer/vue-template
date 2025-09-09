import { type Response } from "../../factory";

// --- 获取检测记录列表接口 Get ---- \\
export interface GetDetectionRecordsParams {
  detection_type?: string; // 按检测类型筛选
  start_date?: string; // 开始日期
  end_date?: string; // 结束日期
}

export interface Pagination {
  current_page: number; // 当前页码
  page_size: number; // 每页记录数
  total_pages: number; // 总页数
  total_count: number; // 总记录数
  has_next: boolean; // 是否有下一页
  has_previous: boolean; // 是否有上一页
}

export interface DetectionRecord {
  id: number;
  user_name: string;
  detection_type: string;
  original_file: string;
  result_image: string | null;
  detected_category: number | null;
  category_name: string | null;
  detected_item: number | null;
  item_name: string | null;
  confidence: number;
  processing_time: number;
  is_correct: boolean | null;
  user_feedback: string;
  detection_data: Record<string, any>;
  created_at: string;
}

export interface GetDetectionRecordsResponse extends Response<{
  records: DetectionRecord[];
  pagination: Pagination;
}> {
  code: number;
  msg: string;
  data: {
    records: DetectionRecord[];
    pagination: Pagination;
  };
}

// --- 删除检测记录接口 Delete ---- \\
export interface DeleteDetectionRecordParams {
  id: number | string; // 检测记录ID
}

export interface DeleteDetectionRecordResponse extends Response<null> {
  code: number;
  msg: string;
  data: null;
}