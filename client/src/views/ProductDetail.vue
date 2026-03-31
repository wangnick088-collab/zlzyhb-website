<template>
  <div class="product-detail">
    <div v-if="loading" class="loading">
      <el-icon class="is-loading" :size="40"><Loading /></el-icon>
    </div>
    <template v-else-if="product">
      <div class="page-header">
        <div class="container">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item :to="{ path: '/products' }">产品中心</el-breadcrumb-item>
            <el-breadcrumb-item>{{ product.name }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
      </div>
      <div class="container section">
        <div class="detail-layout">
          <div class="detail-main">
            <div class="product-header">
              <div class="product-icon">
                <el-image
                  v-if="productImages.length > 0"
                  :src="getImageUrl(productImages[0])"
                  :preview-src-list="productImages.map(img => getImageUrl(img))"
                  :initial-index="0"
                  fit="cover"
                  class="product-img"
                  preview-teleported
                />
                <span v-else>📊</span>
              </div>
              <div class="product-title">
                <span class="category">{{ product.category_name }}</span>
                <h1>{{ product.name }}</h1>
                <p class="model">型号: {{ product.model }}</p>
              </div>
            </div>
            <div class="product-price-box">
              <span class="price-label">参考价格</span>
              <span class="price">¥{{ product.price?.toLocaleString() }}</span>
              <span class="price-tip">电议议价，批量优惠</span>
            </div>
            <div class="product-desc">
              <h2>产品描述</h2>
              <p>{{ product.description }}</p>
            </div>
            <div class="product-params" v-if="params.length > 0">
              <h2>技术参数</h2>
              <table class="params-table">
                <tbody>
                  <tr v-for="param in params" :key="param.name">
                    <td class="param-name">{{ param.name }}</td>
                    <td class="param-value">{{ param.value }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <aside class="detail-sidebar">
            <div class="contact-card">
              <h3>获取报价</h3>
              <p>联系我们的销售顾问，获取最新报价和优惠方案</p>
              <router-link to="/contact" class="btn btn-primary btn-block">立即询价</router-link>
              <a href="tel:400-888-8888" class="btn btn-outline btn-block mt-2">电话咨询</a>
            </div>
            <div class="download-card">
              <h3>资料下载</h3>
              <ul>
                <li><a href="#">产品手册 (PDF)</a></li>
                <li><a href="#">技术方案 (PDF)</a></li>
                <li><a href="#">报价单 (Excel)</a></li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </template>
    <div v-else class="container section">
      <el-empty description="产品不存在" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Loading } from '@element-plus/icons-vue'
import api from '@/api'

const route = useRoute()
const loading = ref(false)
const product = ref(null)

const params = computed(() => {
  if (!product.value?.parameters) return []
  try {
    return typeof product.value.parameters === 'string'
      ? JSON.parse(product.value.parameters)
      : product.value.parameters
  } catch {
    return []
  }
})

// 解析产品图片
const productImages = computed(() => {
  if (!product.value?.images) return []
  try {
    const parsed = typeof product.value.images === 'string'
      ? JSON.parse(product.value.images)
      : product.value.images
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
})

// 获取图片完整URL
const getImageUrl = (img) => {
  if (!img) return ''
  return img.startsWith('http') ? img : `http://localhost:3001${img}`
}

onMounted(async () => {
  loading.value = true
  try {
    const res = await api.getPublicProduct(route.params.id)
    if (res.success) {
      product.value = res.data
    }
  } catch (e) {
    console.error('获取产品详情失败:', e)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.page-header {
  background: #f5f5f5;
  padding: 20px 0;
}

.detail-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 32px;
}

.product-header {
  display: flex;
  gap: 24px;
  margin-bottom: 32px;
}

.product-icon {
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.product-img {
  width: 100%;
  height: 100%;
  cursor: pointer;
}
.product-img /deep/ .el-image__inner {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-title .category {
  font-size: 14px;
  color: #0d47a1;
  background: #e3f2fd;
  padding: 4px 12px;
  border-radius: 4px;
}

.product-title h1 {
  font-size: 28px;
  margin: 12px 0 8px;
}

.product-title .model {
  color: #666;
}

.product-price-box {
  background: linear-gradient(135deg, #fff3e0, #ffe0b2);
  padding: 24px;
  border-radius: 12px;
  margin-bottom: 32px;
}

.price-label {
  color: #666;
  font-size: 14px;
}

.price {
  font-size: 36px;
  font-weight: 700;
  color: #f44336;
  margin: 0 12px;
}

.price-tip {
  color: #666;
  font-size: 14px;
}

.product-desc,
.product-params {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.product-desc h2,
.product-params h2 {
  font-size: 20px;
  margin-bottom: 16px;
  color: #0d47a1;
}

.product-desc p {
  line-height: 1.8;
  color: #333;
}

.params-table {
  width: 100%;
  border-collapse: collapse;
}

.params-table td {
  padding: 12px;
  border: 1px solid #e0e0e0;
}

.param-name {
  width: 200px;
  background: #f5f5f5;
  font-weight: 500;
}

.contact-card,
.download-card {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  margin-bottom: 24px;
}

.contact-card h3,
.download-card h3 {
  font-size: 18px;
  margin-bottom: 12px;
}

.contact-card p {
  color: #666;
  font-size: 14px;
  margin-bottom: 20px;
}

.btn-block {
  display: block;
  width: 100%;
  text-align: center;
}

.download-card ul {
  list-style: none;
}

.download-card li {
  padding: 10px 0;
  border-bottom: 1px solid #eee;
}

.download-card a {
  color: #0d47a1;
}

@media (max-width: 992px) {
  .detail-layout {
    grid-template-columns: 1fr;
  }
}
</style>
