export * from './apis'
export * from './apis/admin'
export * from './apis/ai'
export * from './apis/auth'
export * from './apis/config'
export * from './apis/files'
export * from './apis/knowledge'
export * from './apis/logs'
export * from './apis/notification'
export * from './apis/user'
export * from './apis/userinfo'
export * from './components/provider'

export interface Response<T> {
  code: number
  msg: string
  data: T
}
