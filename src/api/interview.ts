import type { ApiResponse } from './request'
import { Storage } from '@/utils/storage'

export interface Interview {
  id: string
  companyName: string
  position: string
  round: 'first' | 'second' | 'final'
  interviewer: string
  type: 'online' | 'offline' | 'phone'
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled'
  startTime: string
  endTime: string
  location: string
  contactPhone: string
  contactEmail: string
  remark: string
  jobDescription: string
  questions?: Question[]
  resumeId?: string
  createdAt: string
  updatedAt: string
}

export interface InterviewListParams {
  page: number
  pageSize: number
  status?: string
  type?: string
  companyName?: string
  position?: string
  startTime?: string
  endTime?: string
}

export interface InterviewListResponse {
  list: Interview[]
  total: number
  page: number
  pageSize: number
}

export interface InterviewDetailResponse extends Interview {
  questions?: Question[]
  analysis?: AnalysisResult
}

export interface Question {
  id: number
  question: string
  answer: string
}

export interface AnalysisResult {
  totalScore: number
  strengths: string[]
  weaknesses: string[]
  suggestions: string[]
}

export const interviewApi = {
  getList(params: InterviewListParams): Promise<ApiResponse<InterviewListResponse>> {
    let filteredList = Storage.getInterviewList()
    
    if (params.status) {
      filteredList = filteredList.filter(item => item.status === params.status)
    }
    
    if (params.type) {
      filteredList = filteredList.filter(item => item.type === params.type)
    }
    
    if (params.companyName) {
      filteredList = filteredList.filter(item => 
        item.companyName.toLowerCase().includes(params.companyName!.toLowerCase())
      )
    }
    
    if (params.position) {
      filteredList = filteredList.filter(item => 
        item.position.toLowerCase().includes(params.position!.toLowerCase())
      )
    }
    
    const total = filteredList.length
    const start = (params.page - 1) * params.pageSize
    const end = start + params.pageSize
    const list = filteredList.slice(start, end)
    
    return Promise.resolve({
      code: 200,
      message: 'success',
      data: {
        list,
        total,
        page: params.page,
        pageSize: params.pageSize
      }
    })
  },

  getDetail(id: string): Promise<ApiResponse<InterviewDetailResponse>> {
    const interview = Storage.getInterviewById(id)
    if (!interview) {
      return Promise.reject({ code: 404, message: '未找到记录' })
    }
    
    return Promise.resolve({
      code: 200,
      message: 'success',
      data: interview as InterviewDetailResponse
    })
  },

  create(data: Omit<Interview, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Interview>> {
    const newInterview: Interview = {
      ...data,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    Storage.addInterview(newInterview)
    
    return Promise.resolve({
      code: 200,
      message: '创建成功',
      data: newInterview
    })
  },

  update(id: string, data: Partial<Omit<Interview, 'id' | 'createdAt'>>): Promise<ApiResponse<Interview>> {
    const interview = Storage.getInterviewById(id)
    if (!interview) {
      return Promise.reject({ code: 404, message: '未找到记录' })
    }
    
    const updatedInterview = {
      ...interview,
      ...data,
      updatedAt: new Date().toISOString()
    }
    Storage.updateInterview(updatedInterview)
    
    return Promise.resolve({
      code: 200,
      message: '更新成功',
      data: updatedInterview
    })
  },

  delete(id: string): Promise<ApiResponse<void>> {
    Storage.deleteInterview(id)
    
    return Promise.resolve({
      code: 200,
      message: '删除成功',
      data: undefined as any
    })
  }
}
