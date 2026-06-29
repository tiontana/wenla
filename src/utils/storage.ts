export const Storage = {
  set(key: string, value: any): void {
    try {
      const data = typeof value === 'string' ? value : JSON.stringify(value)
      uni.setStorageSync(key, data)
    } catch (e) {
      console.error('Storage.set error:', e)
    }
  },

  get<T = any>(key: string, defaultValue?: T): T | undefined {
    try {
      const data = uni.getStorageSync(key)
      if (data === '') return defaultValue
      try {
        return JSON.parse(data)
      } catch {
        return data as T
      }
    } catch (e) {
      console.error('Storage.get error:', e)
      return defaultValue
    }
  },

  remove(key: string): void {
    try {
      uni.removeStorageSync(key)
    } catch (e) {
      console.error('Storage.remove error:', e)
    }
  },

  clear(): void {
    try {
      uni.clearStorageSync()
    } catch (e) {
      console.error('Storage.clear error:', e)
    }
  },

  has(key: string): boolean {
    try {
      const data = uni.getStorageSync(key)
      return data !== '' && data !== null && data !== undefined
    } catch (e) {
      return false
    }
  },

  // ============ 简历管理 ============
  getResumeList(): any[] {
    return this.get('resumeList', []) || []
  },

  addResume(resume: any): void {
    const list = this.getResumeList()
    list.unshift(resume)
    this.set('resumeList', list)
  },

  updateResume(resume: any): void {
    const list = this.getResumeList()
    const index = list.findIndex((r: any) => r.id === resume.id)
    if (index !== -1) {
      list[index] = { ...list[index], ...resume }
      this.set('resumeList', list)
    }
  },

  deleteResume(id: string): void {
    const list = this.getResumeList()
    const filtered = list.filter((r: any) => r.id !== id)
    this.set('resumeList', filtered)
  },

  getResumeById(id: string): any | null {
    const list = this.getResumeList()
    return list.find((r: any) => r.id === id) || null
  },

  // ============ 面试管理 ============
  getInterviewList(): any[] {
    return this.get('interviewList', []) || []
  },

  addInterview(interview: any): void {
    const list = this.getInterviewList()
    list.unshift(interview)
    this.set('interviewList', list)
  },

  updateInterview(interview: any): void {
    const list = this.getInterviewList()
    const index = list.findIndex((i: any) => i.id === interview.id)
    if (index !== -1) {
      list[index] = { ...list[index], ...interview }
      this.set('interviewList', list)
    }
  },

  deleteInterview(id: string): void {
    const list = this.getInterviewList()
    const filtered = list.filter((i: any) => i.id !== id)
    this.set('interviewList', filtered)
  },

  getInterviewById(id: string): any | null {
    const list = this.getInterviewList()
    return list.find((i: any) => i.id === id) || null
  }
}