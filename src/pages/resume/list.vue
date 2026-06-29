<template>
  <view class="resume-list-page">
    <NavBar title="简历库" :showBack="true" @back="handleBack" />
    
    <scroll-view class="resume-content" scroll-y>
      <view class="resume-cards">
        <view 
          v-for="resume in resumeList" 
          :key="resume.id"
          class="resume-card"
        >
          <view class="resume-card-header">
            <view class="resume-name">{{ resume.name }}</view>
            <view class="resume-status" :class="'status-' + resume.status">
              {{ getStatusText(resume.status) }}
            </view>
          </view>
          <view class="resume-detail">{{ resume.position }} · {{ resume.experience }}</view>
          <view class="resume-update">更新于 {{ resume.updateTime }}</view>
          <view class="resume-actions">
            <view class="resume-action-btn" @click="handleEdit(resume)">编辑</view>
            <view class="resume-action-btn resume-action-delete" @click="handleDelete(resume.id)">删除</view>
          </view>
        </view>
        
        <!-- 空状态 -->
        <view v-if="resumeList.length === 0" class="empty-state">
          <text class="empty-icon ri ri-file-3-line"></text>
          <text class="empty-text">暂无简历</text>
          <text class="empty-hint">点击上方按钮上传简历</text>
        </view>
        
        <!-- 上传按钮 -->
        <view class="upload-card" @click="handleUpload">
          <text class="upload-icon ri ri-add-circle-line"></text>
          <text class="upload-text">点击上传简历</text>
        </view>
      </view>
    </scroll-view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { onShow } from '@dcloudio/uni-app'
import NavBar from '@/components/NavBar.vue'
import { Storage } from '@/utils/storage'

interface Resume {
  id: string
  name: string
  position: string
  experience: string
  updateTime: string
  status: 'active' | 'inactive'
}

const resumeList = ref<Resume[]>([])

const loadResumes = () => {
  resumeList.value = Storage.getResumeList()
}

onShow(() => {
  loadResumes()
})

const getStatusText = (status: string) => {
  return status === 'active' ? '使用中' : '未使用'
}

const handleBack = () => {
  uni.navigateBack()
}

const handleUpload = () => {
  uni.navigateTo({ url: '/pages/resume/upload' })
}

const handleEdit = (resume: Resume) => {
  uni.navigateTo({ url: `/pages/resume/upload?id=${resume.id}` })
}

const handleDelete = (id: string) => {
  uni.showModal({
    title: '确认删除',
    content: '确定要删除这份简历吗？',
    success: (res) => {
      if (res.confirm) {
        Storage.deleteResume(id)
        loadResumes()
        uni.showToast({ title: '删除成功', icon: 'success' })
      }
    }
  })
}
</script>

<style lang="scss" scoped>
.resume-list-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.resume-content {
  height: 100vh;
  padding-top: calc(var(--status-bar-height, 44px) + 88rpx);
  box-sizing: border-box;
}

.resume-cards {
  padding: 32rpx;
}

.resume-card {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 32rpx;
  margin-bottom: 24rpx;
}

.resume-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 12rpx;
}

.resume-name {
  font-size: 32rpx;
  font-weight: 600;
  color: #1A1A1A;
  font-family: 'SourceHanSans-SemiBold', sans-serif;
}

.resume-status {
  font-size: 22rpx;
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
  font-family: 'SourceHanSans-Regular', sans-serif;
  
  &.status-active {
    background: rgba(22, 119, 255, 0.1);
    color: #1677FF;
  }
  
  &.status-inactive {
    background: rgba(153, 153, 153, 0.1);
    color: #999999;
  }
}

.resume-detail {
  font-size: 26rpx;
  color: #666666;
  font-family: 'SourceHanSans-Regular', sans-serif;
  margin-bottom: 8rpx;
}

.resume-update {
  font-size: 22rpx;
  color: #999999;
  font-family: 'SourceHanSans-Regular', sans-serif;
  margin-bottom: 24rpx;
}

.resume-actions {
  display: flex;
  gap: 24rpx;
  padding-top: 24rpx;
  border-top: 1rpx solid #F5F5F5;
}

.resume-action-btn {
  font-size: 26rpx;
  color: #1677FF;
  font-family: 'SourceHanSans-Regular', sans-serif;
  
  &.resume-action-delete {
    color: #FF4D4F;
  }
}

.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 80rpx 0;
  
  .empty-icon {
    font-size: 96rpx;
    color: #CCCCCC;
    margin-bottom: 24rpx;
  }
  
  .empty-text {
    font-size: 30rpx;
    color: #666666;
    font-family: 'SourceHanSans-Regular', sans-serif;
    margin-bottom: 12rpx;
  }
  
  .empty-hint {
    font-size: 26rpx;
    color: #999999;
    font-family: 'SourceHanSans-Regular', sans-serif;
  }
}

.upload-card {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12rpx;
  padding: 48rpx;
  background: #ffffff;
  border-radius: 24rpx;
  border: 2rpx dashed #DDDDDD;
  
  .upload-icon {
    font-size: 48rpx;
    color: #1677FF;
  }
  
  .upload-text {
    font-size: 28rpx;
    color: #1677FF;
    font-weight: 500;
    font-family: 'SourceHanSans-Medium', sans-serif;
  }
}
</style>
