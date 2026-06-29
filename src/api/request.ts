import type { AxiosRequestConfig, AxiosResponse } from 'axios'

export interface ApiResponse<T = any> {
  code: number
  message: string
  data: T
}

export interface ApiConfig extends AxiosRequestConfig {
  showLoading?: boolean
  showError?: boolean
}

const BASE_URL = '/api'

const request = <T = any>(config: ApiConfig): Promise<ApiResponse<T>> => {
  return new Promise((resolve, reject) => {
    const { showLoading = true, showError = true, ...axiosConfig } = config
    
    if (showLoading) {
      uni.showLoading({ title: '加载中...' })
    }
    
    uni.request({
      url: `${BASE_URL}${axiosConfig.url}`,
      method: axiosConfig.method || 'GET',
      data: axiosConfig.data,
      header: {
        'Content-Type': 'application/json',
        ...axiosConfig.headers
      },
      success: (res: any) => {
        if (showLoading) {
          uni.hideLoading()
        }
        
        const response = res.data as ApiResponse<T>
        
        if (response.code === 200) {
          resolve(response)
        } else {
          if (showError) {
            uni.showToast({
              title: response.message || '请求失败',
              icon: 'none'
            })
          }
          reject(response)
        }
      },
      fail: (err: any) => {
        if (showLoading) {
          uni.hideLoading()
        }
        
        if (showError) {
          uni.showToast({
            title: '网络请求失败',
            icon: 'none'
          })
        }
        reject(err)
      }
    })
  })
}

export const get = <T = any>(url: string, params?: any, config?: Omit<ApiConfig, 'url' | 'method'>): Promise<ApiResponse<T>> => {
  return request({
    url,
    method: 'GET',
    data: params,
    ...config
  })
}

export const post = <T = any>(url: string, data?: any, config?: Omit<ApiConfig, 'url' | 'method'>): Promise<ApiResponse<T>> => {
  return request({
    url,
    method: 'POST',
    data,
    ...config
  })
}

export const put = <T = any>(url: string, data?: any, config?: Omit<ApiConfig, 'url' | 'method'>): Promise<ApiResponse<T>> => {
  return request({
    url,
    method: 'PUT',
    data,
    ...config
  })
}

export const del = <T = any>(url: string, data?: any, config?: Omit<ApiConfig, 'url' | 'method'>): Promise<ApiResponse<T>> => {
  return request({
    url,
    method: 'DELETE',
    data,
    ...config
  })
}