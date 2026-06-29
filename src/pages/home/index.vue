<template>
  <view class="home-page">
    <NavBar title="面试管理" />
    
    <view class="home-content">
      <!-- 统计数据卡片 -->
      <view class="stats-section">
        <view class="stats-header">
          <view class="stats-card stats-card-primary">
            <view class="stats-card-top">
              <view class="stats-num">{{ stats.total }}</view>
              <view class="stats-icon">📋</view>
            </view>
            <view class="stats-label">总面试</view>
          </view>
          <view class="stats-card">
            <view class="stats-card-top">
              <view class="stats-num stats-num-blue">{{ stats.completed }}</view>
              <view class="stats-icon stats-icon-blue">✓</view>
            </view>
            <view class="stats-label">已完成</view>
          </view>
          <view class="stats-card">
            <view class="stats-card-top">
              <view class="stats-num stats-num-orange">{{ stats.pending }}</view>
              <view class="stats-icon stats-icon-orange">⏱</view>
            </view>
            <view class="stats-label">待面试</view>
          </view>
          <view class="stats-card">
            <view class="stats-card-top">
              <view class="stats-num stats-num-green">{{ stats.avgScore }}</view>
              <view class="stats-icon stats-icon-green">★</view>
            </view>
            <view class="stats-label">平均分</view>
          </view>
        </view>
      </view>
      
      <!-- 筛选栏 -->
      <view class="filter-bar">
        <view class="filter-scroll">
          <view class="filter-item" :class="{ active: activeTab === 'all' }" @click="handleTabChange('all')">
            全部
          </view>
          <view class="filter-item" :class="{ active: activeTab === 'pending' }" @click="handleTabChange('pending')">
            待面试
          </view>
          <view class="filter-item" :class="{ active: activeTab === 'completed' }" @click="handleTabChange('completed')">
            已完成
          </view>
        </view>
        <view class="filter-btn" @click="showFilter = true">
          <text class="filter-icon">⊞</text>
          <text class="filter-text">筛选</text>
        </view>
      </view>
      
      <view class="list-section">
        <view class="list-header">
          <text class="list-title">最近面试</text>
          <text class="list-more" @click="handleViewMore">查看全部 ›</text>
        </view>
        
        <scroll-view class="interview-list" scroll-y>
          <view class="list-container">
            <SwipeAction 
              v-for="(item, index) in interviewList" 
              :key="item.id"
              @delete="handleDelete(item.id)"
            >
              <ListItem 
                :title="item.companyName"
                :subtitle="item.position"
                :metaLeft="item.interviewer"
                metaLeftIcon="👤"
                :metaRight="formatTime(item.startTime)"
                metaRightIcon="📅"
                :tags="getItemTags(item)"
                :showBorder="index !== interviewList.length - 1"
                @click="handleDetail(item.id)"
              />
            </SwipeAction>
          </view>
          
          <EmptyState 
            v-if="interviewList.length === 0" 
            title="暂无面试记录" 
            desc="添加第一场面试复盘吧"
          />
        </scroll-view>
      </view>
    </view>
    
    <!-- FAB悬浮添加按钮 -->
    <view class="fab-button" @click="handleAdd">
      <text class="fab-icon">+</text>
    </view>
    
    <!-- 底部导航栏 -->
    <TabBar current="home" @change="handleTabBarChange" />
    
    <FilterPanel 
      :visible="showFilter"
      :initialStatus="filters.status"
      :initialType="filters.type"
      @close="showFilter = false"
      @confirm="handleFilterConfirm"
    />
    
    <Modal 
      :visible="showDeleteModal"
      title="确认删除"
      @close="showDeleteModal = false"
      @confirm="confirmDelete"
    >
      <text>确定要删除这条面试记录吗？</text>
    </Modal>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import NavBar from '@/components/NavBar.vue'
import TabBar from '@/components/TabBar.vue'
import FilterPanel from '@/components/FilterPanel.vue'
import SwipeAction from '@/components/SwipeAction.vue'
import ListItem from '@/components/ListItem.vue'
import EmptyState from '@/components/EmptyState.vue'
import Modal from '@/components/Modal.vue'
import { interviewApi } from '@/api/interview'
import { Navigator } from '@/utils/navigator'
import { InterviewStatus, InterviewType } from '@/utils/status'
import type { TagItem } from '@/components/ListItem.vue'

const activeTab = ref('all')
const showFilter = ref(false)
const showDeleteModal = ref(false)
const deleteId = ref('')

const stats = reactive({
  total: 28,
  completed: 22,
  pending: 6,
  avgScore: 78
})

const filters = reactive({
  status: '',
  type: '',
  companyName: '',
  position: ''
})

const interviewList = ref<any[]>([])

const formatTime = (time: string) => {
  if (!time) return ''
  return time.substring(5, 16)
}

const getStatusTagType = (status: string): TagItem['type'] => {
  if (status === 'completed') return 'success'
  if (status === 'pending') return 'warning'
  if (status === 'in_progress') return 'primary'
  return 'default'
}

const getItemTags = (item: any): TagItem[] => {
  const tags: TagItem[] = []
  if (item.type) {
    tags.push({
      text: InterviewType.getLabel(item.type),
      type: 'default'
    })
  }
  if (item.status) {
    tags.push({
      text: InterviewStatus.getLabel(item.status),
      type: getStatusTagType(item.status)
    })
  }
  return tags
}

const loadData = async () => {
  const res = await interviewApi.getList({
    page: 1,
    pageSize: 5,
    status: activeTab.value === 'all' ? filters.status : activeTab.value,
    type: filters.type,
    companyName: filters.companyName,
    position: filters.position
  })
  interviewList.value = res.data.list
}

loadData()

const handleTabChange = (tab: string) => {
  activeTab.value = tab
  loadData()
}

const handleFilterConfirm = (data: any) => {
  filters.status = data.status
  filters.type = data.type
  filters.companyName = data.companyName
  filters.position = data.position
  showFilter.value = false
  loadData()
}

const handleDetail = (id: string) => {
  Navigator.toInterviewDetail(id)
}

const handleEdit = (id: string) => {
  Navigator.toInterviewEdit(id)
}

const handleDelete = (id: string) => {
  deleteId.value = id
  showDeleteModal.value = true
}

const confirmDelete = async () => {
  await interviewApi.delete(deleteId.value)
  showDeleteModal.value = false
  loadData()
  uni.showToast({ title: '删除成功', icon: 'success' })
}

const handleAdd = () => {
  Navigator.toInterviewEdit()
}

const handleViewMore = () => {
  Navigator.toInterviewList()
}

const handleTabBarChange = (key: 'home' | 'analysis' | 'profile') => {
  Navigator.switchTab(key)
}
</script>

<style lang="scss" scoped>
.home-page {
  height: 100vh;
  background: #F5F5F5;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  position: relative;
}

.home-content {
  flex: 1;
  padding-top: calc(var(--status-bar-height, 44px) + 88rpx);
  padding-bottom: calc(112rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(112rpx + env(safe-area-inset-bottom));
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.stats-section {
  padding: 16rpx 16rpx 0;
  flex-shrink: 0;
  touch-action: none;
}

.stats-header {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 12rpx;
}

.stats-card {
  background: #ffffff;
  border-radius: 16rpx;
  padding: 20rpx 16rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.04);
  
  &.stats-card-primary {
    background: #1677FF;
    color: #ffffff;
    
    .stats-num {
      color: #ffffff;
    }
    
    .stats-label {
      color: rgba(255, 255, 255, 0.9);
    }
    
    .stats-icon {
      color: rgba(255, 255, 255, 0.8);
    }
  }
  
  .stats-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    margin-bottom: 8rpx;
  }
  
  .stats-num {
    font-size: 44rpx;
    font-weight: 700;
    color: #1A1A1A;
    
    &.stats-num-blue {
      color: #1677FF;
    }
    
    &.stats-num-orange {
      color: #FAAD14;
    }
    
    &.stats-num-green {
      color: #52C41A;
    }
  }
  
  .stats-icon {
    font-size: 28rpx;
    
    &.stats-icon-blue {
      color: #1677FF;
    }
    
    &.stats-icon-orange {
      color: #FAAD14;
    }
    
    &.stats-icon-green {
      color: #52C41A;
    }
  }
  
  .stats-label {
    font-size: 22rpx;
    color: #999999;
    align-self: flex-start;
  }
}

.filter-bar {
  display: flex;
  align-items: center;
  padding: 0 16rpx;
  background: #ffffff;
  margin: 16rpx 16rpx;
  border-radius: 16rpx;
  box-shadow: 0 2rpx 12rpx rgba(0, 0, 0, 0.04);
  height: 88rpx;
  flex-shrink: 0;
  touch-action: pan-x;
  
  .filter-scroll {
    display: flex;
    gap: 8rpx;
    flex: 1;
    overflow-x: auto;
    touch-action: pan-x;
    -webkit-overflow-scrolling: touch;
    
    &::-webkit-scrollbar {
      display: none;
    }
  }
  
  .filter-item {
    padding: 16rpx 32rpx;
    font-size: 28rpx;
    color: #666666;
    border-radius: 8rpx;
    white-space: nowrap;
    flex-shrink: 0;
    
    &.active {
      background: #E6F2FF;
      color: #1677FF;
      font-weight: 600;
    }
  }
  
  .filter-btn {
    display: flex;
    align-items: center;
    gap: 8rpx;
    padding: 12rpx 20rpx;
    background: #F5F5F5;
    border-radius: 8rpx;
    margin-left: 16rpx;
    touch-action: none;
    
    .filter-icon {
      font-size: 24rpx;
      color: #666666;
    }
    
    .filter-text {
      font-size: 24rpx;
      color: #666666;
    }
  }
}

.list-section {
  margin: 0;
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  position: relative;
  
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 16rpx;
    right: 16rpx;
    height: 1rpx;
    background: #EBEBEB;
  }
  
  .list-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20rpx 28rpx;
    flex-shrink: 0;
    touch-action: none;
    position: relative;
    
    &::after {
      content: '';
      position: absolute;
      left: 28rpx;
      right: 0;
      bottom: 0;
      height: 1rpx;
      background: #EBEBEB;
    }
    
    .list-title {
      font-size: 32rpx;
      font-weight: 600;
      color: #1A1A1A;
    }
    
    .list-more {
      font-size: 26rpx;
      color: #999999;
    }
  }
  
  .interview-list {
    flex: 1;
    overflow: hidden;
    touch-action: pan-y;
    -webkit-overflow-scrolling: touch;
  }
  
  .list-container {
    background: #ffffff;
  }
}

.fab-button {
  position: fixed;
  right: 32rpx;
  bottom: calc(140rpx + constant(safe-area-inset-bottom));
  bottom: calc(140rpx + env(safe-area-inset-bottom));
  width: 100rpx;
  height: 100rpx;
  background: #1677FF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 32rpx rgba(22, 119, 255, 0.4);
  z-index: 101;
  touch-action: none;
  
  .fab-icon {
    font-size: 56rpx;
    color: #ffffff;
    font-weight: 300;
    line-height: 1;
  }
}
</style>
