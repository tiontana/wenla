<template>
  <view class="interview-list-page">
    <NavBar title="面试列表" :showBack="true">
      <template #right>
        <text class="nav-add" @click="handleAdd">+</text>
      </template>
    </NavBar>
    
    <view class="list-content">
      <!-- 搜索栏 -->
      <view class="search-bar">
        <view class="search-input-wrapper">
          <text class="search-icon">🔍</text>
          <input 
            class="search-input" 
            type="text" 
            placeholder="搜索面试记录"
            v-model="searchKeyword"
            @confirm="handleSearch"
          />
        </view>
        <view class="filter-btn" @click="showFilter = true">
          <text class="filter-icon">⊞</text>
        </view>
      </view>
      
      <view class="filter-bar">
        <view class="filter-item" :class="{ active: activeTab === 'all' }" @click="handleTabChange('all')">
          全部
        </view>
        <view class="filter-item" :class="{ active: activeTab === 'pending' }" @click="handleTabChange('pending')">
          待面试
        </view>
        <view class="filter-item" :class="{ active: activeTab === 'in_progress' }" @click="handleTabChange('in_progress')">
          进行中
        </view>
        <view class="filter-item" :class="{ active: activeTab === 'completed' }" @click="handleTabChange('completed')">
          已完成
        </view>
      </view>
      
      <scroll-view class="interview-list" scroll-y @scrolltolower="handleLoadMore">
        <InterviewCard 
          v-for="item in interviewList" 
          :key="item.id" 
          :item="item"
          @click="handleDetail(item.id)"
          @edit="handleEdit(item.id)"
          @delete="handleDelete(item.id)"
        />
        
        <EmptyState 
          v-if="interviewList.length === 0" 
          title="暂无面试记录" 
          desc="快去添加你的第一份面试记录吧"
          :showBtn="true"
          btnText="去添加"
          @click="handleAdd"
        />
        
        <view class="loading-more" v-if="loading">
          <text>加载中...</text>
        </view>
      </scroll-view>
      
      <Pagination 
        v-if="total > pageSize"
        :current="currentPage"
        :total="total"
        :pageSize="pageSize"
        @change="handlePageChange"
      />
    </view>
    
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
import { ref } from 'vue'
import NavBar from '@/components/NavBar.vue'
import InterviewCard from '@/components/InterviewCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import Pagination from '@/components/Pagination.vue'
import Modal from '@/components/Modal.vue'
import { interviewApi } from '@/api/interview'
import { Navigator } from '@/utils/navigator'

const activeTab = ref('all')
const currentPage = ref(1)
const pageSize = 10
const total = ref(0)
const loading = ref(false)
const showDeleteModal = ref(false)
const deleteId = ref('')
const searchKeyword = ref('')
const showFilter = ref(false)

const interviewList = ref<any[]>([])

const loadData = async (page: number = 1) => {
  loading.value = true
  const res = await interviewApi.getList({
    page,
    pageSize,
    status: activeTab.value === 'all' ? '' : activeTab.value,
    keyword: searchKeyword.value
  })
  
  if (page === 1) {
    interviewList.value = res.data.list
  } else {
    interviewList.value = [...interviewList.value, ...res.data.list]
  }
  total.value = res.data.total
  loading.value = false
}

loadData()

const handleTabChange = (tab: string) => {
  activeTab.value = tab
  currentPage.value = 1
  loadData()
}

const handlePageChange = (page: number) => {
  currentPage.value = page
  loadData(page)
}

const handleLoadMore = () => {
  if (!loading.value && currentPage.value < Math.ceil(total.value / pageSize)) {
    currentPage.value++
    loadData(currentPage.value)
  }
}

const handleSearch = () => {
  currentPage.value = 1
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
  loadData(1)
  uni.showToast({ title: '删除成功', icon: 'success' })
}

const handleAdd = () => {
  Navigator.toInterviewEdit()
}
</script>

<style lang="scss" scoped>
.interview-list-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.list-content {
  padding-top: calc(var(--status-bar-height, 44px) + 88rpx);
}

.nav-add {
  font-size: 48rpx;
  color: #1677FF;
  font-weight: 300;
}

.search-bar {
  display: flex;
  align-items: center;
  gap: 16rpx;
  padding: 16rpx;
  background: #ffffff;
  
  .search-input-wrapper {
    flex: 1;
    display: flex;
    align-items: center;
    background: #F5F5F5;
    border-radius: 32rpx;
    padding: 16rpx 24rpx;
    
    .search-icon {
      font-size: 28rpx;
      margin-right: 12rpx;
    }
    
    .search-input {
      flex: 1;
      font-size: 28rpx;
      color: #1A1A1A;
    }
  }
  
  .filter-btn {
    width: 80rpx;
    height: 72rpx;
    background: #F5F5F5;
    border-radius: 16rpx;
    display: flex;
    align-items: center;
    justify-content: center;
    
    .filter-icon {
      font-size: 32rpx;
      color: #666666;
    }
  }
}

.filter-bar {
  display: flex;
  align-items: center;
  background: #ffffff;
  height: 96rpx;
  border-bottom: 1rpx solid #F0F0F0;
  
  .filter-item {
    flex: 1;
    text-align: center;
    font-size: 28rpx;
    color: #666666;
    padding: 24rpx 0;
    position: relative;
    
    &.active {
      color: #1677FF;
      font-weight: 600;
      
      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 50%;
        transform: translateX(-50%);
        width: 48rpx;
        height: 6rpx;
        background: linear-gradient(135deg, #1677FF 0%, #4096FF 100%);
        border-radius: 3rpx;
      }
    }
  }
}

.interview-list {
  padding: 16rpx;
  height: calc(100vh - 360rpx);
}

.loading-more {
  padding: 24rpx;
  text-align: center;
  font-size: 26rpx;
  color: #999999;
}
</style>