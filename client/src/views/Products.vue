<template>
  <div class="products-page">
    <div class="page-header">
      <div class="container">
        <h1>产品中心</h1>
        <p>农村污水监测全系列产品</p>
      </div>
    </div>
    <div class="container section">
      <div class="page-actions">
        <router-link to="/products/compare" class="compare-link">
          📊 产品对比
        </router-link>
      </div>
      <div class="products-layout">
        <aside class="filter-sidebar">
          <h3>产品分类</h3>
          <ul class="category-list">
            <li 
              :class="{ active: !selectedCategory }"
              @click="selectedCategory = null"
            >
              全部产品
            </li>
            <li 
              v-for="cat in categories" 
              :key="cat.id"
              :class="{ active: selectedCategory === cat.id }"
              @click="selectedCategory = cat.id"
            >
              {{ cat.name }}
            </li>
          </ul>
        </aside>
        <div class="products-main">
          <div v-if="loading" class="loading">
            <el-icon class="is-loading"><Loading /></el-icon>
          </div>
          <div v-else-if="products.length === 0" class="empty-state">
            <p>暂无产品</p>
          </div>
          <div v-else class="products-grid">
            <div
              class="product-card"
              v-for="product in products"
              :key="product.id"
              @click="$router.push(`/products/${product.id}`)"
            >
              <div class="product-image">
                <img v-if="hasImage(product)" :src="getFirstImage(product)" alt="" />
                <span v-else class="no-image">📊</span>
              </div>
              <div class="product-info">
                <span class="category-tag">{{ product.category_name }}</span>
                <h3>{{ product.name }}</h3>
                <p class="model">{{ product.model }}</p>
                <p class="desc">{{ product.description?.substring(0, 80) }}...</p>
                <div class="product-footer">
                  <span class="price">¥{{ product.price?.toLocaleString() }}</span>
                  <span class="detail-link">查看详情 →</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, watch, computed } from 'vue'
import { Loading } from '@element-plus/icons-vue'
import api from '@/api'

// 解析产品图片
const getProductImages = (images) => {
  if (!images) return []
  try {
    const parsed = typeof images === 'string' ? JSON.parse(images) : images
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

// 获取第一张图片URL
const getFirstImage = (product) => {
  const images = getProductImages(product.images)
  if (images.length > 0) {
    const img = images[0]
    return img.startsWith('http') ? img : `http://localhost:3001${img}`
  }
  return null
}

// 判断是否有图片
const hasImage = (product) => {
  return getProductImages(product.images).length > 0
}

const loading = ref(false)
const products = ref([])
const categories = ref([])
const selectedCategory = ref(null)

const fetchProducts = async () => {
  loading.value = true
  try {
    const params = {}
    if (selectedCategory.value) {
      params.category_id = selectedCategory.value
    }
    const res = await api.getPublicProducts(params)
    if (res.success) {
      products.value = res.data
    }
  } catch (e) {
    console.error('获取产品失败:', e)
  } finally {
    loading.value = false
  }
}

const fetchCategories = async () => {
  try {
    const res = await api.getPublicCategories('product')
    if (res.success) {
      categories.value = res.data
    }
  } catch (e) {
    console.error('获取分类失败:', e)
  }
}

watch(selectedCategory, fetchProducts)

onMounted(() => {
  fetchProducts()
  fetchCategories()
})
</script>

<style scoped>
.page-actions {
  margin-bottom: 24px;
}

.compare-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background: #fff;
  border: 2px solid #0d47a1;
  color: #0d47a1;
  border-radius: 8px;
  font-weight: 500;
  transition: all 0.3s;
}

.compare-link:hover {
  background: #0d47a1;
  color: #fff;
}

.page-header {
  background: linear-gradient(135deg, #0d47a1, #1976d2);
  color: #fff;
  padding: 60px 0;
  text-align: center;
}

.page-header h1 {
  font-size: 36px;
  margin-bottom: 12px;
}

.products-layout {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 32px;
}

.filter-sidebar {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  height: fit-content;
  position: sticky;
  top: 100px;
}

.filter-sidebar h3 {
  font-size: 18px;
  margin-bottom: 20px;
  color: #0d47a1;
}

.category-list li {
  padding: 12px 16px;
  cursor: pointer;
  border-radius: 8px;
  transition: all 0.3s;
  color: #666;
}

.category-list li:hover {
  background: #f5f5f5;
}

.category-list li.active {
  background: #e3f2fd;
  color: #0d47a1;
  font-weight: 500;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.12);
}

.product-image {
  height: 160px;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}
.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.product-image .no-image {
  font-size: 64px;
}

.product-info {
  padding: 20px;
}

.category-tag {
  font-size: 12px;
  color: #0d47a1;
  background: #e3f2fd;
  padding: 4px 8px;
  border-radius: 4px;
}

.product-info h3 {
  font-size: 16px;
  margin: 12px 0 8px;
}

.model {
  font-size: 13px;
  color: #666;
  margin-bottom: 8px;
}

.desc {
  font-size: 13px;
  color: #999;
  line-height: 1.5;
  margin-bottom: 16px;
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.price {
  font-size: 20px;
  font-weight: 700;
  color: #f44336;
}

.detail-link {
  color: #0d47a1;
  font-size: 14px;
}

.empty-state {
  text-align: center;
  padding: 60px;
  color: #999;
}

@media (max-width: 992px) {
  .products-layout {
    grid-template-columns: 1fr;
  }
  
  .filter-sidebar {
    position: static;
  }
  
  .products-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 576px) {
  .products-grid {
    grid-template-columns: 1fr;
  }
}
</style>
