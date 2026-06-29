<template>
  <view class="splash-container">
    <view class="brand-section">
      <view class="logo-wrapper">
        <view class="logo-icon">
          <image src="https://prototype-prod-1254106194.cos.ap-beijing.myqcloud.com/calicat/file/3a15/3839/1cb8.webp" mode="aspectFit" />
        </view>
      </view>
      <view class="brand-name">稳啦</view>
      <view class="slogan">面试复盘，稳稳拿捏</view>
      <view class="subtitle">每一次复盘，都是下一次的底气</view>
    </view>
    
    <view class="loading-section">
      <view class="loading-dots">
        <view class="dot dot-1"></view>
        <view class="dot dot-2"></view>
        <view class="dot dot-3"></view>
      </view>
      <view class="loading-text">正在准备中...</view>
      <view class="version">v1.0.0</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { authStore } from '@/stores/auth'
import { Navigator } from '@/utils/navigator'

onMounted(() => {
  setTimeout(() => {
    if (authStore.isAuthorized) {
      Navigator.replaceToHome()
    } else {
      Navigator.replaceToGuide()
    }
  }, 2000)
})
</script>

<style lang="scss" scoped>
.splash-container {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, rgba(232, 242, 255, 1) 0%, rgba(255, 255, 255, 1) 100%);
}

.brand-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: 120rpx;
  padding-bottom: 60rpx;
}

.logo-wrapper {
  width: 160rpx;
  height: 160rpx;
  background: linear-gradient(135deg, rgba(22, 119, 255, 1) 0%, rgba(64, 150, 255, 1) 100%);
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 16rpx 48rpx rgba(22, 119, 255, 0.35);
}

.logo-icon {
  width: 100%;
  height: 100%;
  border-radius: 40rpx;
  overflow: hidden;
  
  image {
    width: 100%;
    height: 100%;
  }
}

.brand-name {
  margin-top: 48rpx;
  font-size: 72rpx;
  font-weight: 700;
  color: rgba(22, 119, 255, 1);
  line-height: 1.2;
}

.slogan {
  margin-top: 16rpx;
  font-size: 30rpx;
  font-weight: 400;
  color: rgba(107, 122, 144, 1);
  line-height: 1.2;
}

.subtitle {
  margin-top: 24rpx;
  font-size: 26rpx;
  font-weight: 300;
  color: rgba(156, 168, 184, 1);
  line-height: 1.2;
}

.loading-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 32rpx;
  padding-bottom: 120rpx;
}

.loading-dots {
  display: flex;
  align-items: center;
  gap: 12rpx;
}

.dot {
  width: 18rpx;
  height: 16rpx;
  border-radius: 9999rpx;
}

.dot-1 {
  background: rgba(22, 119, 255, 1);
  animation: dotPulse 1.4s infinite ease-in-out;
}

.dot-2 {
  background: rgba(145, 202, 255, 1);
  animation: dotPulse 1.4s infinite ease-in-out 0.2s;
}

.dot-3 {
  background: rgba(200, 226, 255, 1);
  animation: dotPulse 1.4s infinite ease-in-out 0.4s;
}

@keyframes dotPulse {
  0%, 80%, 100% {
    transform: scale(0.6);
    opacity: 0.5;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.loading-text {
  margin-top: 32rpx;
  font-size: 26rpx;
  font-weight: 400;
  color: rgba(156, 168, 184, 1);
  line-height: 1.2;
}

.version {
  margin-top: 96rpx;
  font-size: 22rpx;
  font-weight: 300;
  color: rgba(192, 200, 212, 1);
  line-height: 1.2;
}
</style>