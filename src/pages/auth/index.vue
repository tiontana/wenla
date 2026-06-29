<template>
  <view class="auth-page">
    <!-- 顶部品牌区 - 全屏渐变背景 -->
    <view class="brand-section">
      <view class="logo-wrapper">
        <image 
          class="logo-img" 
          src="https://prototype-prod-1254106194.cos.ap-beijing.myqcloud.com/calicat/file/3a15/3839/1cb8.webp" 
          mode="aspectFill" 
        />
      </view>
      <view class="brand-name">稳啦</view>
      <view class="slogan">面试复盘，稳稳拿捏</view>
    </view>
    
    <!-- 内容区域 - 带边距 -->
    <view class="content-container">
      <!-- 授权说明区域 -->
      <view class="auth-section">
        <view class="auth-card">
          <view class="card-header">
            <text class="card-icon ri ri-shield-check-line"></text>
            <text class="card-title">授权说明</text>
          </view>
          
          <view class="auth-list">
            <view class="auth-item">
              <view class="auth-icon ri ri-user-3-line"></view>
              <view class="auth-content">
                <text class="auth-title">获取你的头像和昵称</text>
                <text class="auth-desc">用于展示你的个人资料，让复盘记录更有归属感</text>
              </view>
            </view>
            
            <view class="auth-item">
              <view class="auth-icon ri ri-database-2-line"></view>
              <view class="auth-content">
                <text class="auth-title">本地存储权限</text>
                <text class="auth-desc">用于保存你的复盘记录和草稿，数据安全存储在你的设备中</text>
              </view>
            </view>
            
            <view class="auth-item">
              <view class="auth-icon ri ri-notification-3-line"></view>
              <view class="auth-content">
                <text class="auth-title">消息通知（可选）</text>
                <text class="auth-desc">提醒你按时复盘、推送面试技巧，不错过每一次成长机会</text>
              </view>
            </view>
          </view>
        </view>
      </view>
      
      <!-- 协议区域 -->
      <view class="agreement-section">
        <text class="agreement-text">登录即表示同意</text>
        <text class="agreement-link">《用户协议》</text>
        <text class="agreement-text">和</text>
        <text class="agreement-link">《隐私政策》</text>
      </view>
      
      <!-- 授权按钮区域 -->
      <view class="button-section">
        <view class="btn-wechat" @click="wechatAuth">
          <view class="wechat-icon">
            <svg width="19.25" height="16.43" viewBox="-9.63 -8.22 19.25 16.43" xmlns="http://www.w3.org/2000/svg">
              <g transform="matrix(0.9167 0 0 0.9167 0 0)">
                <path style="stroke: none; fill: rgb(255,255,255); opacity: 1;" d="M 8.691 2.188 C 3.891 2.188 0 5.476 0 9.53 C 0 11.742 1.17 13.733 3.002 15.08 C 3.2106 15.2313 3.2969 15.5006 3.215 15.745 L 2.825 17.225 C 2.806 17.295 2.777 17.366 2.777 17.438 C 2.777 17.601 2.907 17.733 3.067 17.733 C 3.1266 17.7306 3.1843 17.7119 3.234 17.679 L 5.137 16.565 C 5.3501 16.429 5.6122 16.3932 5.854 16.467 C 6.7759 16.7347 7.731 16.8704 8.691 16.87 C 8.967 16.87 9.234 16.843 9.502 16.82 C 8.645 14.242 9.659 11.848 11.434 10.374 C 13.137 8.959 15.316 8.394 17.287 8.536 C 16.711 4.953 13.091 2.188 8.691 2.188 Z M 5.785 5.991 C 6.427 5.991 6.947 6.52 6.947 7.171 C 6.9491 7.4813 6.8279 7.7797 6.61 8.0007 C 6.3921 8.2216 6.0953 8.3469 5.785 8.349 C 5.4745 8.3469 5.1776 8.2214 4.9597 8.0003 C 4.7417 7.7792 4.6206 7.4805 4.623 7.17 C 4.623 6.519 5.143 5.99 5.785 5.99 Z M 11.598 5.991 C 12.24 5.991 12.76 6.52 12.76 7.171 C 12.7621 7.4813 12.6409 7.7797 12.423 8.0007 C 12.2051 8.2216 11.9083 8.3469 11.598 8.349 C 11.2877 8.3469 10.9909 8.2216 10.773 8.0007 C 10.5551 7.7797 10.4339 7.4813 10.436 7.171 C 10.436 6.52 10.956 5.991 11.598 5.991 Z M 15.568 8.976 C 12.455 8.976 9.932 11.329 9.932 14.231 C 9.932 17.133 12.455 19.486 15.568 19.486 C 16.014 19.486 16.448 19.419 16.864 19.319 C 16.9644 19.2882 17.0733 19.3028 17.162 19.359 L 18.41 20.089 C 18.4307 20.103 18.455 20.111 18.48 20.112 C 18.546 20.112 18.6 20.057 18.6 19.989 C 18.6 19.959 18.59 19.929 18.58 19.9 L 18.324 18.93 C 18.2897 18.8281 18.3258 18.7158 18.413 18.653 C 20.3 17.994 21 16.82 21 15.53 C 21 12.628 18.477 10.275 15.364 10.275 Z M 13.48 11.446 C 13.876 11.446 14.197 11.773 14.197 12.176 C 14.1989 12.3679 14.1243 12.5527 13.9898 12.6896 C 13.8554 12.8266 13.6719 12.9044 13.48 12.906 C 13.2881 12.9044 13.1046 12.8266 12.9702 12.6896 C 12.8357 12.5527 12.7611 12.3679 12.763 12.176 C 12.763 11.773 13.084 11.446 13.48 11.446 Z M 17.656 11.446 C 18.052 11.446 18.373 11.773 18.373 12.176 C 18.3749 12.3679 18.3003 12.5527 18.1658 12.6896 C 18.0314 12.8266 17.8479 12.9044 17.656 12.906 C 17.4641 12.9044 17.2806 12.8266 17.1462 12.6896 C 17.0117 12.5527 16.9371 12.3679 16.939 12.176 C 16.939 11.773 17.26 11.446 17.656 11.446 Z"/>
              </g>
            </svg>
          </view>
          <text class="btn-text-wechat">微信一键授权登录</text>
        </view>
        
        <view class="btn-phone" @click="declineAuth">
          <text class="btn-text-phone">不同意</text>
        </view>
      </view>
      
      <!-- 隐私提示 -->
      <view class="privacy-tip">
        <text class="tip-icon ri ri-lock-line"></text>
        <text class="tip-text">你的数据仅存储在本地，不会上传到云端</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { Navigator } from '@/utils/navigator'
import { authActions } from '@/stores/auth'

const wechatAuth = () => {
  authActions.login()
  Navigator.replaceToHome()
}

const declineAuth = () => {
  Navigator.replaceToWelcome()
}
</script>

<style lang="scss" scoped>
.auth-page {
  width: 100%;
  min-height: 100vh;
  background: #ffffff;
}

.brand-section {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 160rpx 0 80rpx;
  background: linear-gradient(180deg, rgba(232, 242, 255, 1) 0%, rgba(255, 255, 255, 1) 100%);
}

.content-container {
  padding: 0 28rpx;
  box-sizing: border-box;
}

.logo-wrapper {
  width: 128rpx;
  height: 128rpx;
  background: linear-gradient(90deg, rgba(22, 119, 255, 1) 0%, rgba(64, 150, 255, 1) 100%);
  border-radius: 32rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 12rpx 40rpx rgba(22, 119, 255, 0.3);
  overflow: hidden;
}

.logo-img {
  width: 100%;
  height: 100%;
}

.brand-name {
  margin-top: 32rpx;
  font-size: 56rpx;
  font-weight: 700;
  color: rgba(22, 119, 255, 1);
}

.slogan {
  margin-top: 8rpx;
  font-size: 28rpx;
  color: rgba(107, 122, 144, 1);
}

.auth-section {
  padding: 16rpx 0 48rpx;
}

.auth-card {
  background: rgba(247, 249, 252, 1);
  border: 1.4rpx solid rgba(232, 236, 242, 1);
  border-radius: 32rpx;
  padding: 48rpx;
}

.card-header {
  display: flex;
  align-items: center;
}

.card-icon {
  font-size: 40rpx;
  color: rgba(22, 119, 255, 1);
}

.card-icon.ri {
  font-family: 'remixicon' !important;
}

.card-title {
  margin-left: 16rpx;
  font-size: 32rpx;
  font-weight: 600;
  color: rgba(29, 43, 58, 1);
}

.auth-list {
  margin-top: 32rpx;
}

.auth-item {
  display: flex;
  align-items: flex-start;
  
  &:not(:last-child) {
    margin-bottom: 24rpx;
  }
}

.auth-icon {
  width: 40rpx;
  height: 40rpx;
  background: rgba(232, 242, 255, 1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24rpx;
  color: rgba(22, 119, 255, 1);
  flex-shrink: 0;
}

.auth-icon.ri {
  font-family: 'remixicon' !important;
}

.auth-content {
  flex: 1;
  margin-left: 24rpx;
}

.auth-title {
  font-size: 28rpx;
  font-weight: 500;
  color: rgba(29, 43, 58, 1);
  display: block;
}

.auth-desc {
  margin-top: 8rpx;
  font-size: 24rpx;
  color: rgba(140, 154, 168, 1);
  line-height: 1.5;
  display: block;
}

.agreement-section {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 64rpx;
}

.agreement-text {
  font-size: 22rpx;
  color: rgba(156, 168, 184, 1);
}

.agreement-link {
  font-size: 22rpx;
  color: rgba(22, 119, 255, 1);
  font-weight: 500;
  margin: 0 8rpx;
}

.button-section {
  display: flex;
  flex-direction: column;
  gap: 24rpx;
}

.btn-wechat {
  height: 100rpx;
  background: linear-gradient(135deg, rgba(22, 119, 255, 1) 0%, rgba(64, 150, 255, 1) 100%);
  border-radius: 50rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 32rpx rgba(22, 119, 255, 0.3);
}

.wechat-icon {
  width: 42rpx;
  height: 36rpx;
}

.btn-text-wechat {
  margin-left: 16rpx;
  font-size: 32rpx;
  font-weight: 600;
  color: #ffffff;
}

.btn-phone {
  height: 100rpx;
  background: #ffffff;
  border: 2.6rpx solid rgba(224, 230, 237, 1);
  border-radius: 50rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-text-phone {
  font-size: 32rpx;
  font-weight: 500;
  color: rgba(22, 119, 255, 1);
}

.privacy-tip {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: 48rpx;
  padding-bottom: 48rpx;
}

.tip-icon {
  font-size: 24rpx;
  color: rgba(156, 168, 184, 1);
}

.tip-icon.ri {
  font-family: 'remixicon' !important;
}

.tip-text {
  margin-left: 8rpx;
  font-size: 22rpx;
  color: rgba(156, 168, 184, 1);
}
</style>