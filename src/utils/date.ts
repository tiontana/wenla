export const DateUtils = {
  format(date: Date | number | string, fmt: string = 'yyyy-MM-dd HH:mm:ss'): string {
    const d = typeof date === 'string' ? new Date(date) : 
              typeof date === 'number' ? new Date(date) : date
    
    const o: Record<string, number> = {
      'M+': d.getMonth() + 1,
      'd+': d.getDate(),
      'H+': d.getHours(),
      'm+': d.getMinutes(),
      's+': d.getSeconds(),
      'q+': Math.floor((d.getMonth() + 3) / 3),
      'S': d.getMilliseconds()
    }
    
    if (/(y+)/.test(fmt)) {
      fmt = fmt.replace(RegExp.$1, (d.getFullYear() + '').substr(4 - RegExp.$1.length))
    }
    
    for (const k in o) {
      if (new RegExp('(' + k + ')').test(fmt)) {
        fmt = fmt.replace(RegExp.$1, 
          RegExp.$1.length === 1 
            ? o[k].toString() 
            : ('00' + o[k]).substr(('' + o[k]).length)
        )
      }
    }
    
    return fmt
  },

  formatDate(date: Date | number | string): string {
    return this.format(date, 'yyyy-MM-dd')
  },

  formatDateTime(date: Date | number | string): string {
    return this.format(date, 'yyyy-MM-dd HH:mm')
  },

  formatTime(date: Date | number | string): string {
    return this.format(date, 'HH:mm')
  },

  getToday(): string {
    return this.formatDate(new Date())
  },

  getYesterday(): string {
    const d = new Date()
    d.setDate(d.getDate() - 1)
    return this.formatDate(d)
  },

  getWeekAgo(): string {
    const d = new Date()
    d.setDate(d.getDate() - 7)
    return this.formatDate(d)
  },

  isToday(date: Date | number | string): boolean {
    const d = typeof date === 'string' ? new Date(date) : 
              typeof date === 'number' ? new Date(date) : date
    const today = new Date()
    return d.getDate() === today.getDate() &&
           d.getMonth() === today.getMonth() &&
           d.getFullYear() === today.getFullYear()
  },

  isYesterday(date: Date | number | string): boolean {
    const d = typeof date === 'string' ? new Date(date) : 
              typeof date === 'number' ? new Date(date) : date
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    return d.getDate() === yesterday.getDate() &&
           d.getMonth() === yesterday.getMonth() &&
           d.getFullYear() === yesterday.getFullYear()
  },

  getDaysDiff(date1: Date | number | string, date2: Date | number | string): number {
    const d1 = typeof date1 === 'string' ? new Date(date1) : 
               typeof date1 === 'number' ? new Date(date1) : date1
    const d2 = typeof date2 === 'string' ? new Date(date2) : 
               typeof date2 === 'number' ? new Date(date2) : date2
    const diff = d1.getTime() - d2.getTime()
    return Math.floor(diff / (1000 * 60 * 60 * 24))
  },

  getRelativeTime(date: Date | number | string): string {
    const d = typeof date === 'string' ? new Date(date) : 
              typeof date === 'number' ? new Date(date) : date
    const now = new Date()
    const diff = now.getTime() - d.getTime()
    
    const minute = 60 * 1000
    const hour = 60 * minute
    const day = 24 * hour
    const week = 7 * day
    const month = 30 * day
    
    if (diff < minute) {
      return '刚刚'
    } else if (diff < hour) {
      return `${Math.floor(diff / minute)}分钟前`
    } else if (diff < day) {
      return `${Math.floor(diff / hour)}小时前`
    } else if (diff < week) {
      return `${Math.floor(diff / day)}天前`
    } else if (diff < month) {
      return `${Math.floor(diff / week)}周前`
    } else {
      return this.formatDate(d)
    }
  }
}