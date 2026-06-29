<template>
  <view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
    <view class="nav-bar-content">
      <view class="nav-bar-left" @click="handleBack" v-if="showBack">
        <text class="back-icon">‹</text>
      </view>
      <view class="nav-bar-left" v-else></view>
      
      <view class="nav-bar-title">{{ title }}</view>
      
      <view class="nav-bar-right">
        <slot name="right"></slot>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = withDefaults(defineProps<{
  title: string
  showBack?: boolean
}>(), {
  showBack: false
})

const statusBarHeight = ref(0)

uni.getSystemInfo({
  success: (res) => {
    statusBarHeight.value = res.statusBarHeight || 0
  }
})

const handleBack = () => {
  uni.navigateBack({ delta: 1 })
}
</script>

<style lang="scss" scoped>
.nav-bar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 999;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.98) 0%, rgba(255, 255, 255, 0.95) 100%);
  backdrop-filter: blur(10px);
  touch-action: none;
  
  .nav-bar-content {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 88rpx;
    padding: 0 32rpx;
  }
  
  .nav-bar-left {
    width: 120rpx;
    display: flex;
    align-items: center;
    
    .back-icon {
      font-size: 56rpx;
      color: #1A1A1A;
      line-height: 1;
      font-weight: 300;
    }
  }
  
  .nav-bar-title {
    flex: 1;
    text-align: center;
    font-size: 36rpx;
    font-weight: 600;
    color: #1A1A1A;
    letter-spacing: 2rpx;
  }
  
  .nav-bar-right {
    width: 120rpx;
    display: flex;
    align-items: center;
    justify-content: flex-end;
  }
}
</style>