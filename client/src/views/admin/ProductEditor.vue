<template>
  <div class="product-editor">
    <div class="editor-header">
      <h2>{{ isEdit ? '编辑产品' : '添加产品' }}</h2>
      <div class="header-actions">
        <el-button @click="$router.back()">取消</el-button>
        <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
      </div>
    </div>

    <div class="editor-layout">
      <div class="editor-main">
        <el-form label-position="top">
          <el-form-item label="产品名称">
            <el-input v-model="form.name" placeholder="请输入产品名称" />
          </el-form-item>
          <el-form-item label="产品型号">
            <el-input v-model="form.model" placeholder="请输入产品型号" />
          </el-form-item>
          <el-form-item label="产品描述">
            <el-input v-model="form.description" type="textarea" :rows="5" placeholder="产品描述" />
          </el-form-item>
          <el-form-item label="技术参数">
            <div class="params-editor">
              <div v-for="(param, index) in params" :key="index" class="param-row">
                <el-input v-model="param.name" placeholder="参数名" style="width: 150px" />
                <el-input v-model="param.value" placeholder="参数值" style="flex: 1" />
                <el-button type="danger" link @click="params.splice(index, 1)">删除</el-button>
              </div>
              <el-button @click="params.push({ name: '', value: '' })">添加参数</el-button>
            </div>
          </el-form-item>
        </el-form>
      </div>
      <div class="editor-side">
        <el-form label-position="top">
          <el-form-item label="产品分类">
            <el-select v-model="form.category_id" placeholder="选择分类" style="width: 100%">
              <el-option v-for="cat in categories" :key="cat.id" :label="cat.name" :value="cat.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="价格">
            <el-input-number v-model="form.price" :min="0" :step="100" style="width: 100%" />
          </el-form-item>
          <el-form-item label="产品状态">
            <el-radio-group v-model="form.status">
              <el-radio value="active">上架</el-radio>
              <el-radio value="inactive">下架</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="首页展示">
            <div class="featured-toggle">
              <el-switch v-model="form.featured" :disabled="featuredCount >= 6 && !form.featured" />
              <span class="featured-tip">开启后将在首页"核心产品"区域展示（已展示 {{ featuredCount }} / 6）</span>
            </div>
          </el-form-item>
          <el-form-item label="产品图片">
            <div class="product-images-editor">
              <div class="images-list">
                <div v-for="(img, index) in productImages" :key="index" class="image-item">
                  <el-image
                    :src="getImageUrl(img)"
                    :preview-src-list="productImages.map(i => getImageUrl(i))"
                    :initial-index="index"
                    fit="cover"
                    class="img-preview"
                    preview-teleported
                  />
                  <el-button type="danger" circle class="delete-btn" @click="removeImage(index)">×</el-button>
                </div>
              </div>
              <el-button type="primary" plain @click="openImagePicker">+ 选择图片</el-button>
              <div class="image-tip">建议尺寸 800x800 像素，支持多张图片</div>
            </div>
          </el-form-item>
          <el-form-item label="首页封面图片">
            <div class="cover-image-editor">
              <div v-if="form.cover_image" class="cover-preview">
                <el-image
                  :src="getImageUrl(form.cover_image)"
                  :preview-src-list="[getImageUrl(form.cover_image)]"
                  fit="cover"
                  class="cover-img"
                  preview-teleported
                />
                <el-button type="danger" circle size="small" class="cover-delete" @click="form.cover_image = ''">×</el-button>
              </div>
              <el-button v-else type="primary" plain @click="openCoverImagePicker">+ 选择封面图片</el-button>
              <div class="cover-tip">建议尺寸 1200x800 像素，用于首页推荐产品展示</div>
            </div>
          </el-form-item>

          <!-- SEO设置折叠面板 -->
          <el-collapse v-model="activeCollapse" class="seo-collapse">
            <el-collapse-item title="SEO优化设置" name="seo">
              <template #title>
                <div class="collapse-title">
                  <span>🔍 SEO优化设置</span>
                  <el-tag v-if="hasSeoData" type="success" size="small" style="margin-left: 8px;">已设置</el-tag>
                </div>
              </template>
              <div class="seo-form">
                <el-form-item label="SEO标题 (TDK)">
                  <el-input 
                    v-model="form.seo_title" 
                    placeholder="建议50-60字符，不填则使用产品名称"
                    maxlength="60"
                    show-word-limit
                  />
                  <div class="seo-tip">搜索引擎结果页显示的标题</div>
                </el-form-item>
                <el-form-item label="SEO描述">
                  <el-input 
                    v-model="form.seo_description" 
                    type="textarea" 
                    :rows="3"
                    placeholder="建议150-200字符，描述产品核心卖点"
                    maxlength="200"
                    show-word-limit
                  />
                  <div class="seo-tip">搜索引擎结果页显示的摘要</div>
                </el-form-item>
                <el-form-item label="SEO关键词">
                  <el-select
                    v-model="seoKeywords"
                    multiple
                    filterable
                    allow-create
                    default-first-option
                    placeholder="输入关键词后按回车添加"
                    style="width: 100%"
                  >
                    <el-option
                      v-for="item in suggestedKeywords"
                      :key="item"
                      :label="item"
                      :value="item"
                    />
                  </el-select>
                  <div class="seo-tip">建议3-5个关键词，用逗号或回车分隔</div>
                </el-form-item>
              </div>
            </el-collapse-item>
          </el-collapse>
        </el-form>
      </div>
    </div>

    <!-- 图片选择对话框 -->
    <el-dialog v-model="showImagePicker" title="选择图片" width="900px">
      <div class="image-picker">
        <div class="picker-header">
          <el-input v-model="imageKeyword" placeholder="搜索图片" style="width: 200px" clearable @change="searchImages" />
          <el-button @click="loadImages">搜索</el-button>
        </div>
        <div v-loading="loadingImages" class="picker-grid">
          <div v-for="img in imageList" :key="img.id" class="picker-item" :class="{ selected: selectedImageUrl === img.url }" @click="selectImage(img)">
            <el-image :src="getImageUrl(img.url)" fit="cover" class="picker-image" />
            <div class="picker-item-name">{{ img.originalname }}</div>
          </div>
        </div>
        <div v-if="imageList.length === 0 && !loadingImages" class="picker-empty">
          <span>暂无图片，请先上传</span>
        </div>
      </div>
      <template #footer>
        <el-button @click="showImagePicker = false">取消</el-button>
        <el-button type="primary" :disabled="!selectedImageUrl" @click="confirmImageSelection">确认选择</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import api from '@/api'

const route = useRoute()
const router = useRouter()
const saving = ref(false)
const categories = ref([])
const params = ref([])
const featuredCount = ref(0)

const isEdit = computed(() => !!route.params.id)

const form = reactive({
  name: '',
  model: '',
  description: '',
  category_id: null,
  price: 0,
  status: 'active',
  images: '',
  cover_image: '',
  featured: false,
  parameters: '',
  seo_title: '',
  seo_description: '',
  seo_keywords: ''
})

// SEO相关
const activeCollapse = ref([])
const seoKeywords = ref([])
const suggestedKeywords = ['农村污水处理', '在线监测设备', '水质监测', '微型监测站', '小型监测站', '污水处理设备', '环保设备', '水质传感器']

const hasSeoData = computed(() => {
  return form.seo_title || form.seo_description || form.seo_keywords
})

// 产品图片管理
const productImages = ref([])
const showImagePicker = ref(false)
const imageList = ref([])
const imageKeyword = ref('')
const selectedImageUrl = ref('')
const loadingImages = ref(false)
const imagePickerMode = ref('product') // 'product' 或 'cover'

const getImageUrl = (url) => {
  if (!url) return ''
  return url.startsWith('http') ? url : `http://localhost:3001${url}`
}

const removeImage = (index) => {
  productImages.value.splice(index, 1)
  updateFormImages()
}

const openImagePicker = () => {
  imagePickerMode.value = 'product'
  selectedImageUrl.value = ''
  loadImages()
  showImagePicker.value = true
}

const openCoverImagePicker = () => {
  imagePickerMode.value = 'cover'
  selectedImageUrl.value = form.cover_image || ''
  loadImages()
  showImagePicker.value = true
}

const loadImages = async () => {
  loadingImages.value = true
  try {
    const res = await api.getImages({ pageSize: 100 })
    if (res.success) {
      imageList.value = res.data.list || []
    }
  } catch (e) {
    console.error('加载图片失败', e)
  } finally {
    loadingImages.value = false
  }
}

const searchImages = async () => {
  loadingImages.value = true
  try {
    const res = await api.getImages({ keyword: imageKeyword.value, pageSize: 100 })
    if (res.success) {
      imageList.value = res.data.list || []
    }
  } catch (e) {
    console.error('搜索图片失败', e)
  } finally {
    loadingImages.value = false
  }
}

const selectImage = (img) => {
  selectedImageUrl.value = img.url
}

const confirmImageSelection = () => {
  if (selectedImageUrl.value) {
    if (imagePickerMode.value === 'cover') {
      form.cover_image = selectedImageUrl.value
    } else {
      productImages.value.push(selectedImageUrl.value)
      updateFormImages()
    }
    showImagePicker.value = false
  }
}

const updateFormImages = () => {
  form.images = JSON.stringify(productImages.value)
}

const fetchCategories = async () => {
  try {
    const res = await api.getCategories({ type: 'product' })
    if (res.success) {
      categories.value = res.data
    }
  } catch (e) {
    console.error('获取分类失败:', e)
  }
}

const fetchFeaturedCount = async () => {
  try {
    const res = await api.getProducts({ pageSize: 100 })
    if (res.success) {
      featuredCount.value = res.data.list.filter(p => p.featured).length
    }
  } catch (e) {
    console.error('获取首页展示数量失败:', e)
  }
}

const fetchProduct = async (id) => {
  try {
    const res = await api.getProduct(id)
    if (res.success) {
      Object.assign(form, res.data)
      if (res.data.parameters) {
        const parsed = typeof res.data.parameters === 'string'
          ? JSON.parse(res.data.parameters)
          : res.data.parameters
        params.value = parsed
      }
      // 处理首页展示
      form.featured = !!res.data.featured
      // 解析产品图片
      if (res.data.images) {
        const parsedImages = typeof res.data.images === 'string'
          ? JSON.parse(res.data.images)
          : res.data.images
        productImages.value = Array.isArray(parsedImages) ? parsedImages : []
      }
      // 处理SEO关键词
      if (res.data.seo_keywords) {
        seoKeywords.value = res.data.seo_keywords.split(',').filter(k => k.trim())
      }
    }
  } catch (e) {
    ElMessage.error('获取产品详情失败')
  }
}

const handleSave = async () => {
  if (!form.name) {
    ElMessage.warning('请输入产品名称')
    return
  }

  form.parameters = JSON.stringify(params.value)
  // 处理SEO关键词
  form.seo_keywords = seoKeywords.value.join(',')
  saving.value = true
  try {
    if (isEdit.value) {
      await api.updateProduct(route.params.id, form)
    } else {
      await api.createProduct(form)
    }
    ElMessage.success('保存成功')
    router.push('/admin/products')
  } catch (e) {
    ElMessage.error('保存失败')
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  fetchCategories()
  fetchFeaturedCount()
  if (isEdit.value) {
    fetchProduct(route.params.id)
  }
})
</script>

<style scoped>
.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.editor-header h2 {
  font-size: 18px;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.editor-layout {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 24px;
}

.editor-main,
.editor-side {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.params-editor {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.param-row {
  display: flex;
  gap: 8px;
  align-items: center;
}

.product-images-editor {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.images-list {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.image-item {
  position: relative;
  width: 100px;
  height: 100px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e8e8e8;
}

.img-preview {
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.img-preview /deep/ .el-image__inner {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.delete-btn {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 24px;
  height: 24px;
  min-width: 24px;
  padding: 0;
  font-size: 16px;
}

.cover-image-editor {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.cover-preview {
  position: relative;
  width: 200px;
  height: 150px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #e8e8e8;
}

.cover-img {
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.cover-delete {
  position: absolute;
  top: 4px;
  right: 4px;
}

.image-tip {
  font-size: 12px;
  color: #999;
}

.cover-tip {
  font-size: 12px;
  color: #999;
}

/* SEO折叠面板 */
.seo-collapse {
  margin-top: 16px;
  border: 1px solid #e4e7ed;
  border-radius: 4px;
}

.seo-collapse :deep(.el-collapse-item__header) {
  padding: 0 16px;
  font-weight: 500;
}

.seo-collapse :deep(.el-collapse-item__content) {
  padding: 16px;
}

.seo-form {
  padding: 8px 0;
}

.seo-tip {
  font-size: 12px;
  color: #909399;
  margin-top: 4px;
}

.collapse-title {
  display: flex;
  align-items: center;
}

.image-item .el-image__inner {
  width: 100%;
  height: 100%;
}

/* 图片选择器 */
.image-picker {
  min-height: 400px;
}

.picker-header {
  display: flex;
  gap: 12px;
  margin-bottom: 16px;
}

.picker-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
  max-height: 400px;
  overflow-y: auto;
}

.picker-item {
  border: 2px solid transparent;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.picker-item:hover {
  border-color: #ddd;
}

.picker-item.selected {
  border-color: var(--el-color-primary);
}

.picker-image {
  width: 100%;
  height: 100px;
  display: block;
}

.picker-item-name {
  padding: 8px;
  font-size: 12px;
  color: #666;
  background: #f9f9f9;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.picker-empty {
  text-align: center;
  padding: 60px;
  color: #999;
}

.featured-toggle {
  display: flex;
  align-items: center;
  gap: 12px;
}

.featured-tip {
  font-size: 12px;
  color: #999;
}

@media (max-width: 992px) {
  .editor-layout {
    grid-template-columns: 1fr;
  }
}
</style>
