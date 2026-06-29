export const StatusCode = {
  SUCCESS: 200,
  AUTH_ERROR: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,

  getMessage(code: number): string {
    const messages: Record<number, string> = {
      [this.SUCCESS]: '操作成功',
      [this.AUTH_ERROR]: '登录已过期，请重新登录',
      [this.FORBIDDEN]: '暂无权限访问',
      [this.NOT_FOUND]: '资源不存在',
      [this.SERVER_ERROR]: '服务器内部错误'
    }
    return messages[code] || '未知错误'
  }
}

export const InterviewStatus = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',

  getLabel(status: string): string {
    const labels: Record<string, string> = {
      [this.PENDING]: '待面试',
      [this.IN_PROGRESS]: '进行中',
      [this.COMPLETED]: '已完成',
      [this.CANCELLED]: '已取消'
    }
    return labels[status] || status
  },

  getColor(status: string): string {
    const colors: Record<string, string> = {
      [this.PENDING]: '#FAAD14',
      [this.IN_PROGRESS]: '#1677FF',
      [this.COMPLETED]: '#52C41A',
      [this.CANCELLED]: '#999999'
    }
    return colors[status] || '#999999'
  }
}

export const InterviewType = {
  ONLINE: 'online',
  OFFLINE: 'offline',
  PHONE: 'phone',

  getLabel(type: string): string {
    const labels: Record<string, string> = {
      [this.ONLINE]: '线上',
      [this.OFFLINE]: '线下',
      [this.PHONE]: '电话'
    }
    return labels[type] || type
  }
}