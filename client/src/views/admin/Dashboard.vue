<template>
  <div class="dashboard">
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon">📝</div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.articles }}</span>
          <span class="stat-label">文章总数</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">📦</div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.products }}</span>
          <span class="stat-label">产品数量</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">🏆</div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.cases }}</span>
          <span class="stat-label">案例数量</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">📋</div>
        <div class="stat-info">
          <span class="stat-value">{{ stats.inquiries }}</span>
          <span class="stat-label">询价数量</span>
        </div>
      </div>
      <div class="stat-card highlight">
        <div class="stat-icon">👁️</div>
        <div class="stat-info">
          <span class="stat-value">{{ viewStats.total }}</span>
          <span class="stat-label">总访问量</span>
        </div>
      </div>
      <div class="stat-card">
        <div class="stat-icon">📈</div>
        <div class="stat-info">
          <span class="stat-value">{{ viewStats.today }}</span>
          <span class="stat-label">今日访问</span>
        </div>
      </div>
    </div>

    <div class="dashboard-grid">
      <div class="panel">
        <div class="panel-header">
          <h3>最新询价</h3>
          <router-link to="/admin/inquiries">查看全部</router-link>
        </div>
        <el-table :data="recentInquiries" stripe>
          <el-table-column prop="name" label="姓名" />
          <el-table-column prop="company" label="公司" />
          <el-table-column prop="phone" label="电话" />
          <el-table-column prop="status" label="状态">
            <template #default="{ row }">
              <el-tag :type="row.status === 'pending' ? 'warning' : 'success'" size="small">
                {{ row.status === 'pending' ? '待处理' : '已处理' }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>

      <div class="panel">
        <div class="panel-header">
          <h3>最新文章</h3>
          <router-link to="/admin/articles">查看全部</router-link>
        </div>
        <el-table :data="recentArticles" stripe>
          <el-table-column prop="title" label="标题" />
          <el-table-column prop="category_name" label="分类" />
          <el-table-column prop="status" label="状态">
            <template #default="{ row }">
              <el-tag :type="row.status === 'published' ? 'success' : 'info'" size="small">
                {{ row.status === 'published' ? '已发布' : '草稿' }}
              </el-tag>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <!-- 热门内容 -->
    <div class="dashboard-grid" style="margin-top: 24px;">
      <div class="panel">
        <div class="panel-header">
          <h3>热门文章</h3>
          <el-radio-group v-model="popularType" size="small" @change="loadPopular">
            <el-radio-button value="article">文章</el-radio-button>
            <el-radio-button value="product">产品</el-radio-button>
            <el-radio-button value="case">案例</el-radio-button>
          </el-radio-group>
        </div>
        <el-table :data="popularContent" stripe v-loading="loadingPopular">
          <el-table-column prop="name" label="标题">
            <template #default="{ row }">
              <span class="popular-title">{{ row.name }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="views" label="访问量" width="100">
            <template #default="{ row }">
              <el-tag type="danger" size="small">{{ row.views || 0 }}</el-tag>
            </template>
          </el-table-column>
        </el-table>
        <el-empty v-if="popularContent.length === 0 && !loadingPopular" description="暂无数据" :image-size="60" />
      </div>

      <div class="panel">
        <div class="panel-header">
          <h3>访问量趋势</h3>
        </div>
        <div class="trend-info">
          <div class="trend-item">
            <span class="trend-label">本周访问</span>
            <span class="trend-value">{{ viewStats.week }}</span>
          </div>
          <div class="trend-item">
            <span class="trend-label">本月访问</span>
            <span class="trend-value">{{ viewStats.month }}</span>
          </div>
        </div>
        <div class="trend-chart">
          <div class="trend-bar" v-for="type in viewStats.byType" :key="type.content_type">
            <span class="trend-type">{{ getTypeName(type.content_type) }}</span>
            <div class="trend-progress">
              <div class="trend-fill" :style="{ width: getBarWidth(type.total_views) }"></div>
            </div>
            <span class="trend-count">{{ type.total_views || 0 }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/api'

const stats = ref({ articles: 0, products: 0, cases: 0, inquiries: 0 })
const viewStats = ref({ total: 0, today: 0, week: 0, month: 0, byType: [] })
const recentInquiries = ref([])
const recentArticles = ref([])

const popularType = ref('article')
const popularContent = ref([])
const loadingPopular = ref(false)

// 计算最大访问量用于进度条
const maxViews = ref(1)
const getBarWidth = (views) => {
  if (!views || views === 0) return '2px'
  const width = (views / maxViews.value) * 100
  return Math.max(width, 2) + '%'
}

const getTypeName = (type) => {
  const map = { article: '文章', product: '产品', case: '案例' }
  return map[type] || type
}

const loadPopular = async () => {
  loadingPopular.value = true
  try {
    const res = await api.getPopularContent({ type: popularType.value, limit: 5 })
    popularContent.value = res.data || []
  } catch (e) {
    console.error('获取热门内容失败:', e)
    popularContent.value = []
  } finally {
    loadingPopular.value = false
  }
}

onMounted(async () => {
  try {
    const [articlesRes, productsRes, casesRes, inquiriesRes] = await Promise.all([
      api.getArticles({ pageSize: 1 }),
      api.getProducts({ pageSize: 1 }),
      api.getCases({ pageSize: 1 }),
      api.getInquiries({ pageSize: 5 })
    ])

    stats.value.articles = articlesRes.data?.pagination?.total || 0
    stats.value.products = productsRes.data?.pagination?.total || 0
    stats.value.cases = casesRes.data?.pagination?.total || 0
    stats.value.inquiries = inquiriesRes.data?.pagination?.total || 0
    recentInquiries.value = inquiriesRes.data?.list || []
  } catch (e) {
    console.error('获取统计数据失败:', e)
  }

  try {
    const res = await api.getArticles({ pageSize: 5 })
    recentArticles.value = res.data?.list || []
  } catch (e) {
    console.error('获取文章列表失败:', e)
  }

  // 获取访问量统计
  try {
    const viewRes = await api.getStatsOverview()
    viewStats.value = viewRes.data || { total: 0, today: 0, week: 0, month: 0, byType: [] }
    
    // 计算最大访问量
    if (viewStats.value.byType && viewStats.value.byType.length > 0) {
      maxViews.value = Math.max(...viewStats.value.byType.map(t => t.total_views || 0), 1)
    }
  } catch (e) {
    console.error('获取访问量统计失败:', e)
  }

  // 加载热门内容
  await loadPopular()
})
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 24px;
  margin-bottom: 24px;
}

.stat-card {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 16px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.stat-card.highlight {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.stat-card.highlight .stat-value,
.stat-card.highlight .stat-label {
  color: #fff;
}

.stat-icon {
  font-size: 40px;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #0d47a1;
  display: block;
}

.stat-label {
  color: #666;
  font-size: 14px;
}

.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.panel {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.panel-header h3 {
  font-size: 18px;
}

.panel-header a {
  color: #0d47a1;
  font-size: 14px;
}

.popular-title {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.trend-info {
  display: flex;
  gap: 32px;
  margin-bottom: 24px;
}

.trend-item {
  display: flex;
  flex-direction: column;
}

.trend-label {
  font-size: 13px;
  color: #999;
}

.trend-value {
  font-size: 24px;
  font-weight: 700;
  color: #0d47a1;
}

.trend-chart {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.trend-bar {
  display: flex;
  align-items: center;
  gap: 12px;
}

.trend-type {
  width: 50px;
  font-size: 13px;
  color: #666;
}

.trend-progress {
  flex: 1;
  height: 8px;
  background: #f0f0f0;
  border-radius: 4px;
  overflow: hidden;
}

.trend-fill {
  height: 100%;
  background: linear-gradient(90deg, #667eea, #764ba2);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.trend-count {
  width: 40px;
  text-align: right;
  font-size: 13px;
  color: #666;
}

@media (max-width: 1200px) {
  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

@media (max-width: 992px) {
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .dashboard-grid {
    grid-template-columns: 1fr;
  }
}
</style>
