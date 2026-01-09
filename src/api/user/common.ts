import type { CaptchaResponse, LoginReq, LoginResponse } from '@/types/apis'
import type { detectionResponse, PostDetectionBody } from '@/types/apis/user/common'
import serviceAxios from '@/http'

export function getDetection(): Promise<detectionResponse> {
  return serviceAxios({
    url: '/malicious/realtime-detection/',
    method: 'get',
  })
}

export function postDetection(data: PostDetectionBody): Promise<detectionResponse> {
  return serviceAxios({
    url: '/malicious/realtime-detection/',
    method: 'post',
    data,
  })
}

export function Login(data: LoginReq): Promise<LoginResponse> {
  return serviceAxios({
    url: '/user/login/',
    method: 'post',
    data,
  })
}

export function getCaptCha(): Promise<CaptchaResponse> {
  return serviceAxios({
    url: '/user/captcha/',
    method: 'Get',
  })
}
