<template>
  <view class="upload-resume-page">
    <NavBar title="上传简历" :showBack="true" @back="handleBack" />
    
    <scroll-view class="form-content" scroll-y>
      <!-- 姓名 -->
      <view class="form-card">
        <view class="form-label-row">
          <text class="required-mark">*</text>
          <text class="form-label">姓名</text>
        </view>
        <view class="spacer-8"></view>
        <view class="input-wrapper" :class="{ 'input-focus': nameFocus }">
          <input 
            class="form-input"
            placeholder="请输入简历名称"
            placeholder-class="input-placeholder"
            v-model="form.name"
            :maxlength="50"
            @focus="nameFocus = true"
            @blur="nameFocus = false"
          />
        </view>
        <view class="char-count">{{ form.name.length }}/50</view>
      </view>
      
      <!-- 职位 -->
      <view class="form-card">
        <view class="form-label-row">
          <text class="required-mark">*</text>
          <text class="form-label">职位</text>
        </view>
        <view class="spacer-8"></view>
        <view class="input-wrapper" :class="{ 'input-focus': positionFocus }">
          <input 
            class="form-input"
            placeholder="如：前端开发工程师"
            placeholder-class="input-placeholder"
            v-model="form.position"
            :maxlength="30"
            @focus="positionFocus = true"
            @blur="positionFocus = false"
          />
        </view>
        <view class="char-count">{{ form.position.length }}/30</view>
      </view>
      
      <!-- 工作经验 -->
      <view class="form-card">
        <view class="form-label-row">
          <text class="form-label">工作经验</text>
        </view>
        <view class="spacer-8"></view>
        <view class="input-wrapper" :class="{ 'input-focus': experienceFocus }">
          <input 
            class="form-input"
            placeholder="如：3年经验"
            placeholder-class="input-placeholder"
            v-model="form.experience"
            :maxlength="20"
            @focus="experienceFocus = true"
            @blur="experienceFocus = false"
          />
        </view>
      </view>
      
      <!-- 上传文件 -->
      <view class="form-card">
        <view class="form-label-row">
          <text class="form-label">简历附件</text>
        </view>
        <view class="spacer-8"></view>
        <view class="upload-area" @click="handleChooseFile">
          <text class="upload-icon ri ri-file-upload-line"></text>
          <text class="upload-text">{{ form.fileName || '点击上传简历文件' }}</text>
          <text class="upload-hint">支持 PDF、Word、图片格式</text>
        </view>
      </view>
    </scroll-view>
    
    <!-- 底部按钮 -->
    <view class="form-actions">
      <view 
        class="form-btn"
        :class="isValid ? 'form-btn-primary' : 'form-btn-disabled'"
        @click="handleSubmit"
      >
        {{ isEdit ? '保存修改' : '确认上传' }}
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import NavBar from '@/components/NavBar.vue'
import { Storage } from '@/utils/storage'

const isEdit = ref(false)
const editId = ref('')
const nameFocus = ref(false)
const positionFocus = ref(false)
const experienceFocus = ref(false)

const form = reactive({
  name: '',
  position: '',
  experience: '',
  fileName: '',
  filePath: ''
})

const isValid = computed(() => {
  return form.name.trim() !== '' && form.position.trim() !== ''
})

const handleBack = () => {
  uni.navigateBack()
}

const handleChooseFile = () => {
  uni.chooseMessageFile({
    count: 1,
    type: 'file',
    extension: ['pdf', 'doc', 'docx', 'jpg', 'jpeg', 'png'],
    success: (res) => {
      const file = res.tempFiles[0]
      form.fileName = file.name
      form.filePath = file.path
    },
    fail: () => {
      uni.showToast({ title: '请选择文件', icon: 'none' })
    }
  })
}

const handleSubmit = () => {
  if (!isValid.value) {
    uni.showToast({ title: '请填写必填项', icon: 'none' })
    return
  }
  
  const resumeData = {
    id: isEdit.value ? editId.value : Date.now().toString(),
    name: form.name.trim(),
    position: form.position.trim(),
    experience: form.experience.trim() || '暂无经验',
    updateTime: new Date().toISOString().split('T')[0],
    status: 'active' as const,
    fileName: form.fileName,
    filePath: form.filePath
  }
  
  if (isEdit.value) {
    Storage.updateResume(resumeData)
    uni.showToast({ title: '修改成功', icon: 'success' })
  } else {
    Storage.addResume(resumeData)
    uni.showToast({ title: '上传成功', icon: 'success' })
  }
  
  setTimeout(() => {
    uni.navigateBack()
  }, 1500)
}
</script>

<style lang="scss" scoped>
.upload-resume-page {
  min-height: 100vh;
  background: #F5F5F5;
}

.form-content {
  height: 100vh;
  padding-top: calc(var(--status-bar-height, 44px) + 88rpx);
  padding-bottom: calc(180rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(180rpx + env(safe-area-inset-bottom));
  box-sizing: border-box;
}

.form-card {
  background: #ffffff;
  border-radius: 24rpx;
  padding: 32rpx;
  margin: 0 32rpx 24rpx;
}

.form-label-row {
  display: flex;
  align-items: center;
}

.required-mark {
  color: #FF4D4F;
  font-size: 28rpx;
  margin-right: 8rpx;
}

.form-label {
  font-size: 28rpx;
  color: #1A1A1A;
  font-weight: 500;
  font-family: 'SourceHanSans-Medium', sans-serif;
}

.spacer-8 {
  height: 16rpx;
}

.input-wrapper {
  width: 100%;
  background: #F8F9FB;
  border: 1rpx solid transparent;
  border-radius: 16rpx;
  padding: 24rpx;
  box-sizing: border-box;
  transition: all 0.2s;
  
  &.input-focus {
    border-color: #1677FF;
    background: #ffffff;
  }
}

.form-input {
  width: 100%;
  font-size: 28rpx;
  color: #333333;
  font-family: 'SourceHanSans-Regular', sans-serif;
}

.input-placeholder {
  color: #999999;
}

.char-count {
  font-size: 22rpx;
  color: #999999;
  text-align: right;
  margin-top: 8rpx;
  font-family: 'SourceHanSans-Regular', sans-serif;
}

.upload-area {
  width: 100%;
  min-height: 200rpx;
  background: #F8F9FB;
  border-radius: 16rpx;
  border: 2rpx dashed #DDDDDD;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48rpx;
  box-sizing: border-box;
}

.upload-icon {
  font-size: 72rpx;
  color: #1677FF;
  margin-bottom: 16rpx;
}

.upload-text {
  font-size: 28rpx;
  color: #333333;
  font-family: 'SourceHanSans-Regular', sans-serif;
  margin-bottom: 8rpx;
}

.upload-hint {
  font-size: 24rpx;
  color: #999999;
  font-family: 'SourceHanSans-Regular', sans-serif;
}

.form-actions {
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

.form-btn {
  width: 100%;
  height: 96rpx;
  border-radius: 16rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32rpx;
  font-weight: 500;
  font-family: 'SourceHanSans-Medium', sans-serif;
  
  &.form-btn-primary {
    background: #1677FF;
    color: #ffffff;
  }
  
  &.form-btn-disabled {
    background: #DDDDDD;
    color: #ffffff;
  }
}
</style>
