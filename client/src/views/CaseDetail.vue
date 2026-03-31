<template>
  <div class="case-detail">
    <div v-if="loading" class="loading">
      <el-icon class="is-loading" :size="40"><Loading /></el-icon>
    </div>
    <template v-else-if="caseItem">
      <div class="page-header">
        <div class="container">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item :to="{ path: '/cases' }">成功案例</el-breadcrumb-item>
            <el-breadcrumb-item>{{ caseItem.title }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
      </div>
      <div class="container section">
        <article class="case-main">
          <header class="case-header">
            <span class="case-location"><span class="icon">📍</span> {{ caseItem.location }}</span>
            <h1>{{ caseItem.title }}</h1>
          </header>
          <div v-if="caseCoverImage" class="case-cover">
            <img :src="caseCoverImage" alt="案例封面" />
          </div>
          <div class="case-data" v-if="caseData">
            <div class="data-item" v-for="(value, key) in caseData" :key="key">
              <span class="data-label">{{ key }}</span>
              <span class="data-value">{{ value }}</span>
            </div>
          </div>
          <div class="case-content" v-html="caseItem.content"></div>
        </article>
        <aside class="case-sidebar">
          <div class="related-cases">
            <h3>更多案例</h3>
            <ul>
              <li v-for="item in relatedCases" :key="item.id" @click="$router.push(`/cases/${item.id}`)">
                <span class="related-location">📍 {{ item.location }}</span>
                <span class="related-title">{{ item.title }}</span>
              </li>
            </ul>
          </div>
        </aside>
      </div>
    </template>
    <div v-else class="container section">
      <el-empty description="案例不存在" />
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
const caseItem = ref(null)
const relatedCases = ref([])
const caseCoverImage = ref('')
const caseData = ref(null)

const getCaseCover = () => {
  if (!caseItem.value?.cover_image) return ''
  try {
    let imgUrl = caseItem.value.cover_image
    // 如果是字符串尝试解析
    if (typeof imgUrl === 'string' && imgUrl.startsWith('[')) {
      imgUrl = JSON.parse(imgUrl)
    }
    // 如果是数组取第一个
    if (Array.isArray(imgUrl)) {
      imgUrl = imgUrl[0]
    }
    if (!imgUrl) return ''
    return imgUrl.startsWith('http') ? imgUrl : `http://localhost:3001${imgUrl}`
  } catch (e) {
    return ''
  }
}

const getCaseData = () => {
  if (!caseItem.value?.data) return null
  try {
    let obj = caseItem.value.data
    if (typeof obj === 'string' && obj.startsWith('{')) {
      obj = JSON.parse(obj)
    }
    if (typeof obj !== 'object') return null
    const keyMap = {
      scale: '处理规模',
      equipment: '监测设备',
      location: '项目地点',
      year: '交付年份',
      effect: '治理效果'
    }
    const result = {}
    for (const [k, v] of Object.entries(obj)) {
      const label = keyMap[k] || k
      result[label] = v
    }
    return result
  } catch (e) {
    return null
  }
}

// caseData is now a ref (defined above)

onMounted(async () => {
  loading.value = true
  try {
    const res = await api.getPublicCase(route.params.id)
    if (res.success) {
      caseItem.value = res.data
      caseCoverImage.value = getCaseCover()
      caseData.value = getCaseData()
    }
    
    // 获取更多案例
    const relatedRes = await api.getPublicCases()
    if (relatedRes.success) {
      relatedCases.value = (relatedRes.data || []).filter(c => c.id !== route.params.id)
    }
  } catch (e) {
    console.error('获取案例详情失败:', e)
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

.case-main {
  background: #fff;
  padding: 40px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.case-header {
  margin-bottom: 32px;
  padding-bottom: 24px;
  border-bottom: 1px solid #eee;
}

.case-location {
  font-size: 14px;
  color: #0d47a1;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 12px;
}

.case-location .icon {
  font-size: 16px;
}

.case-header h1 {
  font-size: 32px;
  margin: 0;
  line-height: 1.4;
}

.case-cover {
  margin-bottom: 32px;
  border-radius: 8px;
  overflow: hidden;
}

.case-cover img {
  width: 100%;
  max-height: 400px;
  object-fit: cover;
}

.case-data {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 24px;
  background: #f5f9ff;
  border-radius: 8px;
  margin-bottom: 32px;
}

.data-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 150px;
}

.data-label {
  font-size: 12px;
  color: #999;
}

.data-value {
  font-size: 16px;
  color: #0d47a1;
  font-weight: 500;
}

.case-content {
  line-height: 1.8;
  font-size: 16px;
}

.case-content :deep(h2) {
  font-size: 24px;
  color: #0d47a1;
  margin: 32px 0 16px;
}

.case-content :deep(h3) {
  font-size: 20px;
  margin: 24px 0 12px;
}

.case-content :deep(p) {
  margin-bottom: 16px;
}

.case-content :deep(ul),
.case-content :deep(ol) {
  margin: 16px 0;
  padding-left: 24px;
}

.case-content :deep(li) {
  list-style: disc;
  margin-bottom: 8px;
}

.case-sidebar {
  margin-top: 24px;
}

.related-cases {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.related-cases h3 {
  font-size: 18px;
  margin-bottom: 16px;
  color: #0d47a1;
}

.related-cases li {
  padding: 12px 0;
  border-bottom: 1px solid #eee;
  cursor: pointer;
  transition: color 0.3s;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.related-cases li:hover {
  color: #0d47a1;
}

.related-location {
  font-size: 12px;
  color: #999;
}

.related-title {
  font-size: 14px;
}

@media (max-width: 992px) {
  .case-main {
    padding: 24px;
  }
  
  .case-header h1 {
    font-size: 24px;
  }
}
</style>
