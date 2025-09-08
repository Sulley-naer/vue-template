import { type Response } from "../../factory";

// ---  实时检测接口 Get ---- \\

export interface GetDetection {
  status: string;
  current_config: null;
  recent_detections: RecentDetection[];
  active_threats: number;
  detection_rate: number;
}

export interface RecentDetection {
  id: number;
  ip_address: string;
  username: string;
  login_time: Date;
  risk_score: number;
  risk_level: string;
  risk_level_display: string;
  is_malicious: boolean;
  location: string;
  status: string;
  status_display: string;
  created_at: Date;
}

export interface detectionResponse extends Response<GetDetection> {
  code: number
  msg: string
  data: GetDetection
}

// --- 实时检测 Post --- \\

export interface PostDetectionBody {
  "ip_address": string,
  "username": string,
  "login_time": string,
  "user_agent": string,
  "location": string
}

export interface PostDetection {
  success: boolean;
  detection_record: DetectionRecord;
  prediction: Prediction;
}

export interface DetectionRecord {
  id: number;
  risk_level_display: string;
  status_display: string;
  ip_address: string;
  username: string;
  login_time: Date;
  risk_score: number;
  risk_level: string;
  is_malicious: boolean;
  detection_features: DetectionFeatures;
  user_agent: string;
  location: string;
  status: string;
  notes: string;
  created_at: Date;
  updated_at: Date;
}

export interface DetectionFeatures {
  method: string;
  confidence: number;
}

export interface Prediction {
  is_malicious: boolean;
  risk_score: number;
  risk_level: string;
  confidence: number;
  method: string;
}


