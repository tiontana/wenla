<template>
  <view class="welcome-page">
    <view class="bg-decoration">
      <view class="circle circle-1"></view>
      <view class="circle circle-2"></view>
      <view class="circle circle-3"></view>
    </view>
    
    <view class="content-area">
      <view class="logo-wrapper">
        <image 
          class="logo-img" 
          src="https://prototype-prod-1254106194.cos.ap-beijing.myqcloud.com/calicat/file/3a15/3839/1cb8.webp" 
          mode="aspectFill" 
        />
      </view>
      
      <view class="brand-name">稳啦</view>
      <view class="slogan">面试复盘，稳稳拿捏</view>
      <view class="sub-slogan">每一次复盘，都是下一次的底气</view>
    </view>
    
    <view class="action-area">
      <view class="btn-start" @click="startApp">开始使用</view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { Navigator } from '@/utils/navigator'

const startApp = () => {
  Navigator.replaceToAuth()
}
</script>

<style lang="scss" scoped>
.welcome-page {
  width: 100%;
  height: 100vh;
  background: linear-gradient(180deg, rgba(232, 242, 255, 1) 0%, rgba(255, 255, 255, 1) 100%);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.bg-decoration {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
}

.circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(22, 119, 255, 0.06);
}

.circle-1 {
  width: 400rpx;
  height: 400rpx;
  top: 100rpx;
  right: -100rpx;
}

.circle-2 {
  width: 300rpx;
  height: 300rpx;
  top: 400rpx;
  left: -80rpx;
}

.circle-3 {
  width: 200rpx;
  height: 200rpx;
  bottom: 300rpx;
  right: 50rpx;
}

.content-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding-top: 200rpx;
  margin-top: 400rpx;
}

.logo-wrapper {
  width: 160rpx;
  height: 160rpx;
  background: linear-gradient(90deg, rgba(22, 119, 255, 1) 0%, rgba(64, 150, 255, 1) 100%);
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 16rpx 48rpx rgba(22, 119, 255, 0.35);
  overflow: hidden;
}

.logo-img {
  width: 100%;
  height: 100%;
}

.brand-name {
  margin-top: 48rpx;
  font-size: 64rpx;
  font-weight: 700;
  color: rgba(22, 119, 255, 1);
}

.slogan {
  margin-top: 12rpx;
  font-size: 32rpx;
  color: rgba(29, 43, 58, 1);
}

.sub-slogan {
  margin-top: 8rpx;
  font-size: 26rpx;
  color: rgba(140, 154, 168, 1);
}

.action-area {
  padding: 60rpx 48rpx 400rpx;
  width: 100%;
  box-sizing: border-box;
}

.btn-start {
  width: 100%;
  height: 100rpx;
  background: linear-gradient(135deg, rgba(22, 119, 255, 1) 0%, rgba(64, 150, 255, 1) 100%);
  border-radius: 50rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 34rpx;
  font-weight: 600;
  color: #ffffff;
  box-shadow: 0 12rpx 40rpx rgba(22, 119, 255, 0.35);
}
</style>