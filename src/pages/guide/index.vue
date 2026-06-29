<template>
  <view class="guide-container">
    <swiper 
      class="guide-swiper" 
      :current="currentIndex" 
      @change="onSwiperChange"
      @touchstart="onTouchStart"
      @touchmove="onTouchMove"
      @touchend="onTouchEnd"
      :indicator-dots="false"
      :circular="false"
      :duration="300"
    >
      <swiper-item class="screen">
        <view class="screen-content">
          <view class="illustration-area">
            <image src="https://prototype-prod-1254106194.cos.ap-beijing.myqcloud.com/calicat/file/2066913747497443328/canvas/image/2066913747497443328.png" mode="widthFix" class="illustration-img" />
          </view>
          
          <view class="content-area">
            <text class="title">真实面试，AI 帮你复盘</text>
            <text class="desc">上传面试内容，AI 自动拆解问答</text>
            <text class="desc">生成结构化复盘报告</text>
          </view>
          
          <view class="nav-area">
            <view class="indicators">
              <view class="indicator active"></view>
              <view class="indicator"></view>
              <view class="indicator"></view>
            </view>
            <view class="btn-group">
              <view class="btn btn-secondary" :class="{ disabled: isSwiping }" @click="skipToWelcome">跳过</view>
              <view class="btn btn-primary" :class="{ disabled: isSwiping }" @click="handleNext">下一步</view>
            </view>
          </view>
        </view>
      </swiper-item>

      <swiper-item class="screen">
        <view class="screen-content">
          <view class="illustration-area">
            <image src="https://prototype-prod-1254106194.cos.ap-beijing.myqcloud.com/calicat/file/2066913749716230144/canvas/image/2066913749716230144.png" mode="widthFix" class="illustration-img" />
          </view>
          
          <view class="content-area">
            <text class="title">拆解问答，给出推荐回答</text>
            <text class="desc">逐题分析你的回答质量</text>
            <text class="desc">提供专业改进建议与推荐回答</text>
          </view>
          
          <view class="nav-area">
            <view class="indicators">
              <view class="indicator"></view>
              <view class="indicator active"></view>
              <view class="indicator"></view>
            </view>
            <view class="btn-group">
              <view class="btn btn-secondary" :class="{ disabled: isSwiping }" @click="skipToWelcome">跳过</view>
              <view class="btn btn-primary" :class="{ disabled: isSwiping }" @click="handleNext">下一步</view>
            </view>
          </view>
        </view>
      </swiper-item>

      <swiper-item class="screen">
        <view class="screen-content">
          <view class="illustration-area">
            <image src="https://prototype-prod-1254106194.cos.ap-beijing.myqcloud.com/calicat/file/2066913751204487168/canvas/image/2066913751204487168.png" mode="widthFix" class="illustration-img" />
          </view>
          
          <view class="content-area">
            <text class="title">沉淀记录，持续进步</text>
            <text class="desc">积累每次面试复盘数据</text>
            <text class="desc">追踪成长轨迹，见证能力提升</text>
          </view>
          
          <view class="nav-area">
            <view class="indicators">
              <view class="indicator"></view>
              <view class="indicator"></view>
              <view class="indicator active"></view>
            </view>
            <view class="btn-group btn-group-center">
              <view class="btn btn-primary btn-confirm" :class="{ disabled: isSwiping }" @click="goToWelcome">确定</view>
            </view>
          </view>
        </view>
      </swiper-item>
    </swiper>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Navigator } from '@/utils/navigator'

const currentIndex = ref(0)
const isSwiping = ref(false)
const startX = ref(0)
const startY = ref(0)
const isHorizontal = ref(false)

const onSwiperChange = (e: any) => {
  currentIndex.value = e.detail.current
}

const onTouchStart = (e: any) => {
  startX.value = e.touches[0].clientX
  startY.value = e.touches[0].clientY
  isHorizontal.value = false
}

const onTouchMove = (e: any) => {
  const diffX = Math.abs(e.touches[0].clientX - startX.value)
  const diffY = Math.abs(e.touches[0].clientY - startY.value)
  
  if (diffX > 5 && !isHorizontal.value) {
    isHorizontal.value = true
  }
  
  if (isHorizontal.value) {
    isSwiping.value = true
  }
}

const onTouchEnd = () => {
  isHorizontal.value = false
  setTimeout(() => {
    isSwiping.value = false
  }, 300)
}

const skipToWelcome = () => {
  if (isSwiping.value) return
  Navigator.replaceToWelcome()
}

const handleNext = () => {
  if (isSwiping.value) return
  if (currentIndex.value < 2) {
    currentIndex.value++
  }
}

const goToWelcome = () => {
  if (isSwiping.value) return
  Navigator.replaceToWelcome()
}
</script>

<style lang="scss" scoped>
.guide-container {
  width: 100%;
  height: 100vh;
  background: rgba(255, 255, 255, 1);
}

.guide-swiper {
  width: 100%;
  height: 100%;
}

.screen {
  width: 100%;
  height: 100%;
}

.screen-content {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  padding: 0 0 40rpx 0;
  box-sizing: border-box;
  align-items: center;
  justify-content: flex-start;
}

.illustration-area {
  width: 100%;
  height: 800rpx;
  
  .illustration-img {
    width: 100%;
    height: 100%;
  }
}

.content-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 150rpx;
  
  .title {
    font-size: 48rpx;
    font-weight: 700;
    color: rgba(26, 26, 26, 1);
    line-height: 1.2;
  }
  
  .desc {
    font-size: 30rpx;
    color: rgba(153, 153, 153, 1);
    line-height: 1.2;
    margin-top: 24rpx;
  }
}

.nav-area {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 70rpx;
  width: 100%;
  
  .indicators {
    display: flex;
    gap: 16rpx;
    
    .indicator {
      width: 18rpx;
      height: 16rpx;
      border-radius: 8rpx;
      background: rgba(221, 221, 221, 1);
      
      &.active {
        background: rgba(22, 119, 255, 1);
      }
    }
  }
  
  .btn-group {
    display: flex;
    gap: 32rpx;
    margin-top: 100rpx;
    
    &.btn-group-center {
      justify-content: center;
      width: 100%;
      padding: 0 48rpx;
      box-sizing: border-box;
    }
    
    .btn {
      height: 96rpx;
      border-radius: 16rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 28rpx;
      font-weight: 500;
      transition: opacity 0.2s;
      
      &.disabled {
        opacity: 0.5;
        pointer-events: none;
      }
      
      &.btn-secondary {
        width: 260rpx;
        background: rgba(245, 245, 245, 1);
        color: rgba(153, 153, 153, 1);
      }
      
      &.btn-primary {
        width: 260rpx;
        background: rgba(22, 119, 255, 1);
        color: #ffffff;
        
        &.btn-confirm {
          width: 100%;
          max-width: 536rpx;
        }
      }
    }
  }
}
</style>