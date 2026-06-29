<template>
  <view class="analysis-loading-page">
    <NavBar title="面试复盘" :showBack="true" />
    
    <view class="loading-content">
      <view class="loading-ring">
        <view class="ring-wrapper">
          <view class="ring-bg"></view>
          <view class="ring-progress"></view>
          <view class="ring-dot"></view>
        </view>
      </view>
      
      <view class="main-title">AI 正在复盘你的面试…</view>
      
      <view class="step-list">
        <view class="step-item" :class="{ active: currentStep >= 0 }">
          <view class="step-dot"></view>
          <text class="step-text">正在拆解问答结构…</text>
        </view>
        <view class="step-item" :class="{ active: currentStep >= 1 }">
          <view class="step-dot"></view>
          <text class="step-text">正在识别待改进点…</text>
        </view>
        <view class="step-item" :class="{ active: currentStep >= 2 }">
          <view class="step-dot"></view>
          <text class="step-text">正在生成改进建议…</text>
        </view>
        <view class="step-item" :class="{ active: currentStep >= 3 }">
          <view class="step-dot"></view>
          <text class="step-text">正在评估综合表现…</text>
        </view>
      </view>
      
      <view class="time-estimate">
        <text class="time-icon">⏱</text>
        <text class="time-text">约需 30-60 秒</text>
      </view>
      
      <view class="auto-jump-tip">
        <text class="jump-icon">✓</text>
        <text class="jump-text">分析完成后自动跳转至复盘报告</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import NavBar from '@/components/NavBar.vue'
import { Navigator } from '@/utils/navigator'

const currentStep = ref(0)
let timer: any = null
let interviewId = ''

onMounted(() => {
  const pages = getCurrentPages()
  const currentPage = pages[pages.length - 1]
  const options = (currentPage as any).$page?.options || {}
  interviewId = options.id || ''
  
  startSimulation()
})

onUnmounted(() => {
  if (timer) {
    clearInterval(timer)
  }
})

const startSimulation = () => {
  let step = 0
  timer = setInterval(() => {
    step++
    currentStep.value = step
    if (step >= 4) {
      clearInterval(timer)
      setTimeout(() => {
        if (interviewId) {
          Navigator.toAnalysisDetail(interviewId)
        } else {
          Navigator.back()
        }
      }, 1000)
    }
  }, 1500)
}
</script>

<style lang="scss" scoped>
.analysis-loading-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding-top: 160rpx;
  padding-left: 32rpx;
  padding-right: 32rpx;
}

.loading-ring {
  width: 160rpx;
  height: 160rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  
  .ring-wrapper {
    position: relative;
    width: 128rpx;
    height: 128rpx;
    
    .ring-bg {
      position: absolute;
      width: 128rpx;
      height: 128rpx;
      border: 8rpx solid #EEEEEE;
      border-radius: 50%;
      box-sizing: border-box;
    }
    
    .ring-progress {
      position: absolute;
      width: 128rpx;
      height: 128rpx;
      border: 8rpx solid transparent;
      border-top-color: #1677FF;
      border-right-color: #1677FF;
      border-radius: 50%;
      box-sizing: border-box;
      animation: spin 1s linear infinite;
    }
    
    .ring-dot {
      position: absolute;
      top: 0;
      left: 50%;
      transform: translateX(-50%);
      width: 24rpx;
      height: 24rpx;
      background: #1677FF;
      border-radius: 50%;
    }
  }
}

@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

.main-title {
  margin-top: 64rpx;
  font-size: 36rpx;
  font-weight: 600;
  color: #1A1A1A;
  line-height: 1.2;
}

.step-list {
  margin-top: 32rpx;
  display: flex;
  flex-direction: column;
  gap: 16rpx;
  align-self: center;
  padding-left: 40rpx;
  
  .step-item {
    display: flex;
    align-items: center;
    gap: 16rpx;
    
    .step-dot {
      width: 14rpx;
      height: 12rpx;
      background: #DDDDDD;
      border-radius: 6rpx;
    }
    
    .step-text {
      font-size: 28rpx;
      color: #BBBBBB;
      line-height: 1.2;
    }
    
    &.active {
      .step-dot {
        background: #1677FF;
      }
      
      .step-text {
        color: #1677FF;
        font-weight: 500;
      }
    }
  }
}

.time-estimate {
  margin-top: 48rpx;
  display: flex;
  align-items: center;
  gap: 12rpx;
  
  .time-icon {
    font-size: 32rpx;
    color: #999999;
  }
  
  .time-text {
    font-size: 26rpx;
    color: #999999;
    line-height: 1.2;
  }
}

.auto-jump-tip {
  margin-top: 80rpx;
  display: flex;
  align-items: center;
  gap: 12rpx;
  
  .jump-icon {
    font-size: 32rpx;
    color: #52C41A;
  }
  
  .jump-text {
    font-size: 24rpx;
    color: #52C41A;
    line-height: 1.2;
  }
}
</style>
