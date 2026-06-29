import type { ApiResponse } from './request'

export interface AnalysisData {
  totalInterviews: number
  completedInterviews: number
  pendingInterviews: number
  avgScore: number
  scoreTrend: ScoreItem[]
  companyStats: CompanyStat[]
  positionStats: PositionStat[]
}

export interface ScoreItem {
  date: string
  score: number
  count: number
}

export interface CompanyStat {
  companyName: string
  count: number
  avgScore: number
}

export interface PositionStat {
  position: string
  count: number
  avgScore: number
}

export const analysisApi = {
  getOverview(): Promise<ApiResponse<AnalysisData>> {
    return Promise.resolve({
      code: 200,
      message: 'success',
      data: {
        totalInterviews: 28,
        completedInterviews: 22,
        pendingInterviews: 6,
        avgScore: 78.5,
        scoreTrend: [
          { date: '第1周', score: 65, count: 3 },
          { date: '第2周', score: 70, count: 4 },
          { date: '第3周', score: 75, count: 5 },
          { date: '第4周', score: 78, count: 6 },
          { date: '第5周', score: 82, count: 5 },
          { date: '第6周', score: 85, count: 5 }
        ],
        companyStats: [
          { companyName: '字节跳动', count: 4, avgScore: 85 },
          { companyName: '阿里巴巴', count: 3, avgScore: 82 },
          { companyName: '腾讯', count: 3, avgScore: 78 },
          { companyName: '美团', count: 2, avgScore: 75 },
          { companyName: '京东', count: 2, avgScore: 72 }
        ],
        positionStats: [
          { position: '前端开发', count: 12, avgScore: 80 },
          { position: '高级前端', count: 8, avgScore: 85 },
          { position: '前端工程师', count: 8, avgScore: 75 }
        ]
      }
    })
  }
}