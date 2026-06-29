import { reactive } from 'vue'

interface AuthState {
  isAuthorized: boolean
  hasSeenGuide: boolean
  userInfo: {
    nickname?: string
    avatar?: string
  }
}

export const authStore = reactive<AuthState>({
  isAuthorized: false,
  hasSeenGuide: false,
  userInfo: {}
})

export const authActions = {
  setAuthorized(authorized: boolean) {
    authStore.isAuthorized = authorized
  },
  
  setHasSeenGuide(seen: boolean) {
    authStore.hasSeenGuide = seen
  },
  
  setUserInfo(info: { nickname?: string; avatar?: string }) {
    authStore.userInfo = { ...authStore.userInfo, ...info }
  },
  
  login() {
    authStore.isAuthorized = true
    authStore.userInfo = {
      nickname: '用户',
      avatar: ''
    }
  },
  
  logout() {
    authStore.isAuthorized = false
    authStore.userInfo = {}
  }
}