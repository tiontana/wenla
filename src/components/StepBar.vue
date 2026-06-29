<template>
  <view class="step-bar">
    <view class="step-bar-inner">
      <view class="step-line-bg"></view>
      <view 
        v-for="(step, index) in steps" 
        :key="index"
        class="step-item"
      >
        <view class="step-dot" :class="getDotClass(index)">
          <text v-if="index < current" class="ri ri-check-line"></text>
          <text v-else class="step-num">{{ index + 1 }}</text>
        </view>
        <view class="spacer"></view>
        <text class="step-label" :class="getLabelClass(index)">{{ step.label }}</text>
      </view>
      <view class="step-line-active" :style="{ width: progressWidth }"></view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface StepItem {
  label: string
}

const props = withDefaults(defineProps<{
  current?: number
}>(), {
  current: 0
})

const steps: StepItem[] = [
  { label: '基础信息' },
  { label: '面试内容' },
  { label: '关联信息' },
  { label: '确认' }
]

const progressWidth = computed(() => {
  const total = steps.length - 1
  const percent = (props.current / total) * 100
  return `${percent}%`
})

const getDotClass = (index: number) => {
  if (index < props.current) return 'step-dot-done'
  if (index === props.current) return 'step-dot-active'
  return 'step-dot-pending'
}

const getLabelClass = (index: number) => {
  if (index <= props.current) return 'step-label-active'
  return 'step-label-pending'
}
</script>

<style lang="scss" scoped>
.step-bar {
  position: fixed;
  top: calc(var(--status-bar-height, 20px) + 88rpx);
  left: 0;
  right: 0;
  width: 100%;
  background: #ffffff;
  padding: 32rpx 48rpx 24rpx;
  box-sizing: border-box;
  z-index: 998;
}

.step-bar-inner {
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  position: relative;
}

.step-line-bg {
  position: absolute;
  top: 28rpx;
  left: 56rpx;
  right: 56rpx;
  height: 4rpx;
  background: #DDDDDD;
}

.step-line-active {
  position: absolute;
  top: 28rpx;
  left: 56rpx;
  height: 4rpx;
  background: #1677FF;
  transition: width 0.3s ease;
}

.step-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  z-index: 1;
}

.step-dot {
  width: 56rpx;
  height: 56rpx;
  border-radius: 28rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  
  &.step-dot-active {
    background: #1677FF;
    
    .step-num {
      color: #ffffff;
    }
    
    .ri {
      color: #ffffff;
      font-size: 26rpx;
    }
  }
  
  &.step-dot-done {
    background: #1677FF;
    
    .ri {
      color: #ffffff;
      font-size: 26rpx;
    }
  }
  
  &.step-dot-pending {
    background: #DDDDDD;
    
    .step-num {
      color: #ffffff;
    }
  }
  
  .step-num {
    font-size: 26rpx;
    font-weight: bold;
    font-family: 'SourceHanSans-Bold', sans-serif;
  }
}

.spacer {
  width: 90rpx;
  height: 12rpx;
}

.step-label {
  font-size: 22rpx;
  line-height: 1.2;
  white-space: nowrap;
  
  &.step-label-active {
    color: #1677FF;
    font-weight: 500;
    font-family: 'SourceHanSans-Medium', sans-serif;
  }
  
  &.step-label-pending {
    color: #999999;
    font-family: 'SourceHanSans-Regular', sans-serif;
  }
}
</style>