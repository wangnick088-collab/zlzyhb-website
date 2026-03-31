<template>
  <div class="home">
    <!-- Hero区域 -->
    <section class="hero" :style="homeBanner ? `background-image: url(${homeBanner})` : ''">
      <div class="hero-overlay"></div>
      <div class="container hero-content">
        <h1 class="hero-title">农村生活污水在线监测专家</h1>
        <p class="hero-subtitle">
          专注农村污水监测15年 · 免试剂技术 · 60天超长运维周期
        </p>
        <div class="hero-buttons">
          <router-link to="/products" class="btn btn-primary">了解产品</router-link>
          <router-link to="/contact" class="btn btn-outline">获取方案</router-link>
        </div>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-number">500+</span>
            <span class="stat-label">成功案例</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">2000+</span>
            <span class="stat-label">监测站点</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">15</span>
            <span class="stat-label">年行业经验</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">98%</span>
            <span class="stat-label">客户好评</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 访客身份入口 -->
    <section class="visitor-section">
      <div class="container">
        <div class="visitor-tabs">
          <button 
            v-for="tab in visitorTabs" 
            :key="tab.id"
            :class="['visitor-tab', { active: activeVisitor === tab.id }]"
            @click="activeVisitor = tab.id"
          >
            <span class="tab-icon">{{ tab.icon }}</span>
            <span class="tab-title">{{ tab.title }}</span>
          </button>
        </div>
        <div class="visitor-content">
          <div class="visitor-desc">
            <h3>{{ currentVisitor.title }}</h3>
            <p>{{ currentVisitor.desc }}</p>
            <ul>
              <li v-for="point in currentVisitor.points" :key="point">{{ point }}</li>
            </ul>
            <router-link :to="currentVisitor.link" class="btn btn-primary">了解更多</router-link>
          </div>
          <div class="visitor-image">
            <div class="image-placeholder">{{ currentVisitor.icon }}</div>
          </div>
        </div>
      </div>
    </section>

    <!-- 核心优势 -->
    <section class="advantages section">
      <div class="container">
        <div class="section-title">
          <h2>为什么选择我们</h2>
          <p>专注技术创新，服务万千客户</p>
        </div>
        <div class="grid grid-4">
          <div class="advantage-card" v-for="adv in advantages" :key="adv.title">
            <div class="adv-icon">{{ adv.icon }}</div>
            <h3>{{ adv.title }}</h3>
            <p>{{ adv.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 产品展示 -->
    <section class="products-section section">
      <div class="container">
        <div class="section-title">
          <h2>核心产品</h2>
          <p>农村污水监测全场景覆盖</p>
        </div>
        <div class="grid grid-3">
          <div class="product-card" v-for="product in products" :key="product.id" @click="$router.push(`/products/${product.id}`)">
            <div class="product-image">
              <span v-if="product.featured" class="featured-badge">首页推荐</span>
              <img v-if="product.imageUrl" :src="product.imageUrl" alt="" />
              <span v-else>{{ product.icon }}</span>
            </div>
            <div class="product-info">
              <h3>{{ product.name }}</h3>
              <p class="product-model">{{ product.model }}</p>
              <p class="product-desc">{{ product.desc }}</p>
              <div class="product-price">¥{{ product.price.toLocaleString() }}</div>
            </div>
          </div>
        </div>
        <div class="text-center mt-4">
          <router-link to="/products" class="btn btn-outline">查看全部产品</router-link>
        </div>
      </div>
    </section>

    <!-- 解决方案 -->
    <section class="solutions section">
      <div class="container">
        <div class="section-title">
          <h2>应用场景</h2>
          <p>满足不同规模的监测需求</p>
        </div>
        <div class="grid grid-4">
          <div class="solution-card" v-for="(sol, index) in solutions" :key="sol.title">
            <div class="sol-icon" :style="sol.url ? `background-image: url(http://localhost:3001${sol.url})` : ''">
              <span v-if="!sol.url">{{ sol.icon }}</span>
            </div>
            <h3>{{ sol.title }}</h3>
            <p>{{ sol.desc }}</p>
            <span class="sol-tag">{{ sol.tag }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 成功案例 -->
    <section class="cases-section section">
      <div class="container">
        <div class="section-title">
          <h2>成功案例</h2>
          <p>覆盖全国的重点项目</p>
        </div>
        <div class="home-cases-grid">
          <div class="case-card-large" v-if="cases.length > 0" @click="$router.push(`/cases/${cases[0].id}`)">
            <div class="case-img" :style="getCaseImageStyle(cases[0])"></div>
            <div class="case-info">
              <span class="case-location">📍 {{ cases[0]?.location }}</span>
              <h3>{{ cases[0]?.title }}</h3>
              <p class="case-data">{{ formatCaseData(cases[0]?.data) }}</p>
            </div>
          </div>
          <div class="case-card-small" v-if="cases.length > 1" @click="$router.push(`/cases/${cases[1].id}`)">
            <div class="case-img" :style="getCaseImageStyle(cases[1])"></div>
            <div class="case-info">
              <span class="case-location">📍 {{ cases[1]?.location }}</span>
              <h4>{{ cases[1]?.title }}</h4>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 认证资质 -->
    <section class="cert-section section">
      <div class="container">
        <div class="section-title">
          <h2>资质认证</h2>
          <p>品质保证，值得信赖</p>
        </div>
        <div class="cert-grid">
          <div class="cert-item" v-for="cert in certs" :key="cert">
            <div class="cert-icon">🏅</div>
            <span>{{ cert }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- 新闻动态 -->
    <section class="news-section section">
      <div class="container">
        <div class="section-title">
          <h2>新闻动态</h2>
          <p>行业资讯一手掌握</p>
        </div>
        <div class="news-grid">
          <div class="news-card" v-for="article in articles" :key="article.id">
            <div class="news-date">{{ formatDate(article.published_at) }}</div>
            <h4 @click="$router.push(`/news/${article.id}`)">{{ article.title }}</h4>
            <p>{{ article.excerpt }}</p>
          </div>
        </div>
        <div class="text-center mt-4">
          <router-link to="/news" class="btn btn-outline">查看更多</router-link>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>准备开始您的智慧水务之旅？</h2>
          <p>联系我们，获取专业咨询和定制化解决方案</p>
          <div class="cta-buttons">
            <router-link to="/contact" class="btn btn-primary">立即咨询</router-link>
            <a href="tel:400-888-8888" class="btn btn-outline">电话联系</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/api'

const activeVisitor = ref('government')
const products = ref([])
const cases = ref([])

const articles = ref([])

const getCaseImageStyle = (c) => {
  if (!c?.cover_image) return {}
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
    console.error('解析案例图片失败:', e)
  }
  return {}
}
const homeBanner = ref('')
const solutions = ref([
  { icon: '🏘️', title: '村级监测站', desc: '分散式农村污水设施监测', tag: '0-200户' },
  { icon: '🏢', title: '镇级监测站', desc: '镇级污水处理厂出水监测', tag: '200-2000户' },
  { icon: '☀️', title: '太阳能方案', desc: '无电地区监测解决方案', tag: '离网场景' },
  { icon: '🏙️', title: '智慧平台', desc: '区域级集中监控管理', tag: '多站点' }
])

const visitorTabs = [
  { id: 'government', icon: '🏛️', title: '政府客户' },
  { id: 'contractor', icon: '🏗️', title: '工程商' },
  { id: 'user', icon: '🏭', title: '终端用户' }
]

const visitorData = {
  government: {
    title: '政府环境监管部门',
    desc: '为农村人居环境整治提供数据支撑，满足上级考核要求，实现监测数据联网报送。',
    points: ['接入省级监控平台', '符合HJ212协议标准', '数据自动报送', '预警及时响应'],
    link: '/contact',
    icon: '🏛️'
  },
  contractor: {
    title: '环保工程承包商',
    desc: '为污水处理设施配套监测设备，提供完整的技术方案和售后服务支持。',
    points: ['完整产品线', '技术方案支持', '批量采购优惠', '长期售后服务'],
    link: '/products',
    icon: '🏗️'
  },
  user: {
    title: '终端排污企业',
    desc: '满足排污许可证要求，提供合规的在线监测解决方案。',
    points: ['设备安装调试', '运维托管服务', '数据达标分析', '合规报告输出'],
    link: '/contact',
    icon: '🏭'
  }
}

const currentVisitor = computed(() => visitorData[activeVisitor.value])

const advantages = [
  { icon: '🧪', title: '免试剂技术', desc: '采用紫外吸收法、荧光法等免试剂测量技术，运维周期长达60天，大幅降低运维成本' },
  { icon: '📡', title: '4G无线传输', desc: '内置全网通4G模块，无需布线，快速部署，支持HJ212协议无缝对接监控平台' },
  { icon: '🔋', title: '太阳能供电', desc: '可选太阳能供电方案，适合电网覆盖不足的偏远地区，连续阴雨天气可正常运行7天以上' },
  { icon: '📊', title: '智慧监控', desc: '配套智慧水务管理平台，实时数据展示、智能预警、远程控制、运维工单闭环管理' }
]

const certs = ['高新技术企业认证', 'ISO9001质量管理体系', 'ISO14001环境管理体系', '产品CE认证', '软件著作权证书', '发明专利证书']

const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleDateString('zh-CN')
}

const formatCaseData = (data) => {
  if (!data) return ''
  try {
    const obj = typeof data === 'string' ? JSON.parse(data) : data
    return `${obj.scale || ''} | ${obj.equipment || ''}`
  } catch {
    return ''
  }
}

onMounted(async () => {
  // 获取页面配置
  try {
    const res = await api.getConfig()
    if (res.success && res.data) {
      // res.data 是配置对象: {homeBanner: "...", solutions: [...], ...}
      const data = res.data
      if (data.homeBanner) homeBanner.value = data.homeBanner
      if (data.solutions) {
        // solutions 可能是数组或字符串
        const sols = typeof data.solutions === 'string' ? JSON.parse(data.solutions) : data.solutions
        if (Array.isArray(sols)) {
          sols.forEach((sol, index) => {
            if (index < solutions.value.length && sol) {
              if (sol.url) solutions.value[index].url = sol.url
              if (sol.title) solutions.value[index].title = sol.title
              if (sol.desc) solutions.value[index].desc = sol.desc
              if (sol.tag) solutions.value[index].tag = sol.tag
            }
          })
        }
      }
    }
  } catch (e) {
    console.error('获取页面配置失败:', e)
  }

  // 获取产品数据
  try {
    const res = await api.getPublicProducts()
    if (res.success && res.data) {
      products.value = res.data.slice(0, 6).map(p => {
        // 优先使用首页封面图片，其次使用产品图片
        let coverUrl = null
        
        // 1. 优先使用 cover_image
        if (p.cover_image) {
          coverUrl = p.cover_image.startsWith('http') ? p.cover_image : `http://localhost:3001${p.cover_image}`
        }
        
        // 2. 如果没有封面图片，使用 images 第一张
        if (!coverUrl) {
          try {
            const images = p.images ? (typeof p.images === 'string' ? JSON.parse(p.images) : p.images) : []
            if (images.length > 0) {
              coverUrl = images[0].startsWith('http') ? images[0] : `http://localhost:3001${images[0]}`
            }
          } catch { coverUrl = null }
        }

        return {
          id: p.id,
          name: p.name,
          model: p.model,
          price: p.price || 0,
          desc: p.description?.substring(0, 60) + '...' || '',
          icon: coverUrl ? 'img' : '📊',
          imageUrl: coverUrl,
          featured: !!p.featured
        }
      })
    }
  } catch (e) {
    console.error('获取产品失败:', e)
  }

  // 获取案例数据
  try {
    const res = await api.getPublicCases()
    if (res.success && res.data) {
      cases.value = res.data
    }
  } catch (e) {
    console.error('获取案例失败:', e)
  }

  // 获取文章数据
  try {
    const res = await api.getPublicArticles({ pageSize: 4 })
    if (res.success && res.data) {
      articles.value = res.data.list || []
    }
  } catch (e) {
    console.error('获取文章失败:', e)
  }
})
</script>

<style scoped>
/* Hero区域 */
.hero {
  position: relative;
  height: 600px;
  background: linear-gradient(135deg, #0d47a1 0%, #1976d2 50%, #00acc1 100%);
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  overflow: hidden;
}

/* 背景图片遮罩 - 半透明深色让文字更清晰 */
.hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(13, 71, 161, 0.6) 0%, rgba(25, 118, 210, 0.4) 50%, rgba(0, 172, 193, 0.3) 100%);
}

.hero-content {
  position: relative;
  z-index: 1;
  text-align: center;
  color: #fff;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 16px;
  text-shadow: 2px 2px 8px rgba(0,0,0,0.5);
  color: #fff;
}

.hero-subtitle {
  font-size: 20px;
  margin-bottom: 32px;
  color: rgba(255, 255, 255, 0.95);
  text-shadow: 1px 1px 4px rgba(0,0,0,0.4);
}

.hero-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
  margin-bottom: 48px;
}

.hero-buttons .btn {
  padding: 14px 32px;
  font-size: 16px;
}

.hero-buttons .btn-outline {
  border-color: #fff;
  color: #fff;
}

.hero-buttons .btn-outline:hover {
  background: #fff;
  color: #0d47a1;
}

.hero-stats {
  display: flex;
  justify-content: center;
  gap: 60px;
}

.stat-item {
  display: flex;
  flex-direction: column;
  color: #fff;
  text-shadow: 1px 1px 3px rgba(0,0,0,0.4);
}

.stat-number {
  font-size: 36px;
  font-weight: 700;
  color: #fff;
}

.stat-label {
  font-size: 14px;
  opacity: 0.9;
  color: #fff;
}

/* 访客身份入口 */
.visitor-section {
  background: #fff;
  padding: 60px 0;
}

.visitor-tabs {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-bottom: 32px;
}

.visitor-tab {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 24px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  background: #fff;
  cursor: pointer;
  transition: all 0.3s;
}

.visitor-tab.active {
  border-color: #0d47a1;
  background: rgba(13, 71, 161, 0.05);
}

.visitor-tab .tab-icon {
  font-size: 24px;
}

.visitor-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  align-items: center;
}

.visitor-desc h3 {
  font-size: 24px;
  color: #0d47a1;
  margin-bottom: 16px;
}

.visitor-desc p {
  color: #666;
  margin-bottom: 16px;
}

.visitor-desc ul {
  margin-bottom: 24px;
}

.visitor-desc li {
  list-style: none;
  padding: 8px 0;
  padding-left: 24px;
  position: relative;
}

.visitor-desc li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #4caf50;
}

.visitor-image {
  display: flex;
  justify-content: center;
}

.image-placeholder {
  width: 300px;
  height: 200px;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 80px;
}

/* 产品卡片 */
.product-card {
  background: #fff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 24px rgba(0,0,0,0.12);
}

.product-image {
  aspect-ratio: 3 / 2;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  position: relative;
}
.product-image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.featured-badge {
  position: absolute;
  top: 8px;
  left: 8px;
  background: linear-gradient(135deg, #f44336, #e91e63);
  color: #fff;
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 12px;
  z-index: 2;
}

.product-info {
  padding: 20px;
}

.product-info h3 {
  font-size: 16px;
  margin-bottom: 8px;
}

.product-model {
  font-size: 13px;
  color: #0d47a1;
  margin-bottom: 8px;
}

.product-desc {
  font-size: 13px;
  color: #666;
  line-height: 1.5;
  margin-bottom: 12px;
}

.product-price {
  font-size: 20px;
  font-weight: 700;
  color: #f44336;
}

/* 解决方案卡片 */
.solution-card {
  background: #fff;
  padding: 32px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  position: relative;
}

.sol-icon {
  font-size: 48px;
  margin-bottom: 16px;
  width: 100%;
  height: 120px;
  background-size: cover;
  background-position: center;
  display: flex;
  align-items: center;
  justify-content: center;
}

.solution-card h3 {
  font-size: 18px;
  margin-bottom: 8px;
}

.solution-card p {
  color: #666;
  font-size: 14px;
  margin-bottom: 12px;
}

.sol-tag {
  display: inline-block;
  padding: 4px 12px;
  background: #e3f2fd;
  color: #0d47a1;
  border-radius: 20px;
  font-size: 12px;
}

/* 案例区域 */
.home-cases-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
}

.case-card-large,
.case-card-small {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
  display: flex;
  flex-direction: column;
}

.case-card-large:hover,
.case-card-small:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(0,0,0,0.15);
}

.case-card-large .case-img {
  height: 220px;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
  background-size: cover;
  background-position: center;
}

.case-card-small .case-img {
  height: 220px;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
  background-size: cover;
  background-position: center;
}

.case-info {
  padding: 20px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.case-card-large .case-info {
  background: linear-gradient(135deg, #0d47a1, #1976d2);
  color: #fff;
}

.case-card-large .case-location {
  color: rgba(255,255,255,0.9);
}

.case-card-large h3 {
  font-size: 20px;
  margin: 8px 0;
  color: #fff;
}

.case-card-large .case-data {
  opacity: 0.85;
  margin-bottom: 8px;
  font-size: 14px;
  color: rgba(255,255,255,0.9);
}

.case-card-small .case-location {
  color: #0d47a1;
}

.case-card-small h4 {
  font-size: 16px;
  margin-top: 8px;
  color: #333;
}

/* 资质认证 */
.cert-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 24px;
}

.cert-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px 32px;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.cert-icon {
  font-size: 32px;
}

/* 新闻卡片 */
.news-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.news-card {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.news-date {
  font-size: 12px;
  color: #0d47a1;
  margin-bottom: 12px;
}

.news-card h4 {
  font-size: 16px;
  margin-bottom: 12px;
  cursor: pointer;
  transition: color 0.3s;
}

.news-card h4:hover {
  color: #0d47a1;
}

.news-card p {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
}

/* CTA区域 */
.cta-section {
  background: linear-gradient(135deg, #0d47a1, #1976d2);
  padding: 80px 0;
  color: #fff;
  text-align: center;
}

.cta-content h2 {
  font-size: 32px;
  margin-bottom: 16px;
}

.cta-content p {
  font-size: 18px;
  opacity: 0.9;
  margin-bottom: 32px;
}

.cta-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.cta-buttons .btn-outline {
  border-color: #fff;
  color: #fff;
}

.cta-buttons .btn-outline:hover {
  background: #fff;
  color: #0d47a1;
}

@media (max-width: 992px) {
  .hero-title {
    font-size: 36px;
  }
  
  .hero-stats {
    gap: 30px;
  }
  
  .stat-number {
    font-size: 28px;
  }
  
  .visitor-content {
    grid-template-columns: 1fr;
  }
  
  .news-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero {
    height: auto;
    padding: 60px 0;
  }
  
  .hero-stats {
    flex-wrap: wrap;
    gap: 20px;
  }
  
  .home-cases-grid {
    grid-template-columns: 1fr;
  }
  
  .news-grid {
    grid-template-columns: 1fr;
  }
}
</style>
