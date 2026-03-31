<template>
  <div class="news-page">
    <div class="page-header">
      <div class="container">
        <h1>新闻中心</h1>
        <p>行业资讯 · 技术文章 · 公司动态</p>
      </div>
    </div>
    <div class="container section">
      <div class="news-layout">
        <div v-if="loading" class="loading">
          <el-icon class="is-loading"><Loading /></el-icon>
        </div>
        <div v-else class="news-list">
          <div 
            class="news-item" 
            v-for="article in articles" 
            :key="article.id"
            @click="$router.push(`/news/${article.id}`)"
          >
            <div class="news-thumb" :style="getArticleCover(article)"></div>
            <div class="news-content">
              <span class="news-date">{{ formatDate(article.published_at) }}</span>
              <h3>{{ article.title }}</h3>
              <p>{{ article.excerpt }}</p>
              <div class="news-meta">
                <span class="category" v-if="article.category_name">{{ article.category_name }}</span>
                <span class="tags" v-if="article.tags">{{ article.tags }}</span>
              </div>
            </div>
          </div>
        </div>
        <el-pagination
          v-if="total > 0"
          class="pagination"
          :current-page="page"
          :page-size="pageSize"
          :total="total"
          layout="prev, pager, next"
          @current-change="handlePageChange"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Loading } from '@element-plus/icons-vue'
import api from '@/api'

const loading = ref(false)
const articles = ref([])
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)

const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('zh-CN')
}

const getArticleCover = (article) => {
  if (!article.cover_image) {
    return { background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)' }
  }
  try {
    let imgUrl = article.cover_image
    // 如果是JSON字符串（数组格式），尝试解析
    if (typeof imgUrl === 'string' && imgUrl.startsWith('[')) {
      const imgs = JSON.parse(imgUrl)
      if (Array.isArray(imgs) && imgs.length > 0) {
        imgUrl = imgs[0]
      }
    }
    // 处理双重JSON编码
    if (typeof imgUrl === 'string' && imgUrl.startsWith('[')) {
      const imgs = JSON.parse(imgUrl)
      imgUrl = Array.isArray(imgs) ? imgs[0] : imgs
    }
    // 最终处理
    if (imgUrl) {
      const url = imgUrl.startsWith('http') ? imgUrl : `http://localhost:3001${imgUrl}`
      return {
        backgroundImage: `url(${url})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }
    }
  } catch (e) {
    console.error('解析文章封面失败', e)
  }
  return { background: 'linear-gradient(135deg, #e3f2fd, #bbdefb)' }
}

const fetchArticles = async () => {
  loading.value = true
  try {
    const res = await api.getPublicArticles({ page: page.value, pageSize: pageSize.value })
    if (res.success) {
      articles.value = res.data.list || []
      total.value = res.data.pagination?.total || 0
    }
  } catch (e) {
    console.error('获取文章失败:', e)
  } finally {
    loading.value = false
  }
}

const handlePageChange = (p) => {
  page.value = p
  fetchArticles()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(fetchArticles)
</script>

<style scoped>
.page-header {
  background: linear-gradient(135deg, #0d47a1, #1976d2);
  color: #fff;
  padding: 60px 0;
  text-align: center;
}

.news-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.news-item {
  display: flex;
  gap: 24px;
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.news-item:hover {
  transform: translateX(8px);
  box-shadow: 0 4px 16px rgba(0,0,0,0.12);
}

.news-thumb {
  width: 120px;
  height: 100px;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  flex-shrink: 0;
  background-size: cover;
  background-position: center;
}

.news-content h3 {
  font-size: 18px;
  margin: 8px 0;
  transition: color 0.3s;
}

.news-item:hover h3 {
  color: #0d47a1;
}

.news-content p {
  color: #666;
  font-size: 14px;
  line-height: 1.6;
  margin-bottom: 12px;
}

.news-meta {
  display: flex;
  gap: 12px;
  font-size: 12px;
}

.category {
  color: #0d47a1;
  background: #e3f2fd;
  padding: 4px 8px;
  border-radius: 4px;
}

.tags {
  color: #999;
}

@media (max-width: 768px) {
  .news-item {
    flex-direction: column;
  }
  
  .news-thumb {
    width: 100%;
    height: 150px;
  }
}
</style>
