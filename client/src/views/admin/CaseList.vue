<template>
  <div class="case-list">
    <div class="list-header">
      <h2>案例管理</h2>
      <el-button type="primary" @click="showDialog = true">添加案例</el-button>
    </div>

    <el-table :data="cases" v-loading="loading" stripe>
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="title" label="案例标题" min-width="200" />
      <el-table-column prop="location" label="地点" width="150" />
      <el-table-column prop="created_at" label="创建时间" width="120">
        <template #default="{ row }">
          {{ formatDate(row.created_at) }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button size="small" @click="handleEdit(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="handleDelete(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>

    <el-pagination
      v-if="total > 0"
      class="pagination"
      :current-page="page"
      :page-size="pageSize"
      :total="total"
      layout="prev, pager, next"
      @current-change="handlePageChange"
    />

    <el-dialog v-model="showDialog" :title="editingCase ? '编辑案例' : '添加案例'" width="600px">
      <el-form label-position="top">
        <el-form-item label="案例标题">
          <el-input v-model="form.title" />
        </el-form-item>
        <el-form-item label="项目地点">
          <el-input v-model="form.location" />
        </el-form-item>
        <el-form-item label="案例内容">
          <el-input v-model="form.content" type="textarea" :rows="6" />
        </el-form-item>
        <el-form-item label="项目数据">
          <el-input v-model="form.data" placeholder='如: {"scale": "200个村", "equipment": "微型监测站"}' />
        </el-form-item>
        <el-form-item label="案例图片">
          <div class="case-images-editor">
            <div class="images-list">
              <div v-for="(img, index) in caseImages" :key="index" class="image-item">
                <img :src="getImageUrl(img)" alt="" />
                <el-button type="danger" circle @click="removeImage(index)">×</el-button>
              </div>
            </div>
            <el-button type="primary" plain @click="openImagePicker">+ 选择图片</el-button>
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
                  placeholder="建议50-60字符，不填则使用案例标题"
                  maxlength="60"
                  show-word-limit
                />
              </el-form-item>
              <el-form-item label="SEO描述">
                <el-input 
                  v-model="form.seo_description" 
                  type="textarea" 
                  :rows="3"
                  placeholder="建议150-200字符，描述案例核心内容"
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
      <template #footer>
        <el-button @click="showDialog = false">取消</el-button>
        <el-button type="primary" @click="handleSave">保存</el-button>
      </template>
    </el-dialog>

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
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import api from '@/api'

const loading = ref(false)
const cases = ref([])
const showDialog = ref(false)
const editingCase = ref(null)
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)

// 案例图片管理
const caseImages = ref([])
const showImagePicker = ref(false)
const imageList = ref([])
const imageKeyword = ref('')
const selectedImageUrl = ref('')
const loadingImages = ref(false)

const form = reactive({
  title: '',
  location: '',
  content: '',
  data: '',
  cover_image: '',
  seo_title: '',
  seo_description: '',
  seo_keywords: ''
})

// SEO相关
const activeCollapse = ref([])
const seoKeywords = ref([])
const suggestedKeywords = ['农村污水处理', '污水处理案例', '环保工程', '水质监测', '污水处理项目', '农村环境治理']

const hasSeoData = computed(() => {
  return form.seo_title || form.seo_description || form.seo_keywords
})

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('zh-CN')
}

const getImageUrl = (url) => {
  if (!url) return ''
  return url.startsWith('http') ? url : `http://localhost:3001${url}`
}

const fetchCases = async () => {
  loading.value = true
  try {
    const res = await api.getCases({ page: page.value, pageSize: pageSize.value })
    if (res.success) {
      cases.value = res.data.list
      total.value = res.data.pagination.total
    }
  } catch (e) {
    ElMessage.error('获取案例列表失败')
  } finally {
    loading.value = false
  }
}

const handleEdit = (item) => {
  editingCase.value = item
  Object.assign(form, item)
  // 解析案例图片
  if (item.cover_image) {
    const parsed = typeof item.cover_image === 'string' ? JSON.parse(item.cover_image) : item.cover_image
    caseImages.value = Array.isArray(parsed) ? parsed : []
  } else {
    caseImages.value = []
  }
  // 处理SEO关键词
  if (item.seo_keywords) {
    seoKeywords.value = item.seo_keywords.split(',').filter(k => k.trim())
  } else {
    seoKeywords.value = []
  }
  showDialog.value = true
}

const removeImage = (index) => {
  caseImages.value.splice(index, 1)
  updateFormCoverImage()
}

const openImagePicker = () => {
  selectedImageUrl.value = ''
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
    caseImages.value.push(selectedImageUrl.value)
    updateFormCoverImage()
    showImagePicker.value = false
  }
}

const updateFormCoverImage = () => {
  form.cover_image = JSON.stringify(caseImages.value)
}

const handleSave = async () => {
  if (!form.title) {
    ElMessage.warning('请输入案例标题')
    return
  }

  // 处理SEO关键词
  form.seo_keywords = seoKeywords.value.join(',')

  try {
    if (editingCase.value) {
      await api.updateCase(editingCase.value.id, form)
    } else {
      await api.createCase(form)
    }
    ElMessage.success('保存成功')
    showDialog.value = false
    editingCase.value = null
    Object.keys(form).forEach(k => form[k] = '')
    caseImages.value = []
    seoKeywords.value = []
    fetchCases()
  } catch (e) {
    ElMessage.error('保存失败')
  }
}

const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这个案例吗？', '提示', { type: 'warning' })
    await api.deleteCase(id)
    ElMessage.success('删除成功')
    fetchCases()
  } catch (e) {
    if (e !== 'cancel') ElMessage.error('删除失败')
  }
}

const handlePageChange = (p) => {
  page.value = p
  fetchCases()
}

onMounted(fetchCases)
</script>

<style scoped>
.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.list-header h2 {
  font-size: 18px;
}

.pagination {
  margin-top: 24px;
  justify-content: center;
}

.case-images-editor {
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

.image-item img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.image-item .el-button {
  position: absolute;
  top: 4px;
  right: 4px;
  width: 24px;
  height: 24px;
  min-width: 24px;
  padding: 0;
  font-size: 16px;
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
</style>
