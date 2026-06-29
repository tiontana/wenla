<template>
  <view class="select-resume-page">
    <NavBar title="选择简历" :showBack="true" @back="handleBack" />
    
    <scroll-view class="resume-list" scroll-y>
      <view class="resume-cards">
        <view 
          v-for="resume in resumeList" 
          :key="resume.id"
          class="resume-card-item"
          :class="{ 'resume-card-selected': selectedId === resume.id }"
          @click="handleSelect(resume)"
        >
          <view class="resume-card-content">
            <view class="resume-header">
              <view class="resume-name">{{ resume.name }}</view>
              <view v-if="selectedId === resume.id" class="selected-tag">
                <text class="ri ri-check-line selected-icon"></text>
              </view>
            </view>
            <view class="resume-detail">{{ resume.position }} · {{ resume.experience }}</view>
            <view class="resume-update-time">更新于 {{ resume.updateTime }}</view>
          </view>
        </view>
        
        <view class="upload-resume-btn" @click="handleUpload">
          <text class="ri ri-add-circle-line upload-icon"></text>
          <text class="upload-text">点击上传简历</text>
        </view>
      </view>
    </scroll-view>
    
    <view class="bottom-action">
      <view 
        class="confirm-btn"
        :class="{ 'confirm-btn-active': selectedId !== '' }"
        @click="handleConfirm"
      >
        确认选择
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import NavBar from '@/components/NavBar.vue'

interface Resume {
  id: string
  name: string
  position: string
  experience: string
  updateTime: string
}

const selectedId = ref('')
const selectedResume = ref<Resume | null>(null)

// Mock简历列表数据
const resumeList = ref<Resume[]>([
  {
    id: '1',
    name: '张三的前端简历',
    position: '前端开发工程师',
    experience: '3年经验',
    updateTime: '2024-01-10'
  },
  {
    id: '2',
    name: '李四的全栈简历',
    position: '全栈开发工程师',
    experience: '5年经验',
    updateTime: '2024-01-08'
  },
  {
    id: '3',
    name: '王五的移动端简历',
    position: '移动端开发工程师',
    experience: '2年经验',
    updateTime: '2024-01-05'
  }
])

const handleBack = () => {
  uni.navigateBack()
}

const handleSelect = (resume: Resume) => {
  selectedId.value = resume.id
  selectedResume.value = resume
}

const handleConfirm = () => {
  if (!selectedResume.value) {
    uni.showToast({ title: '请先选择简历', icon: 'none' })
    return
  }
  
  uni.setStorageSync('tempSelectedResume', JSON.stringify(selectedResume.value))
  uni.navigateBack()
}

const handleUpload = () => {
  uni.showToast({ title: '该功能即将上线', icon: 'none' })
}
</script>

<style lang="scss" scoped>
.select-resume-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.resume-list {
  height: 100vh;
  box-sizing: border-box;
  padding-top: calc(var(--status-bar-height, 20px) + 88rpx);
  padding-bottom: calc(160rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(160rpx + env(safe-area-inset-bottom));
}

.resume-cards {
  padding: 32rpx;
}

.resume-card-item {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
  border: 2rpx solid transparent;
  transition: all 0.2s;
  
  &.resume-card-selected {
    border-color: #1677FF;
    background: rgba(22, 119, 255, 0.05);
  }
}

.resume-card-content {
  width: 100%;
}

.resume-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12rpx;
}

.resume-name {
  font-size: 32rpx;
  color: #1A1A1A;
  font-weight: 600;
  font-family: 'SourceHanSans-SemiBold', sans-serif;
}

.selected-tag {
  width: 44rpx;
  height: 44rpx;
  background: #1677FF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.selected-icon {
  font-size: 28rpx;
  color: #ffffff;
}

.resume-detail {
  font-size: 26rpx;
  color: #666666;
  font-family: 'SourceHanSans-Regular', sans-serif;
  margin-bottom: 8rpx;
}

.resume-update-time {
  font-size: 22rpx;
  color: #999999;
  font-family: 'SourceHanSans-Regular', sans-serif;
}

.upload-resume-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8rpx;
  padding: 32rpx;
  background: #ffffff;
  border-radius: 24rpx;
  border: 2rpx dashed #DDDDDD;
}

.upload-icon {
  font-size: 40rpx;
  color: #1677FF;
}

.upload-text {
  font-size: 28rpx;
  color: #1677FF;
  font-weight: 500;
  font-family: 'SourceHanSans-Medium', sans-serif;
}

.bottom-action {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 24rpx 32rpx;
  padding-bottom: calc(24rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(24rpx + env(safe-area-inset-bottom));
  background: #ffffff;
  box-shadow: 0 -2rpx 20rpx rgba(0, 0, 0, 0.05);
}

.confirm-btn {
  width: 100%;
  height: 96rpx;
  background: #DDDDDD;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  font-weight: 500;
  font-family: 'SourceHanSans-Medium', sans-serif;
  color: #ffffff;
  
  &.confirm-btn-active {
    background: #1677FF;
  }
}
</style>
