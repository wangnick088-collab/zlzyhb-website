<template>
  <div class="cases-page">
    <div class="page-header">
      <div class="container">
        <h1>成功案例</h1>
        <p>覆盖全国的重点项目，真实客户见证</p>
      </div>
    </div>
    <div class="container section">
      <div v-if="loading" class="loading">
        <el-icon class="is-loading"><Loading /></el-icon>
      </div>
      <div v-else class="cases-grid">
        <div class="case-card" v-for="c in cases" :key="c.id" @click="$router.push(`/cases/${c.id}`)">
          <div class="case-image" :style="getCaseImageStyle(c)"></div>
          <div class="case-content">
            <span class="case-location">📍 {{ c.location }}</span>
            <h3>{{ c.title }}</h3>
            <p class="case-desc">{{ getExcerpt(c.content) }}</p>
            <div class="case-data" v-if="c.data">
              <span v-for="(val, key) in parseData(c.data)" :key="key">{{ val }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Loading } from '@element-plus/icons-vue'
import api from '@/api'

const loading = ref(false)
const cases = ref([])

const getCaseImageStyle = (c) => {
  if (c.cover_image) {
    try {
      const images = typeof c.cover_image === 'string' ? JSON.parse(c.cover_image) : c.cover_image
      if (Array.isArray(images) && images.length > 0) {
        const imgUrl = images[0].startsWith('http') ? images[0] : `http://localhost:3001${images[0]}`
        return {
          backgroundImage: `url(${imgUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }
      }
    } catch (e) {
      console.error('解析案例图片失败', e)
    }
  }
  return {}
}

const getExcerpt = (content) => {
  if (!content) return ''
  return content.replace(/[#*`\n]/g, '').substring(0, 120) + '...'
}

const parseData = (data) => {
  if (!data) return []
  try {
    const obj = typeof data === 'string' ? JSON.parse(data) : data
    return Object.entries(obj).map(([key, val]) => `${key}: ${val}`)
  } catch {
    return []
  }
}

onMounted(async () => {
  loading.value = true
  try {
    const res = await api.getPublicCases()
    if (res.success) {
      cases.value = res.data
    }
  } catch (e) {
    console.error('获取案例失败:', e)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.page-header {
  background: linear-gradient(135deg, #0d47a1, #1976d2);
  color: #fff;
  padding: 60px 0;
  text-align: center;
}

.cases-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
}

.case-card {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

.case-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.15);
}

.case-image {
  height: 180px;
  background: linear-gradient(135deg, #0d47a1, #1976d2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 80px;
}

.case-content {
  padding: 24px;
}

.case-location {
  font-size: 13px;
  color: #0d47a1;
}

.case-content h3 {
  font-size: 20px;
  margin: 12px 0;
}

.case-desc {
  color: #666;
  line-height: 1.6;
  margin-bottom: 16px;
}

.case-data {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.case-data span {
  background: #e3f2fd;
  color: #0d47a1;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 12px;
}

@media (max-width: 768px) {
  .cases-grid {
    grid-template-columns: 1fr;
  }
}
</style>
