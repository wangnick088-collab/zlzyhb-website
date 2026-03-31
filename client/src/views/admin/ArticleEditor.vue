<template>
  <div class="article-editor">
    <div class="editor-header">
      <h2>{{ isEdit ? '编辑文章' : '创建文章' }}</h2>
      <div class="header-actions">
        <el-button @click="$router.back()">取消</el-button>
        <el-button type="primary" :loading="saving" @click="handleSave">保存</el-button>
      </div>
    </div>

    <div class="editor-layout">
      <div class="editor-main">
        <el-form label-position="top">
          <el-form-item label="文章标题">
            <el-input v-model="form.title" placeholder="请输入文章标题" />
          </el-form-item>
          <el-form-item label="文章内容">
            <el-input 
              v-model="form.content" 
              type="textarea" 
              :rows="15"
              placeholder="请输入文章内容（支持Markdown）"
            />
          </el-form-item>
        </el-form>
      </div>
      <div class="editor-side">
        <el-form label-position="top">
          <el-form-item label="分类">
            <el-select v-model="form.category_id" placeholder="选择分类" style="width: 100%">
              <el-option v-for="cat in categories" :key="cat.id" :label="cat.name" :value="cat.id" />
            </el-select>
          </el-form-item>
          <el-form-item label="摘要">
            <el-input v-model="form.excerpt" type="textarea" :rows="3" placeholder="文章摘要" />
          </el-form-item>
          <el-form-item label="标签">
            <el-input v-model="form.tags" placeholder="多个标签用逗号分隔" />
          </el-form-item>
          <el-form-item label="封面图片">
            <div class="cover-image-editor">
              <div v-if="articleCoverImage" class="cover-preview">
                <img :src="getImageUrl(articleCoverImage)" alt="封面" />
                <el-button type="danger" circle class="remove-btn" @click="removeCoverImage">×</el-button>
              </div>
              <el-button v-else type="primary" plain @click="openImagePicker">+ 选择图片</el-button>
            </div>
          </el-form-item>

          <!-- SEO设置折叠面板 -->
          <el-collapse v-model="activeCollapse" class="seo-collapse">
            <el-collapse-item name="seo">
              <template #title>
                <div class="collapse-title">
                  <span>🔍 SEO优化设置</span>
                  <el-tag v-if="hasSeoData" type="success" size="small" style="margin-left: 8px;">已设置</el-tag>
                </div>
              </template>
              <div class="seo-form">
                <el-form-item label="SEO标题">
                  <el-input 
                    v-model="form.seo_title" 
                    placeholder="建议50-60字符，不填则使用文章标题"
                    maxlength="60"
                    show-word-limit
                  />
                </el-form-item>
                <el-form-item label="SEO描述">
                  <el-input 
                    v-model="form.seo_description" 
                    type="textarea" 
                    :rows="3"
                    placeholder="建议150-200字符，描述文章核心内容"
                    maxlength="200"
                    show-word-limit
                  />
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

// 封面图片管理
const articleCoverImage = ref('')
const showImagePicker = ref(false)
const imageList = ref([])
const imageKeyword = ref('')
const selectedImageUrl = ref('')
const loadingImages = ref(false)

const isEdit = computed(() => !!route.params.id)

const form = reactive({
  title: '',
  content: '',
  category_id: null,
  excerpt: '',
  tags: '',
  cover_image: '',
  status: 'draft',
  seo_title: '',
  seo_description: '',
  seo_keywords: ''
})

// SEO相关
const activeCollapse = ref([])
const seoKeywords = ref([])
const suggestedKeywords = ['农村污水处理', '污水处理技术', '环保资讯', '水质监测', '污水处理设备', '环保政策', '农村环境治理']

const hasSeoData = computed(() => {
  return form.seo_title || form.seo_description || form.seo_keywords
})

const getImageUrl = (url) => {
  if (!url) return ''
  return url.startsWith('http') ? url : `http://localhost:3001${url}`
}

const loadImages = async () => {
  loadingImages.value = true
  try {
    const res = await api.getImages({ keyword: imageKeyword.value })
    if (res.success) {
      imageList.value = res.data.list || res.data || []
    }
  } catch (e) {
    console.error('获取图片失败:', e)
  } finally {
    loadingImages.value = false
  }
}

const searchImages = () => {
  loadImages()
}

const openImagePicker = () => {
  selectedImageUrl.value = ''
  loadImages()
  showImagePicker.value = true
}

const selectImage = (img) => {
  selectedImageUrl.value = img.url
}

const confirmImageSelection = () => {
  if (selectedImageUrl.value) {
    articleCoverImage.value = selectedImageUrl.value
    form.cover_image = selectedImageUrl.value
  }
  showImagePicker.value = false
}

const removeCoverImage = () => {
  articleCoverImage.value = ''
  form.cover_image = ''
}

const fetchCategories = async () => {
  try {
    const res = await api.getCategories('article')
    if (res.success) {
      categories.value = res.data
    }
  } catch (e) {
    console.error('获取分类失败:', e)
  }
}

const fetchArticle = async (id) => {
  try {
    const res = await api.getArticle(id)
    if (res.success) {
      Object.assign(form, res.data)
      // 解析封面图片
      if (res.data.cover_image) {
        try {
          let imgs = typeof res.data.cover_image === 'string' ? JSON.parse(res.data.cover_image) : res.data.cover_image
          if (typeof imgs === 'string') imgs = JSON.parse(imgs)
          if (Array.isArray(imgs) && imgs.length > 0) {
            articleCoverImage.value = imgs[0]
          } else if (typeof imgs === 'string') {
            articleCoverImage.value = imgs
          }
        } catch (e) {
          articleCoverImage.value = res.data.cover_image
        }
      }
      // 处理SEO关键词
      if (res.data.seo_keywords) {
        seoKeywords.value = res.data.seo_keywords.split(',').filter(k => k.trim())
      }
    }
  } catch (e) {
    ElMessage.error('获取文章详情失败')
  }
}

const handleSave = async () => {
  if (!form.title) {
    ElMessage.warning('请输入文章标题')
    return
  }

  // 处理SEO关键词
  form.seo_keywords = seoKeywords.value.join(',')

  saving.value = true
  try {
    if (isEdit.value) {
      await api.updateArticle(route.params.id, form)
    } else {
      await api.createArticle(form)
    }
    ElMessage.success('保存成功')
    router.push('/admin/articles')
  } catch (e) {
    ElMessage.error('保存失败')
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  fetchCategories()
  if (isEdit.value) {
    fetchArticle(route.params.id)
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

@media (max-width: 992px) {
  .editor-layout {
    grid-template-columns: 1fr;
  }
}

.cover-image-editor {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.cover-preview {
  position: relative;
  width: 200px;
  height: 120px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid #ddd;
}

.cover-preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.cover-preview .remove-btn {
  position: absolute;
  top: 4px;
  right: 4px;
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

.collapse-title {
  display: flex;
  align-items: center;
}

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
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  max-height: 500px;
  overflow-y: auto;
  padding: 4px;
}

.picker-item {
  position: relative;
  aspect-ratio: 1;
  border: 2px solid transparent;
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s;
}

.picker-item:hover {
  border-color: #409eff;
}

.picker-item.selected {
  border-color: #67c23a;
  box-shadow: 0 0 0 2px #67c23a;
}

.picker-image {
  width: 100%;
  height: 100%;
}

.picker-item-name {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0,0,0,0.6);
  color: #fff;
  font-size: 12px;
  padding: 4px 8px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.picker-empty {
  text-align: center;
  padding: 60px 0;
  color: #999;
}
</style>
