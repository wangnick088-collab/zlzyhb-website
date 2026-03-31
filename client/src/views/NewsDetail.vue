<template>
  <div class="news-detail">
    <div v-if="loading" class="loading">
      <el-icon class="is-loading" :size="40"><Loading /></el-icon>
    </div>
    <template v-else-if="article">
      <div class="page-header">
        <div class="container">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item :to="{ path: '/news' }">新闻中心</el-breadcrumb-item>
            <el-breadcrumb-item>{{ article.title }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
      </div>
      <div class="container section">
        <article class="article-main">
          <header class="article-header">
            <span class="category" v-if="article.category_name">{{ article.category_name }}</span>
            <h1>{{ article.title }}</h1>
            <div class="article-meta">
              <span>发布时间: {{ formatDate(article.published_at) }}</span>
              <span v-if="article.author_name">作者: {{ article.author_name }}</span>
            </div>
            <div v-if="articleCoverImage" class="article-cover">
              <img :src="articleCoverImage" alt="封面图片" />
            </div>
          </header>
          <div class="article-content" v-html="article.content"></div>
          <footer class="article-footer">
            <div class="tags" v-if="article.tags">
              标签: 
              <el-tag size="small" v-for="tag in article.tags.split(',')" :key="tag">{{ tag.trim() }}</el-tag>
            </div>
          </footer>
        </article>
        <aside class="article-sidebar">
          <div class="related-articles">
            <h3>相关新闻</h3>
            <ul>
              <li v-for="item in relatedArticles" :key="item.id" @click="$router.push(`/news/${item.id}`)">
                {{ item.title }}
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </template>
    <div v-else class="container section">
      <el-empty description="文章不存在" />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { Loading } from '@element-plus/icons-vue'
import api from '@/api'

const route = useRoute()
const loading = ref(false)
const article = ref(null)
const relatedArticles = ref([])
const articleCoverImage = ref('')

const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('zh-CN')
}

const getArticleCover = () => {
  if (!article.value?.cover_image) return ''
  try {
    let imgUrl = article.value.cover_image
    if (typeof imgUrl === 'string' && imgUrl.startsWith('[')) {
      const imgs = JSON.parse(imgUrl)
      imgUrl = Array.isArray(imgs) ? imgs[0] : imgs
    }
    if (typeof imgUrl === 'string' && imgUrl.startsWith('[')) {
      const imgs = JSON.parse(imgUrl)
      imgUrl = Array.isArray(imgs) ? imgs[0] : imgs
    }
    return imgUrl.startsWith('http') ? imgUrl : `http://localhost:3001${imgUrl}`
  } catch (e) {
    return ''
  }
}

onMounted(async () => {
  loading.value = true
  try {
    const res = await api.getPublicArticle(route.params.id)
    if (res.success) {
      article.value = res.data
      articleCoverImage.value = getArticleCover()
    }
    
    // 获取相关文章
    const relatedRes = await api.getPublicArticles({ pageSize: 5 })
    if (relatedRes.success) {
      relatedArticles.value = (relatedRes.data.list || []).filter(a => a.id !== route.params.id)
    }
  } catch (e) {
    console.error('获取文章详情失败:', e)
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

.article-main {
  background: #fff;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.article-header {
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid #eee;
}

.article-header .category {
  font-size: 14px;
  color: #0d47a1;
  background: #e3f2fd;
  padding: 4px 12px;
  border-radius: 4px;
}

.article-header h1 {
  font-size: 32px;
  margin: 16px 0;
  line-height: 1.4;
}

.article-meta {
  color: #999;
  font-size: 14px;
  display: flex;
  gap: 24px;
}

.article-cover {
  margin-top: 24px;
  border-radius: 8px;
  overflow: hidden;
}

.article-cover img {
  width: 100%;
  max-height: 400px;
  object-fit: cover;
}

.article-content {
  line-height: 1.8;
  font-size: 16px;
}

.article-content :deep(h2) {
  font-size: 24px;
  color: #0d47a1;
  margin: 32px 0 16px;
}

.article-content :deep(h3) {
  font-size: 20px;
  margin: 24px 0 12px;
}

.article-content :deep(p) {
  margin-bottom: 16px;
}

.article-content :deep(ul),
.article-content :deep(ol) {
  margin: 16px 0;
  padding-left: 24px;
}

.article-content :deep(li) {
  list-style: disc;
  margin-bottom: 8px;
}

.article-content :deep(pre) {
  background: #263238;
  color: #aed581;
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
  margin: 16px 0;
}

.article-content :deep(code) {
  background: #f5f5f5;
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Courier New', monospace;
}

.article-footer {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #eee;
}

.tags {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #666;
}

.article-sidebar {
  margin-top: 24px;
}

.related-articles {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.related-articles h3 {
  font-size: 18px;
  margin-bottom: 16px;
  color: #0d47a1;
}

.related-articles li {
  padding: 12px 0;
  border-bottom: 1px solid #eee;
  cursor: pointer;
  transition: color 0.3s;
}

.related-articles li:hover {
  color: #0d47a1;
}

@media (max-width: 992px) {
  .article-main {
    padding: 24px;
  }
  
  .article-header h1 {
    font-size: 24px;
  }
}
</style>
