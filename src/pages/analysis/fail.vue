<template>
  <view class="analysis-fail-page">
    <NavBar title="面试复盘" :showBack="true" />
    
    <view class="fail-content">
      <view class="fail-icon">
        <text class="icon-text">!</text>
      </view>
      
      <view class="error-title">分析失败</view>
      <view class="error-desc">网络异常，请检查网络后重试</view>
      
      <view class="retry-btn" @click="handleRetry">
        <text class="retry-icon">↻</text>
        <text class="retry-text">重新分析</text>
      </view>
      
      <view class="back-link" @click="handleBack">
        <text class="back-text">返回修改内容</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import NavBar from '@/components/NavBar.vue'
import { Navigator } from '@/utils/navigator'

let interviewId = ''

onMounted(() => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  const options = (currentPage as any).$page?.options || {}
  interviewId = options.id || ''
})

const handleRetry = () => {
  if (interviewId) {
    Navigator.replaceToAnalysisLoading(interviewId)
  }
}

const handleBack = () => {
  Navigator.back()
}
</script>

<style lang="scss" scoped>
.analysis-fail-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.fail-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 160rpx;
  padding-left: 32rpx;
  padding-right: 32rpx;
}

.fail-icon {
  width: 160rpx;
  height: 160rpx;
  background: #FFF0F0;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .icon-text {
    font-size: 96rpx;
    color: #FF4D4F;
    font-weight: bold;
  }
}

.error-title {
  margin-top: 48rpx;
  font-size: 36rpx;
  font-weight: 600;
  color: #1A1A1A;
  line-height: 1.2;
}

.error-desc {
  margin-top: 16rpx;
  font-size: 28rpx;
  color: #999999;
  line-height: 1.2;
}

.retry-btn {
  margin-top: 64rpx;
  height: 88rpx;
  padding-left: 80rpx;
  padding-right: 80rpx;
  background: #1677FF;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  
  .retry-icon {
    font-size: 36rpx;
    color: #FFFFFF;
  }
  
  .retry-text {
    font-size: 28rpx;
    font-weight: 500;
    color: #FFFFFF;
    line-height: 1.2;
  }
}

.back-link {
  margin-top: 32rpx;
  padding: 16rpx;
  
  .back-text {
    font-size: 28rpx;
    color: #1677FF;
    line-height: 1.2;
  }
}
</style>
