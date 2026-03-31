<template>
  <div class="contact-page">
    <div class="page-header">
      <div class="container">
        <h1>联系我们</h1>
        <p>获取专业咨询和定制化解决方案</p>
      </div>
    </div>
    
    <div class="container section">
      <div class="contact-layout">
        <div class="contact-form-wrapper">
          <h2>在线询价</h2>
          <p>填写您的需求，我们会尽快联系您</p>
          <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
            <el-form-item label="您的姓名" prop="name">
              <el-input v-model="form.name" placeholder="请输入姓名" />
            </el-form-item>
            <el-form-item label="公司名称" prop="company">
              <el-input v-model="form.company" placeholder="请输入公司名称" />
            </el-form-item>
            <el-form-item label="联系电话" prop="phone">
              <el-input v-model="form.phone" placeholder="请输入手机号" />
            </el-form-item>
            <el-form-item label="邮箱" prop="email">
              <el-input v-model="form.email" placeholder="请输入邮箱" />
            </el-form-item>
            <el-form-item label="处理规模" prop="scale">
              <el-select v-model="form.scale" placeholder="请选择处理规模" style="width: 100%">
                <el-option label="100户以下" value="100户以下" />
                <el-option label="100-500户" value="100-500户" />
                <el-option label="500-2000户" value="500-2000户" />
                <el-option label="2000户以上" value="2000户以上" />
              </el-select>
            </el-form-item>
            <el-form-item label="您的需求" prop="message">
              <el-input 
                v-model="form.message" 
                type="textarea" 
                :rows="4"
                placeholder="请描述您的需求..." 
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" :loading="submitting" @click="handleSubmit" class="submit-btn">
                提交询价
              </el-button>
            </el-form-item>
          </el-form>
        </div>
        
        <div class="contact-info">
          <div class="info-card">
            <h3>联系方式</h3>
            <div class="info-item">
              <span class="icon">📞</span>
              <div>
                <p class="label">全国服务热线</p>
                <p class="value">18028046010</p>
              </div>
            </div>
            <div class="info-item">
              <span class="icon">📧</span>
              <div>
                <p class="label">电子邮箱</p>
                <p class="value">zhanlanzhiyuan@yeah.net</p>
              </div>
            </div>
            <div class="info-item">
              <span class="icon">📍</span>
              <div>
                <p class="label">公司地址</p>
                <p class="value">广东省广州市花都区天贵路88号科创大厦801</p>
              </div>
            </div>
            <div class="info-item">
              <span class="icon">⏰</span>
              <div>
                <p class="label">工作时间</p>
                <p class="value">周一至周五 9:00-18:00</p>
              </div>
            </div>
          </div>
          
          <div class="wechat-card">
            <h3>扫码关注</h3>
            <div class="qrcode">📱</div>
            <p>关注微信公众号<br>获取最新资讯</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import api from '@/api'

const formRef = ref(null)
const submitting = ref(false)

const form = reactive({
  name: '',
  company: '',
  phone: '',
  email: '',
  scale: '',
  message: ''
})

const rules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号', trigger: 'blur' }
  ]
}

const handleSubmit = async () => {
  const valid = await formRef.value.validate().catch(() => false)
  if (!valid) return
  
  submitting.value = true
  try {
    const res = await api.createInquiry(form)
    if (res.success) {
      ElMessage.success('询价提交成功，我们会尽快联系您！')
      formRef.value.resetFields()
    } else {
      ElMessage.error(res.message || '提交失败')
    }
  } catch (e) {
    ElMessage.error('提交失败，请稍后重试')
  } finally {
    submitting.value = false
  }
}
</script>

<style scoped>
.page-header {
  background: linear-gradient(135deg, #0d47a1, #1976d2);
  color: #fff;
  padding: 60px 0;
  text-align: center;
}

.contact-layout {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 40px;
}

.contact-form-wrapper {
  background: #fff;
  padding: 40px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.08);
}

.contact-form-wrapper h2 {
  font-size: 24px;
  color: #0d47a1;
  margin-bottom: 8px;
}

.contact-form-wrapper > p {
  color: #666;
  margin-bottom: 24px;
}

.submit-btn {
  width: 100%;
  padding: 14px;
  font-size: 16px;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.info-card,
.wechat-card {
  background: #fff;
  padding: 24px;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0,0,0,0.08);
}

.info-card h3,
.wechat-card h3 {
  font-size: 18px;
  color: #0d47a1;
  margin-bottom: 20px;
}

.info-item {
  display: flex;
  gap: 16px;
  margin-bottom: 20px;
}

.info-item .icon {
  font-size: 28px;
}

.info-item .label {
  font-size: 13px;
  color: #999;
  margin-bottom: 4px;
}

.info-item .value {
  font-size: 16px;
  font-weight: 500;
}

.qrcode {
  width: 150px;
  height: 150px;
  background: #e3f2fd;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 64px;
  margin: 0 auto 16px;
}

.wechat-card p {
  text-align: center;
  color: #666;
  font-size: 14px;
}

@media (max-width: 992px) {
  .contact-layout {
    grid-template-columns: 1fr;
  }
}
</style>
