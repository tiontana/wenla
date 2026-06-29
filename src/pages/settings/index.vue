<template>
  <view class="settings-page">
    <NavBar title="设置" :showBack="true" @back="handleBack" />
    
    <scroll-view class="settings-content" scroll-y>
      <view class="settings-group">
        <view class="settings-group-title">基本设置</view>
        <view class="settings-list">
          <view class="settings-item" @click="handleEditProfile">
            <text class="settings-item-label">编辑个人资料</text>
            <text class="settings-item-arrow ri ri-arrow-right-s-line"></text>
          </view>
          <view class="settings-item" @click="handleNotification">
            <text class="settings-item-label">通知设置</text>
            <text class="settings-item-arrow ri ri-arrow-right-s-line"></text>
          </view>
          <view class="settings-item" @click="handlePrivacy">
            <text class="settings-item-label">隐私设置</text>
            <text class="settings-item-arrow ri ri-arrow-right-s-line"></text>
          </view>
        </view>
      </view>
      
      <view class="settings-group">
        <view class="settings-group-title">数据管理</view>
        <view class="settings-list">
          <view class="settings-item" @click="handleExport">
            <text class="settings-item-label">数据导出</text>
            <text class="settings-item-arrow ri ri-arrow-right-s-line"></text>
          </view>
          <view class="settings-item" @click="handleClearCache">
            <text class="settings-item-label">清除缓存</text>
            <view class="settings-item-right">
              <text class="settings-item-value">{{ cacheSize }}</text>
              <text class="settings-item-arrow ri ri-arrow-right-s-line"></text>
            </view>
          </view>
        </view>
      </view>
      
      <view class="settings-group">
        <view class="settings-group-title">其他</view>
        <view class="settings-list">
          <view class="settings-item" @click="handleFeedback">
            <text class="settings-item-label">意见反馈</text>
            <text class="settings-item-arrow ri ri-arrow-right-s-line"></text>
          </view>
          <view class="settings-item" @click="handleAbout">
            <text class="settings-item-label">关于我们</text>
            <text class="settings-item-arrow ri ri-arrow-right-s-line"></text>
          </view>
          <view class="settings-item" @click="handleCheckUpdate">
            <text class="settings-item-label">检查更新</text>
            <view class="settings-item-right">
              <text class="settings-item-value">v1.0.0</text>
              <text class="settings-item-arrow ri ri-arrow-right-s-line"></text>
            </view>
          </view>
        </view>
      </view>
      
      <view class="logout-section">
        <view class="logout-btn" @click="handleLogout">退出登录</view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NavBar from '@/components/NavBar.vue'
import { Navigator } from '@/utils/navigator'

const cacheSize = ref('2.5MB')

const handleBack = () => {
  uni.navigateBack()
}

const handleEditProfile = () => {
  uni.showToast({ title: '该功能即将上线', icon: 'none' })
}

const handleNotification = () => {
  uni.showToast({ title: '该功能即将上线', icon: 'none' })
}

const handlePrivacy = () => {
  uni.showToast({ title: '该功能即将上线', icon: 'none' })
}

const handleExport = () => {
  uni.showToast({ title: '该功能即将上线', icon: 'none' })
}

const handleClearCache = () => {
  uni.showModal({
    title: '确认清除',
    content: '确定要清除所有缓存吗？',
    success: (res) => {
      if (res.confirm) {
        cacheSize.value = '0KB'
        uni.showToast({ title: '清除成功', icon: 'success' })
      }
    }
  })
}

const handleFeedback = () => {
  uni.showToast({ title: '该功能即将上线', icon: 'none' })
}

const handleAbout = () => {
  uni.showModal({
    title: '关于稳啦',
    content: '稳啦是一款专业的面试复盘工具，帮助你记录每一次面试，不断提升。\n\n版本：v1.0.0',
    showCancel: false
  })
}

const handleCheckUpdate = () => {
  uni.showToast({ title: '已是最新版本', icon: 'success' })
}

const handleLogout = () => {
  uni.showModal({
    title: '确认退出',
    content: '确定要退出登录吗？',
    success: (res) => {
      if (res.confirm) {
        Navigator.toAuth()
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.settings-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.settings-content {
  height: 100vh;
  padding-top: calc(var(--status-bar-height, 44px) + 88rpx);
  padding-bottom: calc(32rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(32rpx + env(safe-area-inset-bottom));
  box-sizing: border-box;
}

.settings-group {
  margin-bottom: 24rpx;
}

.settings-group-title {
  font-size: 24rpx;
  color: #999999;
  font-family: 'SourceHanSans-Regular', sans-serif;
  padding: 0 32rpx;
  margin-bottom: 16rpx;
}

.settings-list {
  background: #ffffff;
  margin: 0 16rpx;
  border-radius: 16rpx;
  overflow: hidden;
}

.settings-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 32rpx;
  
  &:not(:last-child) {
    border-bottom: 1rpx solid #F5F5F5;
  }
}

.settings-item-label {
  font-size: 30rpx;
  color: #333333;
  font-family: 'SourceHanSans-Regular', sans-serif;
}

.settings-item-right {
  display: flex;
  align-items: center;
}

.settings-item-value {
  font-size: 26rpx;
  color: #999999;
  font-family: 'SourceHanSans-Regular', sans-serif;
  margin-right: 8rpx;
}

.settings-item-arrow {
  font-size: 40rpx;
  color: #CCCCCC;
}

.logout-section {
  padding: 32rpx 16rpx;
}

.logout-btn {
  width: 100%;
  height: 96rpx;
  background: #ffffff;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  color: #FF4D4F;
  font-family: 'SourceHanSans-Regular', sans-serif;
}
</style>