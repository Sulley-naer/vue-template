export * from './apis'
export * from './apis/auth'
export * from './components/provider'

export interface Response<T> {
  code: number
  msg: string
  data: T
}
