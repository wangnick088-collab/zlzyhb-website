<template>
  <div class="support-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="container">
        <h1>技术支持</h1>
        <p>常见问题解答与技术支持服务</p>
      </div>
    </div>

    <!-- 搜索和分类 -->
    <div class="container section">
      <div class="search-bar">
        <el-input
          v-model="searchQuery"
          placeholder="搜索问题..."
          size="large"
          :prefix-icon="Search"
          clearable
          @input="filterFaqs"
        />
      </div>
      
      <div class="faq-categories">
        <button
          v-for="cat in categories"
          :key="cat.id"
          :class="['category-btn', { active: activeCategory === cat.id }]"
          @click="activeCategory = cat.id; filterFaqs()"
        >
          {{ cat.icon }} {{ cat.name }}
        </button>
      </div>
    </div>

    <!-- FAQ列表 -->
    <div class="container">
      <div class="faq-list">
        <div
          v-for="(faq, index) in filteredFaqs"
          :key="index"
          class="faq-item"
        >
          <div class="faq-question" @click="toggleFaq(index)">
            <span class="faq-icon">{{ faq.icon }}</span>
            <span class="faq-text">{{ faq.question }}</span>
            <span class="faq-arrow" :class="{ open: openFaqIndex === index }">▼</span>
          </div>
          <div class="faq-answer" v-show="openFaqIndex === index">
            <div v-html="faq.answer"></div>
          </div>
        </div>
      </div>

      <div v-if="filteredFaqs.length === 0" class="empty-state">
        <p>未找到相关问题，请尝试其他关键词或联系客服</p>
      </div>
    </div>

    <!-- 技术服务 -->
    <section class="services-section section">
      <div class="container">
        <div class="section-title">
          <h2>技术服务</h2>
          <p>我们提供全方位的专业技术支持</p>
        </div>
        <div class="services-grid">
          <div class="service-card">
            <div class="service-icon">📞</div>
            <h3>电话支持</h3>
            <p>工作日9:00-18:00专业工程师在线解答</p>
            <a href="tel:400-888-8888" class="service-link">400-888-8888</a>
          </div>
          <div class="service-card">
            <div class="service-icon">💬</div>
            <h3>在线客服</h3>
            <p>即时响应，快速解决您的问题</p>
            <button class="service-link" @click="showChat = true">立即咨询</button>
          </div>
          <div class="service-card">
            <div class="service-icon">📧</div>
            <h3>邮件支持</h3>
            <p>24小时内回复您的技术问题</p>
            <a href="mailto:support@zlzyhb.com" class="service-link">support@zlzyhb.com</a>
          </div>
          <div class="service-card">
            <div class="service-icon">🔧</div>
            <h3>上门服务</h3>
            <p>专业工程师现场安装调试培训</p>
            <router-link to="/contact" class="service-link">预约服务</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- 资料下载 -->
    <section class="downloads-section">
      <div class="container">
        <div class="section-title">
          <h2>资料下载</h2>
          <p>产品手册、技术方案、培训视频</p>
        </div>
        <div class="downloads-grid">
          <div class="download-item" v-for="doc in documents" :key="doc.name">
            <div class="download-icon">{{ doc.icon }}</div>
            <div class="download-info">
              <h4>{{ doc.name }}</h4>
              <p>{{ doc.desc }}</p>
            </div>
            <button class="download-btn" @click="downloadDoc(doc)">
              下载
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- 常见问题分类说明 -->
    <section class="guides-section section">
      <div class="container">
        <div class="section-title">
          <h2>选型指南</h2>
          <p>根据实际需求选择合适的监测方案</p>
        </div>
        <div class="guides-grid">
          <div class="guide-card">
            <h3>🏘️ 村级监测站选型</h3>
            <p>处理规模：0-200户农村用户</p>
            <ul>
              <li>推荐设备：ZL-CN-0011 / ZL-CN-0012</li>
              <li>监测参数：COD、氨氮、pH、流量</li>
              <li>供电方式：市电或太阳能</li>
              <li>运维周期：60天以上</li>
            </ul>
            <router-link to="/solutions#village" class="guide-link">查看方案 →</router-link>
          </div>
          <div class="guide-card">
            <h3>🏢 镇级监测站选型</h3>
            <p>处理规模：200-2000户</p>
            <ul>
              <li>推荐设备：总磷总氮在线监测仪</li>
              <li>监测参数：COD、氨氮、总磷、总氮</li>
              <li>供电方式：市电380V</li>
              <li>运维周期：30天以上</li>
            </ul>
            <router-link to="/solutions#town" class="guide-link">查看方案 →</router-link>
          </div>
          <div class="guide-card">
            <h3>☀️ 太阳能方案选型</h3>
            <p>无电力覆盖的偏远地区</p>
            <ul>
              <li>推荐配置：太阳能供电系统</li>
              <li>阴雨续航：≥7天</li>
              <li>通信方式：4G/北斗双模</li>
              <li>防护等级：IP67</li>
            </ul>
            <router-link to="/solutions#solar" class="guide-link">查看方案 →</router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- 联系方式 -->
    <section class="contact-section">
      <div class="container">
        <div class="contact-card">
          <h2>还有其他问题？</h2>
          <p>我们的技术团队随时为您解答</p>
          <div class="contact-buttons">
            <router-link to="/contact" class="btn btn-primary">联系我们</router-link>
            <a href="tel:400-888-8888" class="btn btn-outline">电话咨询</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { Search } from '@element-plus/icons-vue'

const searchQuery = ref('')
const activeCategory = ref('all')
const openFaqIndex = ref(null)

const categories = [
  { id: 'all', name: '全部', icon: '📋' },
  { id: 'selection', name: '选型咨询', icon: '🔍' },
  { id: 'technical', name: '技术问题', icon: '⚙️' },
  { id: 'operation', name: '运维问题', icon: '🔧' },
  { id: 'business', name: '商务问题', icon: '💼' }
]

const faqs = [
  // 选型咨询
  {
    icon: '🔍',
    category: 'selection',
    question: '如何选择适合自己的水质在线监测设备？',
    answer: `<p>选择水质监测设备需要考虑以下几个因素：</p>
      <ul>
        <li><strong>监测参数</strong>：根据实际需求确定需要监测的参数（如COD、氨氮、总磷等）</li>
        <li><strong>处理规模</strong>：根据污水设施的处理规模选择合适的设备型号</li>
        <li><strong>安装环境</strong>：考虑是否有电力供应、是否需要太阳能供电</li>
        <li><strong>数据传输</strong>：选择合适的通信方式（4G/NB-IoT/有线）</li>
      </ul>
      <p>如果您不确定如何选择，可以联系我们的销售顾问，我们提供免费选型咨询服务。</p>`
  },
  {
    icon: '🔍',
    category: 'selection',
    question: '微型站和小型站有什么区别？',
    answer: `<p>微型站和小型站的主要区别在于监测规模和配置：</p>
      <ul>
        <li><strong>微型站</strong>：适用于分散式农村污水设施，处理规模0-200户，体积小、安装简便，运维周期可达60天以上</li>
        <li><strong>小型站</strong>：适用于镇级污水处理厂，处理规模200-2000户，监测参数更全面，数据精度更高</li>
      </ul>
      <p>两种站型都支持4G无线传输和智慧水务平台接入。</p>`
  },
  {
    icon: '🔍',
    category: 'selection',
    question: '设备支持哪些监测参数？',
    answer: `<p>我们的水质在线监测设备支持以下参数：</p>
      <ul>
        <li>化学需氧量 (COD)</li>
        <li>氨氮 (NH3-N)</li>
        <li>总磷 (TP)</li>
        <li>总氮 (TN)</li>
        <li>pH值</li>
        <li>溶解氧 (DO)</li>
        <li>流量</li>
        <li>浊度</li>
        <li>电导率</li>
      </ul>
      <p>具体参数组合可根据实际需求定制。</p>`
  },
  // 技术问题
  {
    icon: '⚙️',
    category: 'technical',
    question: '设备如何接入监控平台？',
    answer: `<p>我们的设备支持多种方式接入监控平台：</p>
      <ul>
        <li><strong>HJ212协议</strong>：符合国家HJ212标准协议，可直接对接省级监控平台</li>
        <li><strong>API对接</strong>：提供标准RESTful API，支持第三方平台对接</li>
        <li><strong>私有协议</strong>：可根据客户需求定制通信协议</li>
      </ul>
      <p>我们提供完整的对接技术支持，确保数据稳定传输。</p>`
  },
  {
    icon: '⚙️',
    category: 'technical',
    question: '设备在低温环境下能否正常工作？',
    answer: `<p>我们的设备可在以下环境条件下正常工作：</p>
      <ul>
        <li><strong>工作温度</strong>：-10°C ~ 45°C（标准版）</li>
        <li><strong>宽温版本</strong>：-20°C ~ 60°C（需定制）</li>
        <li><strong>存储温度</strong>：-30°C ~ 70°C</li>
      </ul>
      <p>对于北方寒冷地区，我们建议选择带加热装置的设备型号，或选择太阳能供电方案（太阳能板可为设备加热）。</p>`
  },
  {
    icon: '⚙️',
    category: 'technical',
    question: '数据采集频率是多少？可以调整吗？',
    answer: `<p>设备数据采集频率可以灵活配置：</p>
      <ul>
        <li><strong>标准模式</strong>：每5分钟采集一次数据</li>
        <li><strong>快速模式</strong>：每2分钟采集一次数据（用于调试）</li>
        <li><strong>节能模式</strong>：每15分钟采集一次数据（延长运维周期）</li>
      </ul>
      <p>采集频率可通过智慧水务平台远程配置，无需现场操作。</p>`
  },
  // 运维问题
  {
    icon: '🔧',
    category: 'operation',
    question: '设备运维周期是多长？需要多久维护一次？',
    answer: `<p>不同设备的运维周期有所不同：</p>
      <ul>
        <li><strong>免试剂监测设备</strong>：运维周期可达60天以上，主要工作是定期添加试剂（如果有）</li>
        <li><strong>常规监测设备</strong>：运维周期约30天，需要定期更换试剂、清洗传感器</li>
        <li><strong>传感器维护</strong>：建议每3-6个月进行校准和清洁</li>
      </ul>
      <p>我们还提供运维托管服务，由专业团队负责设备维护。</p>`
  },
  {
    icon: '🔧',
    category: 'operation',
    question: '设备出现故障怎么办？响应时间是多久？',
    answer: `<p>我们提供完善的售后服务保障：</p>
      <ul>
        <li><strong>故障响应</strong>：省会城市2小时内到场，其他地区24小时内到场</li>
        <li><strong>远程诊断</strong>：通过智慧水务平台进行远程故障诊断</li>
        <li><strong>备机服务</strong>：提供备用设备，确保监测不中断</li>
        <li><strong>质保期限</strong>：设备质保期1年，传感器质保6个月</li>
      </ul>`
  },
  {
    icon: '🔧',
    category: 'operation',
    question: '如何判断传感器需要清洗或校准？',
    answer: `<p>以下情况表明传感器需要维护：</p>
      <ul>
        <li>监测数据持续偏离正常范围</li>
        <li>数据波动异常或无变化</li>
        <li>报警频繁出现</li>
        <li>设备运行时间达到维护周期</li>
      </ul>
      <p>智慧水务平台会提示设备维护周期，并在达到周期时提醒运维人员。</p>`
  },
  // 商务问题
  {
    icon: '💼',
    category: 'business',
    question: '产品有现货吗？交货周期是多久？',
    answer: `<p>我们的交货周期如下：</p>
      <ul>
        <li><strong>标准产品</strong>：有现货，3-5个工作日发货</li>
        <li><strong>定制产品</strong>：10-15个工作日</li>
        <li><strong>批量采购</strong>：根据数量确定交货周期</li>
      </ul>
      <p>偏远地区可能需要额外增加物流时间。</p>`
  },
  {
    icon: '💼',
    category: 'business',
    question: '可以提供样机试用吗？',
    answer: `<p>是的，我们可以提供样机试用服务：</p>
      <ul>
        <li>试用周期：1-2周</li>
        <li>试用押金：根据设备价值收取，试用后退还</li>
        <li>技术支持：提供免费安装调试和培训</li>
      </ul>
      <p>试用满意后可直接购买，试用费用可抵扣货款。</p>`
  },
  {
    icon: '💼',
    category: 'business',
    question: '批量采购有折扣吗？',
    answer: `<p>我们有完善的批量采购优惠政策：</p>
      <ul>
        <li><strong>5-10台</strong>：享受出厂价9.5折</li>
        <li><strong>11-50台</strong>：享受出厂价9折</li>
        <li><strong>50台以上</strong>：享受出厂价8.5折或更低</li>
      </ul>
      <p>具体折扣请与销售顾问洽谈，我们可根据项目情况提供最优方案。</p>`
  }
]

const filteredFaqs = ref([...faqs])

const documents = [
  { icon: '📖', name: '产品选型手册', desc: '详细的产品参数对比和选型指南' },
  { icon: '📄', name: '技术方案白皮书', desc: '各场景解决方案技术文档' },
  { icon: '🎬', name: '安装培训视频', desc: '设备安装调试视频教程' },
  { icon: '📊', name: '运维手册', desc: '日常运维操作指南' }
]

const toggleFaq = (index) => {
  openFaqIndex.value = openFaqIndex.value === index ? null : index
}

const filterFaqs = () => {
  filteredFaqs.value = faqs.filter(faq => {
    const matchCategory = activeCategory.value === 'all' || faq.category === activeCategory.value
    const matchSearch = !searchQuery.value || 
      faq.question.toLowerCase().includes(searchQuery.value.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.value.toLowerCase())
    return matchCategory && matchSearch
  })
}

const downloadDoc = (doc) => {
  alert(`即将下载：${doc.name}\n（实际下载功能需对接后端）`)
}

onMounted(() => {
  document.title = '技术支持 - 湛蓝之源智慧水务'
})
</script>

<style scoped>
.page-header {
  background: linear-gradient(135deg, #0d47a1 0%, #1976d2 50%, #00acc1 100%);
  color: #fff;
  padding: 60px 0;
  text-align: center;
}

.page-header h1 {
  font-size: 36px;
  margin-bottom: 12px;
}

.page-header p {
  font-size: 18px;
  opacity: 0.9;
}

.search-bar {
  max-width: 600px;
  margin: 0 auto 24px;
}

.faq-categories {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
  margin-bottom: 32px;
}

.category-btn {
  padding: 10px 20px;
  border: 2px solid #e0e0e0;
  border-radius: 24px;
  background: #fff;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 14px;
}

.category-btn:hover {
  border-color: #0d47a1;
}

.category-btn.active {
  background: #0d47a1;
  border-color: #0d47a1;
  color: #fff;
}

.faq-list {
  max-width: 800px;
  margin: 0 auto;
}

.faq-item {
  background: #fff;
  border-radius: 12px;
  margin-bottom: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.faq-question {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 20px;
  cursor: pointer;
  transition: background 0.3s;
}

.faq-question:hover {
  background: #f5f5f5;
}

.faq-icon {
  font-size: 20px;
}

.faq-text {
  flex: 1;
  font-weight: 500;
  color: #333;
}

.faq-arrow {
  font-size: 12px;
  color: #999;
  transition: transform 0.3s;
}

.faq-arrow.open {
  transform: rotate(180deg);
}

.faq-answer {
  padding: 0 20px 20px 52px;
  color: #666;
  line-height: 1.8;
}

.faq-answer ul {
  margin: 12px 0;
  padding-left: 20px;
}

.faq-answer li {
  margin-bottom: 8px;
}

.empty-state {
  text-align: center;
  padding: 60px 0;
  color: #999;
}

.services-section {
  background: #f5f7fa;
}

.section-title {
  text-align: center;
  margin-bottom: 40px;
}

.section-title h2 {
  font-size: 28px;
  color: #0d47a1;
  margin-bottom: 8px;
}

.section-title p {
  color: #666;
}

.services-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.service-card {
  background: #fff;
  padding: 32px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.service-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.service-card h3 {
  font-size: 18px;
  margin-bottom: 8px;
}

.service-card p {
  color: #666;
  font-size: 14px;
  margin-bottom: 16px;
}

.service-link {
  color: #0d47a1;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
}

.service-link:hover {
  text-decoration: underline;
}

.downloads-section {
  background: #fff;
  padding: 60px 0;
}

.downloads-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.download-item {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 12px;
}

.download-icon {
  font-size: 32px;
}

.download-info {
  flex: 1;
}

.download-info h4 {
  font-size: 16px;
  margin-bottom: 4px;
}

.download-info p {
  color: #666;
  font-size: 13px;
}

.download-btn {
  padding: 8px 20px;
  background: #0d47a1;
  color: #fff;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.3s;
}

.download-btn:hover {
  background: #1565c0;
}

.guides-section {
  background: #f5f7fa;
}

.guides-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.guide-card {
  background: #fff;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.guide-card h3 {
  font-size: 18px;
  color: #0d47a1;
  margin-bottom: 8px;
}

.guide-card > p {
  color: #666;
  margin-bottom: 16px;
  font-size: 14px;
}

.guide-card ul {
  list-style: none;
  margin-bottom: 20px;
}

.guide-card li {
  padding: 6px 0;
  color: #555;
  font-size: 14px;
}

.guide-link {
  color: #0d47a1;
  font-weight: 500;
  text-decoration: none;
}

.guide-link:hover {
  text-decoration: underline;
}

.contact-section {
  background: linear-gradient(135deg, #0d47a1, #1976d2);
  padding: 80px 0;
}

.contact-card {
  text-align: center;
  color: #fff;
}

.contact-card h2 {
  font-size: 28px;
  margin-bottom: 12px;
}

.contact-card p {
  font-size: 16px;
  opacity: 0.9;
  margin-bottom: 32px;
}

.contact-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.contact-buttons .btn-outline {
  border-color: #fff;
  color: #fff;
}

.contact-buttons .btn-outline:hover {
  background: #fff;
  color: #0d47a1;
}

@media (max-width: 992px) {
  .services-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .services-grid,
  .guides-grid {
    grid-template-columns: 1fr;
  }

  .downloads-grid {
    grid-template-columns: 1fr;
  }
}
</style>
