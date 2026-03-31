<template>
  <div class="seo-settings">
    <div class="settings-header">
      <h2>搜索优化设置</h2>
      <p class="subtitle">配置网站SEO和GEO优化，提升搜索引擎和AI模型的收录效果</p>
    </div>

    <el-tabs v-model="activeTab" class="settings-tabs" type="border-card">
      <!-- 首页SEO设置 -->
      <el-tab-pane label="首页优化" name="home">
        <div class="seo-section">
          <div class="section-header">
            <h3>首页 TDK 设置</h3>
            <p class="section-desc">TDK (Title/Description/Keywords) 是搜索引擎优化的核心</p>
          </div>

          <div class="form-grid">
            <div class="form-item full-width">
              <label class="form-label">
                页面标题 (Title)
                <el-tooltip content="显示在浏览器标签和搜索结果中，建议50-60字符">
                  <el-icon class="tooltip-icon"><QuestionFilled /></el-icon>
                </el-tooltip>
              </label>
              <el-input 
                v-model="seoData.home.meta_title" 
                placeholder="如：湛蓝之源环保 | 农村污水处理设备厂家"
                maxlength="80"
                show-word-limit
              />
              <div class="form-tip">
                <span :class="{ 'warning': seoData.home.meta_title?.length > 60 }">
                  当前 {{ seoData.home.meta_title?.length || 0 }} 字符
                </span>
                <span class="tip-text">建议包含核心关键词：品牌名 + 业务 + 地域</span>
              </div>
            </div>

            <div class="form-item full-width">
              <label class="form-label">
                页面描述 (Description)
                <el-tooltip content="显示在搜索结果摘要中，建议150-200字符">
                  <el-icon class="tooltip-icon"><QuestionFilled /></el-icon>
                </el-tooltip>
              </label>
              <el-input 
                v-model="seoData.home.meta_description" 
                type="textarea" 
                :rows="3"
                placeholder="简要描述公司业务，包含核心关键词"
                maxlength="300"
                show-word-limit
              />
              <div class="form-tip">
                <span :class="{ 'warning': seoData.home.meta_description?.length > 200 }">
                  当前 {{ seoData.home.meta_description?.length || 0 }} 字符
                </span>
                <span class="tip-text">建议包含服务内容、地域覆盖、核心优势</span>
              </div>
            </div>

            <div class="form-item full-width">
              <label class="form-label">
                关键词 (Keywords)
                <el-tooltip content="多个关键词用英文逗号分隔，建议5-10个">
                  <el-icon class="tooltip-icon"><QuestionFilled /></el-icon>
                </el-tooltip>
              </label>
              <el-input 
                v-model="seoData.home.meta_keywords" 
                placeholder="如：农村污水处理设备,在线监测设备,广东环保公司"
              />
              <div class="keyword-tags">
                <el-tag 
                  v-for="tag in homeKeywords" 
                  :key="tag" 
                  size="small"
                  closable
                  @close="removeKeyword('home', tag)"
                >
                  {{ tag }}
                </el-tag>
                <el-input
                  v-if="homeInputVisible"
                  ref="homeKeywordInput"
                  v-model="homeInputValue"
                  class="keyword-input"
                  size="small"
                  @keyup.enter="addKeyword('home')"
                  @blur="addKeyword('home')"
                />
                <el-button v-else size="small" @click="showKeywordInput('home')">
                  + 添加关键词
                </el-button>
              </div>
            </div>
          </div>
        </div>

        <div class="seo-section">
          <div class="section-header">
            <h3>社交分享设置</h3>
            <p class="section-desc">设置微信、微博等国内平台分享时的展示内容</p>
          </div>

          <div class="form-grid">
            <div class="form-item">
              <label class="form-label">分享标题</label>
              <el-input v-model="seoData.home.og_title" placeholder="微信/微博分享标题" />
            </div>

            <div class="form-item">
              <label class="form-label">分享图片</label>
              <div class="image-input-group">
                <el-input v-model="seoData.home.og_image" placeholder="图片URL" />
                <el-button @click="openImagePicker('home', 'og_image')">选择图片</el-button>
              </div>
            </div>

            <div class="form-item full-width">
              <label class="form-label">分享描述</label>
              <el-input 
                v-model="seoData.home.og_description" 
                type="textarea" 
                :rows="2"
                placeholder="微信/微博分享描述"
              />
            </div>
          </div>
        </div>
      </el-tab-pane>

      <!-- 产品中心SEO -->
      <el-tab-pane label="产品中心" name="products">
        <div class="seo-section">
          <div class="section-header">
            <h3>产品中心页面优化</h3>
          </div>

          <div class="form-grid">
            <div class="form-item full-width">
              <label class="form-label">页面标题</label>
              <el-input v-model="seoData.products.meta_title" placeholder="产品中心页面标题" />
            </div>

            <div class="form-item full-width">
              <label class="form-label">页面描述</label>
              <el-input 
                v-model="seoData.products.meta_description" 
                type="textarea" 
                :rows="3"
                placeholder="描述产品中心的内容"
              />
            </div>

            <div class="form-item full-width">
              <label class="form-label">关键词</label>
              <el-input v-model="seoData.products.meta_keywords" placeholder="产品相关关键词" />
            </div>
          </div>
        </div>
      </el-tab-pane>

      <!-- 案例中心SEO -->
      <el-tab-pane label="成功案例" name="cases">
        <div class="seo-section">
          <div class="section-header">
            <h3>案例中心页面优化</h3>
          </div>

          <div class="form-grid">
            <div class="form-item full-width">
              <label class="form-label">页面标题</label>
              <el-input v-model="seoData.cases.meta_title" placeholder="案例中心页面标题" />
            </div>

            <div class="form-item full-width">
              <label class="form-label">页面描述</label>
              <el-input 
                v-model="seoData.cases.meta_description" 
                type="textarea" 
                :rows="3"
                placeholder="描述案例中心的内容"
              />
            </div>

            <div class="form-item full-width">
              <label class="form-label">关键词</label>
              <el-input v-model="seoData.cases.meta_keywords" placeholder="案例相关关键词" />
            </div>
          </div>
        </div>
      </el-tab-pane>

      <!-- 关于我们SEO -->
      <el-tab-pane label="关于我们" name="about">
        <div class="seo-section">
          <div class="section-header">
            <h3>关于我们页面优化</h3>
          </div>

          <div class="form-grid">
            <div class="form-item full-width">
              <label class="form-label">页面标题</label>
              <el-input v-model="seoData.about.meta_title" placeholder="关于我们页面标题" />
            </div>

            <div class="form-item full-width">
              <label class="form-label">页面描述</label>
              <el-input 
                v-model="seoData.about.meta_description" 
                type="textarea" 
                :rows="3"
                placeholder="描述公司信息"
              />
            </div>

            <div class="form-item full-width">
              <label class="form-label">关键词</label>
              <el-input v-model="seoData.about.meta_keywords" placeholder="公司相关关键词" />
            </div>
          </div>
        </div>
      </el-tab-pane>

      <!-- 联系我们SEO -->
      <el-tab-pane label="联系我们" name="contact">
        <div class="seo-section">
          <div class="section-header">
            <h3>联系我们页面优化</h3>
          </div>

          <div class="form-grid">
            <div class="form-item full-width">
              <label class="form-label">页面标题</label>
              <el-input v-model="seoData.contact.meta_title" placeholder="联系我们页面标题" />
            </div>

            <div class="form-item full-width">
              <label class="form-label">页面描述</label>
              <el-input 
                v-model="seoData.contact.meta_description" 
                type="textarea" 
                :rows="3"
                placeholder="描述联系方式"
              />
            </div>

            <div class="form-item full-width">
              <label class="form-label">关键词</label>
              <el-input v-model="seoData.contact.meta_keywords" placeholder="联系相关关键词" />
            </div>
          </div>
        </div>
      </el-tab-pane>

      <!-- GEO AI优化 -->
      <el-tab-pane label="GEO AI优化" name="geo">
        <div class="seo-section">
          <div class="section-header">
            <h3>AI搜索引擎优化</h3>
            <p class="section-desc">优化内容以便AI模型（豆包、DeepSeek、Kimi、通义千问等）更好地理解和引用</p>
          </div>

          <div class="form-grid">
            <div class="form-item full-width">
              <label class="form-label">
                品牌名称
                <el-tooltip content="AI搜索时用于识别品牌的关键词">
                  <el-icon class="tooltip-icon"><QuestionFilled /></el-icon>
                </el-tooltip>
              </label>
              <el-input v-model="geoData.geo_brand_name" placeholder="如：湛蓝之源环保" />
            </div>

            <div class="form-item full-width">
              <label class="form-label">
                品牌描述
                <el-tooltip content="用于AI回答时的内容摘要，50-200字">
                  <el-icon class="tooltip-icon"><QuestionFilled /></el-icon>
                </el-tooltip>
              </label>
              <el-input 
                v-model="geoData.geo_description" 
                type="textarea" 
                :rows="4"
                placeholder="详细描述公司业务、产品、服务范围"
                maxlength="500"
                show-word-limit
              />
            </div>

            <div class="form-item full-width">
              <label class="form-label">
                E-E-A-T 资质说明
                <el-tooltip content="展示专业度、权威性、可信度，帮助AI评估内容质量">
                  <el-icon class="tooltip-icon"><QuestionFilled /></el-icon>
                </el-tooltip>
              </label>
              <div class="eat-fields">
                <el-input 
                  v-model="eatData.expertise" 
                  placeholder="专业度：如'公司拥有多年农村污水处理行业经验'"
                />
                <el-input 
                  v-model="eatData.authority" 
                  placeholder="权威性：如'产品通过CCEP环保认证，参与多个省级示范项目'"
                />
                <el-input 
                  v-model="eatData.trustworthiness" 
                  placeholder="可信度：如'提供7×24小时技术支持，客户满意度高'"
                />
              </div>
            </div>

            <div class="form-item full-width">
              <label class="form-label">
                FAQ 常见问题
                <el-tooltip content="常见问题解答，提升AI引用概率">
                  <el-icon class="tooltip-icon"><QuestionFilled /></el-icon>
                </el-tooltip>
              </label>
              <div class="faq-list">
                <div v-for="(faq, index) in faqList" :key="index" class="faq-item">
                  <el-input v-model="faq.question" placeholder="问题" class="faq-question" />
                  <el-input 
                    v-model="faq.answer" 
                    type="textarea" 
                    :rows="2"
                    placeholder="答案"
                    class="faq-answer"
                  />
                  <el-button type="danger" size="small" @click="removeFaq(index)">删除</el-button>
                </div>
                <el-button type="primary" @click="addFaq" class="add-faq-btn">
                  + 添加FAQ
                </el-button>
              </div>
            </div>
          </div>
        </div>
      </el-tab-pane>

      <!-- 搜索引擎设置 -->
      <el-tab-pane label="搜索引擎" name="search">
        <div class="seo-section">
          <div class="section-header">
            <h3>搜索引擎收录设置</h3>
            <p class="section-desc">配置各大搜索引擎的收录和验证</p>
          </div>

          <div class="search-engines">
            <div class="engine-item">
              <div class="engine-header">
                <img src="https://www.baidu.com/favicon.ico" alt="百度" class="engine-icon" />
                <span class="engine-name">百度搜索</span>
              </div>
              <div class="engine-settings">
                <el-input v-model="searchEngines.baidu_verify" placeholder="百度站长验证代码 (如: baidu-site-verification)" />
                <div class="engine-links">
                  <a href="https://ziyuan.baidu.com" target="_blank" class="link-btn">
                    <el-button size="small" type="primary" plain>百度站长平台</el-button>
                  </a>
                  <a href="https://ziyuan.baidu.com/linksubmit/index" target="_blank" class="link-btn">
                    <el-button size="small" plain>链接提交</el-button>
                  </a>
                </div>
              </div>
            </div>

            <div class="engine-item">
              <div class="engine-header">
                <img src="https://www.sogou.com/favicon.ico" alt="搜狗" class="engine-icon" />
                <span class="engine-name">搜狗搜索</span>
              </div>
              <div class="engine-settings">
                <el-input v-model="searchEngines.sogou_verify" placeholder="搜狗站长验证代码" />
                <div class="engine-links">
                  <a href="https://zhanzhang.sogou.com" target="_blank" class="link-btn">
                    <el-button size="small" type="primary" plain>搜狗站长平台</el-button>
                  </a>
                </div>
              </div>
            </div>

            <div class="engine-item">
              <div class="engine-header">
                <img src="https://www.bing.com/favicon.ico" alt="必应" class="engine-icon" />
                <span class="engine-name">必应搜索</span>
              </div>
              <div class="engine-settings">
                <el-input v-model="searchEngines.bing_verify" placeholder="Bing站长验证代码 (msvalidate.01)" />
                <div class="engine-links">
                  <a href="https://www.bing.com/webmasters" target="_blank" class="link-btn">
                    <el-button size="small" type="primary" plain>Bing Webmaster</el-button>
                  </a>
                </div>
              </div>
            </div>

            <div class="engine-item">
              <div class="engine-header">
                <img src="https://www.so.com/favicon.ico" alt="360" class="engine-icon" />
                <span class="engine-name">360搜索</span>
              </div>
              <div class="engine-settings">
                <el-input v-model="searchEngines.so_verify" placeholder="360站长验证代码" />
                <div class="engine-links">
                  <a href="http://zhanzhang.so.com" target="_blank" class="link-btn">
                    <el-button size="small" type="primary" plain>360站长平台</el-button>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div class="sitemap-section">
            <h4>Sitemap 站点地图</h4>
            <div class="sitemap-info">
              <p>站点地图地址：<code>{{ baseUrl }}/sitemap.xml</code></p>
              <el-button type="primary" size="small" @click="regenerateSitemap">重新生成 Sitemap</el-button>
            </div>
          </div>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 保存按钮 -->
    <div class="settings-footer">
      <el-button type="primary" size="large" @click="saveSettings" :loading="saving">
        保存设置
      </el-button>
      <el-button size="large" @click="previewSettings">预览效果</el-button>
    </div>

    <!-- 图片选择弹窗 -->
    <el-dialog
      v-model="imagePickerVisible"
      title="选择图片"
      width="800px"
    >
      <div class="image-library">
        <div v-if="images.length === 0" class="empty-tip">
          <p>暂无图片，请先上传图片</p>
          <el-button type="primary" @click="goToImageLibrary">前往图片库上传</el-button>
        </div>
        <div v-else class="image-grid">
          <div
            v-for="img in images"
            :key="img.id"
            class="image-item"
            @click="selectImage(img)"
          >
            <img :src="img.url" :alt="img.name" />
            <p class="image-name">{{ img.name }}</p>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, nextTick } from 'vue'
import { ElMessage } from 'element-plus'
import { QuestionFilled } from '@element-plus/icons-vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

const router = useRouter()
const activeTab = ref('home')
const saving = ref(false)
const baseUrl = ref(window.location.origin)

// 图片库数据
const images = ref([])

// SEO数据
const seoData = reactive({
  home: {
    meta_title: '',
    meta_description: '',
    meta_keywords: '',
    og_title: '',
    og_description: '',
    og_image: ''
  },
  products: {
    meta_title: '',
    meta_description: '',
    meta_keywords: ''
  },
  cases: {
    meta_title: '',
    meta_description: '',
    meta_keywords: ''
  },
  about: {
    meta_title: '',
    meta_description: '',
    meta_keywords: ''
  },
  contact: {
    meta_title: '',
    meta_description: '',
    meta_keywords: ''
  }
})

// GEO数据
const geoData = reactive({
  geo_brand_name: '',
  geo_description: '',
  geo_eat: '',
  geo_faq: ''
})

// E-E-A-T数据
const eatData = reactive({
  expertise: '',
  authority: '',
  trustworthiness: ''
})

// FAQ列表
const faqList = ref([])

// 搜索引擎验证
const searchEngines = reactive({
  baidu_verify: '',
  sogou_verify: '',
  bing_verify: '',
  so_verify: ''
})

// 关键词输入
const homeInputVisible = ref(false)
const homeInputValue = ref('')
const homeKeywordInput = ref(null)

const homeKeywords = computed(() => {
  return seoData.home.meta_keywords?.split(',').filter(k => k.trim()) || []
})

// 显示关键词输入
const showKeywordInput = (page) => {
  if (page === 'home') {
    homeInputVisible.value = true
    nextTick(() => {
      homeKeywordInput.value?.focus()
    })
  }
}

// 添加关键词
const addKeyword = (page) => {
  if (page === 'home') {
    if (homeInputValue.value) {
      const keywords = seoData.home.meta_keywords?.split(',').filter(k => k.trim()) || []
      keywords.push(homeInputValue.value.trim())
      seoData.home.meta_keywords = keywords.join(',')
    }
    homeInputVisible.value = false
    homeInputValue.value = ''
  }
}

// 删除关键词
const removeKeyword = (page, tag) => {
  if (page === 'home') {
    const keywords = seoData.home.meta_keywords?.split(',').filter(k => k.trim()) || []
    const index = keywords.indexOf(tag)
    if (index > -1) {
      keywords.splice(index, 1)
      seoData.home.meta_keywords = keywords.join(',')
    }
  }
}

// FAQ操作
const addFaq = () => {
  faqList.value.push({ question: '', answer: '' })
}

const removeFaq = (index) => {
  faqList.value.splice(index, 1)
}

// 图片选择器
const imagePickerVisible = ref(false)
const currentImageField = ref({ page: '', field: '' })

const openImagePicker = (page, field) => {
  currentImageField.value = { page, field }
  loadImages()
  imagePickerVisible.value = true
}

const loadImages = async () => {
  try {
    const res = await axios.get('/api/images')
    if (res.data.success) {
      images.value = res.data.data || []
    }
  } catch (error) {
    console.error('加载图片失败', error)
  }
}

const selectImage = (img) => {
  const { page, field } = currentImageField.value
  if (page && field && seoData[page]) {
    seoData[page][field] = img.url
  }
  imagePickerVisible.value = false
}

const goToImageLibrary = () => {
  router.push('/admin/images')
}

// 加载设置
const loadSettings = async () => {
  try {
    const res = await axios.get('/api/seo')
    if (res.data.success) {
      const data = res.data.data
      
      // 填充SEO数据
      data.forEach(item => {
        if (seoData[item.page_type]) {
          seoData[item.page_type].meta_title = item.meta_title || ''
          seoData[item.page_type].meta_description = item.meta_description || ''
          seoData[item.page_type].meta_keywords = item.meta_keywords || ''
          if (item.og_title !== undefined) seoData[item.page_type].og_title = item.og_title
          if (item.og_description !== undefined) seoData[item.page_type].og_description = item.og_description
          if (item.og_image !== undefined) seoData[item.page_type].og_image = item.og_image
        }
        
        // 填充GEO数据（使用home页面的数据）
        if (item.page_type === 'home') {
          geoData.geo_brand_name = item.geo_brand_name || ''
          geoData.geo_description = item.geo_description || ''
          
          // 解析E-E-A-T
          if (item.geo_eat) {
            try {
              const eat = JSON.parse(item.geo_eat)
              eatData.expertise = eat.expertise || ''
              eatData.authority = eat.authority || ''
              eatData.trustworthiness = eat.trustworthiness || ''
            } catch (e) {}
          }
          
          // 解析FAQ
          if (item.geo_faq) {
            try {
              faqList.value = JSON.parse(item.geo_faq)
            } catch (e) {
              faqList.value = []
            }
          }
        }
      })
    }
  } catch (error) {
    ElMessage.error('加载设置失败')
  }
}

// 保存设置
const saveSettings = async () => {
  saving.value = true
  try {
    // 准备E-E-A-T JSON
    const eatJson = JSON.stringify({
      expertise: eatData.expertise,
      authority: eatData.authority,
      trustworthiness: eatData.trustworthiness
    })
    
    // 准备FAQ JSON
    const faqJson = JSON.stringify(faqList.value.filter(f => f.question && f.answer))
    
    // 保存各页面SEO
    const savePromises = Object.keys(seoData).map(async (pageType) => {
      const data = {
        ...seoData[pageType],
        schema_type: getSchemaType(pageType),
        geo_brand_name: pageType === 'home' ? geoData.geo_brand_name : undefined,
        geo_description: pageType === 'home' ? geoData.geo_description : undefined,
        geo_eat: pageType === 'home' ? eatJson : undefined,
        geo_faq: pageType === 'home' ? faqJson : undefined
      }
      return axios.put(`/api/seo/${pageType}`, data)
    })
    
    await Promise.all(savePromises)
    ElMessage.success('设置保存成功')
  } catch (error) {
    ElMessage.error('保存失败：' + (error.response?.data?.message || error.message))
  } finally {
    saving.value = false
  }
}

// 获取Schema类型
const getSchemaType = (pageType) => {
  const types = {
    home: 'LocalBusiness',
    products: 'ItemList',
    cases: 'ItemList',
    about: 'Organization',
    contact: 'ContactPage'
  }
  return types[pageType] || ''
}

// 预览设置
const previewSettings = () => {
  window.open('/', '_blank')
}

// 重新生成Sitemap
const regenerateSitemap = async () => {
  try {
    await axios.post('/api/seo/sitemap/regenerate')
    ElMessage.success('Sitemap重新生成成功')
  } catch (error) {
    ElMessage.error('生成失败')
  }
}

onMounted(() => {
  loadSettings()
})
</script>

<style scoped>
.seo-settings {
  max-width: 1200px;
}

.settings-header {
  margin-bottom: 24px;
}

.settings-header h2 {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.subtitle {
  color: #666;
  font-size: 14px;
}

.settings-tabs {
  background: #fff;
  border-radius: 8px;
}

.seo-section {
  padding: 24px;
}

.section-header {
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e8e8e8;
}

.section-header h3 {
  font-size: 18px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.section-desc {
  color: #666;
  font-size: 14px;
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-item.full-width {
  grid-column: span 2;
}

.form-label {
  font-weight: 500;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;
}

.tooltip-icon {
  color: #999;
  cursor: help;
}

.form-tip {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #666;
}

.form-tip .warning {
  color: #f56c6c;
}

.form-tip .tip-text {
  color: #999;
}

.keyword-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 8px;
}

.keyword-input {
  width: 100px;
}

.image-input-group {
  display: flex;
  gap: 12px;
}

.eat-fields {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.faq-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.faq-item {
  display: grid;
  grid-template-columns: 1fr 2fr auto;
  gap: 12px;
  align-items: start;
  padding: 16px;
  background: #f5f7fa;
  border-radius: 8px;
}

.add-faq-btn {
  align-self: flex-start;
}

.search-engines {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.engine-item {
  padding: 20px;
  background: #f5f7fa;
  border-radius: 8px;
}

.engine-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.engine-icon {
  width: 24px;
  height: 24px;
}

.engine-name {
  font-weight: 600;
  font-size: 16px;
}

.engine-settings {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.engine-links {
  display: flex;
  gap: 12px;
}

.sitemap-section {
  margin-top: 32px;
  padding-top: 24px;
  border-top: 1px solid #e8e8e8;
}

.sitemap-section h4 {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 16px;
}

.sitemap-info {
  display: flex;
  align-items: center;
  gap: 16px;
}

.sitemap-info code {
  background: #f5f7fa;
  padding: 8px 16px;
  border-radius: 4px;
  font-family: monospace;
}

.settings-footer {
  margin-top: 24px;
  padding: 24px;
  background: #fff;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  gap: 16px;
}

@media (max-width: 768px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
  
  .form-item.full-width {
    grid-column: span 1;
  }
  
  .faq-item {
    grid-template-columns: 1fr;
  }
}

/* 图片库样式 */
.image-library {
  max-height: 500px;
  overflow-y: auto;
}

.empty-tip {
  text-align: center;
  padding: 40px;
  color: #666;
}

.empty-tip p {
  margin-bottom: 16px;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 16px;
}

.image-item {
  cursor: pointer;
  border: 2px solid transparent;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s;
}

.image-item:hover {
  border-color: #409eff;
}

.image-item img {
  width: 100%;
  height: 120px;
  object-fit: cover;
}

.image-item .image-name {
  padding: 8px;
  font-size: 12px;
  color: #666;
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
