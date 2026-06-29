export const Navigator = {
  switchTab(key: 'home' | 'analysis' | 'profile') {
    const paths: Record<string, string> = {
      home: '/pages/home/index',
      analysis: '/pages/analysis/index',
      profile: '/pages/profile/index'
    }
    uni.reLaunch({ url: paths[key] })
  },
  
  toHome() {
    this.switchTab('home')
  },
  
  toGuide() {
    uni.navigateTo({ url: '/pages/guide/index' })
  },
  
  toAuth() {
    uni.reLaunch({ url: '/pages/auth/index' })
  },
  
  toSplash() {
    uni.reLaunch({ url: '/pages/splash/index' })
  },
  
  toWelcome() {
    uni.navigateTo({ url: '/pages/welcome/index' })
  },
  
  toInterviewList() {
    uni.navigateTo({ url: '/pages/interview/list' })
  },
  
  toInterviewDetail(id: string) {
    uni.navigateTo({ url: `/pages/interview/detail?id=${id}` })
  },
  
  toInterviewEdit(id?: string) {
    const url = id ? `/pages/interview/edit?id=${id}` : '/pages/interview/edit'
    uni.navigateTo({ url })
  },
  
  toAnalysis() {
    this.switchTab('analysis')
  },
  
  toAnalysisDetail(id: string) {
    uni.navigateTo({ url: `/pages/analysis/detail?id=${id}` })
  },
  
  toAnalysisLoading(id: string) {
    uni.navigateTo({ url: `/pages/analysis/loading?id=${id}` })
  },
  
  replaceToAnalysisLoading(id: string) {
    uni.redirectTo({ url: `/pages/analysis/loading?id=${id}` })
  },
  
  toAnalysisFail(id: string) {
    uni.navigateTo({ url: `/pages/analysis/fail?id=${id}` })
  },
  
  toProfile() {
    this.switchTab('profile')
  },
  
  toResumeList() {
    uni.navigateTo({ url: '/pages/resume/list' })
  },
  
  toUploadResume() {
    uni.navigateTo({ url: '/pages/resume/upload' })
  },
  
  toSettings() {
    uni.navigateTo({ url: '/pages/settings/index' })
  },
  
  replaceToHome() {
    this.switchTab('home')
  },
  
  replaceToGuide() {
    uni.redirectTo({ url: '/pages/guide/index' })
  },
  
  replaceToAuth() {
    uni.reLaunch({ url: '/pages/auth/index' })
  },
  
  replaceToWelcome() {
    uni.redirectTo({ url: '/pages/welcome/index' })
  },
  
  replaceToInterviewList() {
    uni.redirectTo({ url: '/pages/interview/list' })
  },
  
  back(delta: number = 1) {
    uni.navigateBack({ delta })
  },
  
  reLaunch(url: string) {
    uni.reLaunch({ url })
  }
}