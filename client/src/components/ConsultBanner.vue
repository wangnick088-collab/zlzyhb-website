<template>
  <section class="consult-banner">
    <div class="consult-banner__bg">
      <div class="consult-banner__pattern"></div>
    </div>
    <div class="container">
      <div class="consult-banner__content">
        <div class="consult-banner__text">
          <h2 class="consult-banner__title">专业咨询，量身定制</h2>
          <p class="consult-banner__desc">
            我们的技术团队将根据您的实际需求，提供最适合的水质监测解决方案。<br />
            立即联系我们，获取免费咨询和技术支持。
          </p>
          <div class="consult-banner__contact">
            <div class="consult-banner__contact-item">
              <i class="el-icon-phone"></i>
              <span>400-888-8888</span>
            </div>
            <div class="consult-banner__contact-item">
              <i class="el-icon-message"></i>
              <span>info@zlzyhb.com</span>
            </div>
          </div>
        </div>
        <div class="consult-banner__form">
          <h3 class="consult-banner__form-title">免费获取方案</h3>
          <el-form ref="formRef" :model="form" :rules="rules" label-position="top">
            <el-form-item label="您的姓名" prop="name">
              <el-input v-model="form.name" placeholder="请输入您的姓名" />
            </el-form-item>
            <el-form-item label="联系电话" prop="phone">
              <el-input v-model="form.phone" placeholder="请输入您的电话" />
            </el-form-item>
            <el-form-item label="所在地区" prop="region">
              <el-input v-model="form.region" placeholder="请输入您所在的地区" />
            </el-form-item>
            <el-form-item label="咨询内容" prop="content">
              <el-input
                v-model="form.content"
                type="textarea"
                :rows="3"
                placeholder="请简单描述您的需求"
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" size="large" :loading="loading" @click="handleSubmit">
                立即提交
              </el-button>
            </el-form-item>
          </el-form>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'

const formRef = ref(null)
const loading = ref(false)

const form = reactive({
  name: '',
  phone: '',
  region: '',
  content: ''
})

const rules = {
  name: [
    { required: true, message: '请输入您的姓名', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入您的电话', trigger: 'blur' },
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
  ]
}

const handleSubmit = async () => {
  if (!formRef.value) return

  await formRef.value.validate(async (valid) => {
    if (valid) {
      loading.value = true
      try {
        // 模拟提交
        await new Promise(resolve => setTimeout(resolve, 1500))
        ElMessage.success('提交成功！我们会尽快与您联系')
        formRef.value.resetFields()
      } catch (error) {
        ElMessage.error('提交失败，请稍后重试')
      } finally {
        loading.value = false
      }
    }
  })
}
</script>

<style scoped>
.consult-banner {
  position: relative;
  background: linear-gradient(135deg, var(--primary-color) 0%, #2c5282 100%);
  padding: var(--spacing-3xl) 0;
  overflow: hidden;
}

.consult-banner__bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.consult-banner__pattern {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.05) 0%, transparent 50%),
                    radial-gradient(circle at 80% 20%, rgba(56, 161, 105, 0.1) 0%, transparent 40%);
}

.consult-banner__content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-3xl);
  align-items: center;
  position: relative;
  z-index: 1;
}

.consult-banner__text {
  color: var(--white);
}

.consult-banner__title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  margin-bottom: var(--spacing-md);
}

.consult-banner__desc {
  font-size: var(--font-size-md);
  line-height: 1.8;
  opacity: 0.9;
  margin-bottom: var(--spacing-xl);
}

.consult-banner__contact {
  display: flex;
  gap: var(--spacing-xl);
}

.consult-banner__contact-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  font-size: var(--font-size-lg);
  font-weight: 600;
}

.consult-banner__contact-item i {
  color: var(--accent-color);
}

/* 表单 */
.consult-banner__form {
  background: var(--white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-lg);
}

.consult-banner__form-title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: var(--spacing-lg);
  text-align: center;
}

.consult-banner__form :deep(.el-form-item__label) {
  font-weight: 500;
  color: var(--text-color);
}

.consult-banner__form :deep(.el-button--primary) {
  width: 100%;
  background: var(--accent-color);
  border-color: var(--accent-color);
}

.consult-banner__form :deep(.el-button--primary:hover) {
  background: #2f8a5a;
  border-color: #2f8a5a;
}

/* 响应式 */
@media (max-width: 1024px) {
  .consult-banner__content {
    grid-template-columns: 1fr;
    gap: var(--spacing-2xl);
  }

  .consult-banner__contact {
    flex-direction: column;
    gap: var(--spacing-md);
  }
}

@media (max-width: 768px) {
  .consult-banner {
    padding: var(--spacing-2xl) 0;
  }

  .consult-banner__title {
    font-size: var(--font-size-2xl);
  }

  .consult-banner__form {
    padding: var(--spacing-lg);
  }
}
</style>
