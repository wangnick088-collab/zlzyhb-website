<template>
  <div class="image-library">
    <div class="library-header">
      <h2>图片库管理</h2>
      <div class="header-actions">
        <el-button @click="showCategoryDialog = true">
          <span>+</span> 新建分类
        </el-button>
        <el-button type="primary" @click="showUploadDialog = true">
          <span>+</span> 上传图片
        </el-button>
      </div>
    </div>

    <!-- 搜索和筛选 -->
    <div class="filter-bar">
      <el-input
        v-model="keyword"
        placeholder="搜索图片名称"
        style="width: 200px"
        clearable
        @clear="fetchImages"
        @keyup.enter="fetchImages"
      >
        <template #prefix>
          <el-icon><Search /></el-icon>
        </template>
      </el-input>
      <el-select v-model="category" placeholder="图片分类" clearable style="width: 150px" @change="fetchImages">
        <el-option label="全部" value="" />
        <el-option v-for="cat in categories" :key="cat.category" :label="cat.category" :value="cat.category">
          {{ cat.category }} ({{ cat.count }})
        </el-option>
      </el-select>
      <el-button @click="fetchImages">刷新</el-button>
    </div>

    <!-- 图片列表 -->
    <div v-loading="loading" class="image-grid">
      <div v-if="images.length === 0 && !loading" class="empty-state">
        <el-empty description="暂无图片，请上传" />
      </div>
      <div v-for="img in images" :key="img.id" class="image-card" :class="{ selected: selectedIds.includes(img.id) }">
        <div class="image-checkbox">
          <el-checkbox v-model="selectedIds" :label="img.id" />
        </div>
        <el-image
          :src="img.url"
          :preview-src-list="[img.url]"
          fit="cover"
          class="image-preview"
          loading="lazy"
        />
        <div class="image-info">
          <div class="image-name" :title="img.originalname">{{ img.originalname }}</div>
          <div class="image-meta">
            <span>{{ formatSize(img.size) }}</span>
            <span class="image-category">{{ img.category }}</span>
          </div>
        </div>
        <div class="image-actions">
          <el-button size="small" text type="primary" @click="copyUrl(img.url)">复制链接</el-button>
          <el-button size="small" text @click="openCategoryDialog(img)">修改分类</el-button>
          <el-button size="small" text @click="openRenameDialog(img)">重命名</el-button>
          <el-button size="small" text type="danger" @click="handleDelete(img.id)">删除</el-button>
        </div>
      </div>
    </div>

    <!-- 分页 -->
    <div v-if="total > 0" class="pagination-bar">
      <div class="selection-info">
        <span>已选择 {{ selectedIds.length }} 项</span>
        <el-button v-if="selectedIds.length > 0" type="danger" size="small" @click="handleBatchDelete">
          批量删除
        </el-button>
      </div>
      <el-pagination
        :current-page="page"
        :page-size="pageSize"
        :total="total"
        layout="prev, pager, next"
        @current-change="handlePageChange"
      />
    </div>

    <!-- 上传对话框 -->
    <el-dialog v-model="showUploadDialog" title="上传图片" width="500px">
      <el-upload
        ref="uploadRef"
        v-model:file-list="fileList"
        :auto-upload="false"
        multiple
        :limit="20"
        accept="image/*"
        drag
      >
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <div class="el-upload__text">将图片拖到此处，或 <em>点击上传</em></div>
        <template #tip>
          <div class="el-upload__tip">支持 jpg、png、gif、webp 格式，单个文件不超过 10MB，最多 20 张</div>
        </template>
      </el-upload>
      <!-- 上传进度条 -->
      <div v-if="uploading" class="upload-progress">
        <el-progress :percentage="uploadProgress" :status="uploadProgress === 100 ? 'success' : ''" />
        <div class="progress-text">正在上传... {{ uploadProgress }}%</div>
      </div>
      <template #footer>
        <el-button @click="showUploadDialog = false" :disabled="uploading">取消</el-button>
        <el-button type="primary" :loading="uploading" @click="submitUpload">开始上传</el-button>
      </template>
    </el-dialog>

    <!-- 重命名对话框 -->
    <el-dialog v-model="showRenameDialog" title="重命名图片" width="400px">
      <el-form @submit.prevent="submitRename">
        <el-form-item label="文件名">
          <el-input v-model="renameName" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showRenameDialog = false">取消</el-button>
        <el-button type="primary" @click="submitRename">确定</el-button>
      </template>
    </el-dialog>

    <!-- 新建分类对话框 -->
    <el-dialog v-model="showCategoryDialog" title="新建分类" width="400px">
      <el-form @submit.prevent="submitCreateCategory">
        <el-form-item label="分类名称" required>
          <el-input v-model="newCategoryName" placeholder="请输入分类名称" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showCategoryDialog = false">取消</el-button>
        <el-button type="primary" :loading="creatingCategory" @click="submitCreateCategory">确定</el-button>
      </template>
    </el-dialog>

    <!-- 修改图片分类对话框 -->
    <el-dialog v-model="showChangeCategoryDialog" title="修改分类" width="400px">
      <el-form>
        <el-form-item label="选择分类">
          <el-select v-model="newCategoryForImage" placeholder="请选择分类" style="width: 100%">
            <el-option v-for="cat in categories" :key="cat.category" :label="cat.category" :value="cat.category" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showChangeCategoryDialog = false">取消</el-button>
        <el-button type="primary" :loading="changingCategory" @click="submitChangeCategory">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, UploadFilled } from '@element-plus/icons-vue'
import api from '@/api'

const loading = ref(false)
const uploading = ref(false)
const uploadProgress = ref(0)
const images = ref([])
const categories = ref([])
const selectedIds = ref([])
const page = ref(1)
const pageSize = ref(20)
const total = ref(0)
const keyword = ref('')
const category = ref('')
const showUploadDialog = ref(false)
const showRenameDialog = ref(false)
const showCategoryDialog = ref(false)
const showChangeCategoryDialog = ref(false)
const renameName = ref('')
const renameImageId = ref(null)
const uploadRef = ref(null)
const newCategoryName = ref('')
const creatingCategory = ref(false)
const newCategoryForImage = ref('')
const changingCategory = ref(false)
const currentImageId = ref(null)
const fileList = ref([])

const fetchImages = async () => {
  loading.value = true
  try {
    const params = {
      page: page.value,
      pageSize: pageSize.value,
      keyword: keyword.value || undefined,
      category: category.value || undefined
    }
    const res = await api.getImages(params)
    if (res.success) {
      images.value = res.data.list
      total.value = res.data.pagination.total
    }
  } catch (e) {
    ElMessage.error('获取图片列表失败')
  } finally {
    loading.value = false
  }
}

const fetchCategories = async () => {
  try {
    const res = await api.getImageCategories()
    if (res.success) {
      categories.value = res.data
    }
  } catch (e) {
    console.error('获取分类失败', e)
  }
}

const submitUpload = async () => {
  console.log('submitUpload called')
  console.log('fileList:', fileList.value)
  
  const files = fileList.value
  if (!files || files.length === 0) {
    ElMessage.warning('请选择图片')
    return
  }

  uploading.value = true
  uploadProgress.value = 0
  
  // 显示上传中提示
  const loadingMsg = ElMessage({
    message: `正在上传 ${files.length} 张图片...`,
    duration: 0,
    type: 'info'
  })
  
  try {
    const formData = new FormData()
    files.forEach(file => {
      console.log('Adding file:', file.name || file.raw?.name)
      formData.append('files', file.raw || file)
    })
    formData.append('category', category.value || 'general')

    console.log('Starting upload...')
    const res = await api.uploadImages(formData, (percent) => {
      console.log('Progress:', percent)
      uploadProgress.value = percent
    })
    console.log('Upload response:', res)
    
    if (res.success) {
      loadingMsg.close()
      ElMessage.success(`上传成功！${res.message || `已上传 ${files.length} 张图片`}`)
      showUploadDialog.value = false
      fileList.value = []
      uploadProgress.value = 0
      fetchImages()
      fetchCategories()
    } else {
      loadingMsg.close()
      ElMessage.error(res.message || '上传失败')
    }
  } catch (e) {
    loadingMsg.close()
    console.error('Upload error:', e)
    // 解析错误信息
    let errorMsg = '上传失败，请重试'
    if (e?.response?.data?.message) {
      errorMsg = e.response.data.message
    } else if (e?.message) {
      errorMsg = e.message
    } else if (typeof e === 'string') {
      errorMsg = e
    }
    ElMessage.error(errorMsg)
  } finally {
    uploading.value = false
  }
}

const handleUpload = () => {
  // 由 submitUpload 处理
}

const copyUrl = (url) => {
  const fullUrl = window.location.origin + url
  navigator.clipboard.writeText(fullUrl).then(() => {
    ElMessage.success('链接已复制')
  }).catch(() => {
    ElMessage.warning('复制失败，请手动复制')
  })
}

const openRenameDialog = (img) => {
  renameImageId.value = img.id
  renameName.value = img.originalname
  showRenameDialog.value = true
}

const submitRename = async () => {
  if (!renameName.value.trim()) {
    ElMessage.warning('文件名不能为空')
    return
  }
  try {
    await api.renameImage(renameImageId.value, renameName.value)
    ElMessage.success('重命名成功')
    showRenameDialog.value = false
    fetchImages()
  } catch (e) {
    ElMessage.error('重命名失败')
  }
}

const submitCreateCategory = async () => {
  if (!newCategoryName.value.trim()) {
    ElMessage.warning('分类名称不能为空')
    return
  }
  creatingCategory.value = true
  try {
    await api.createCategory({ name: newCategoryName.value.trim(), type: 'image' })
    ElMessage.success('分类创建成功')
    showCategoryDialog.value = false
    newCategoryName.value = ''
    fetchCategories()
  } catch (e) {
    ElMessage.error('创建分类失败')
  } finally {
    creatingCategory.value = false
  }
}

const openCategoryDialog = (img) => {
  currentImageId.value = img.id
  newCategoryForImage.value = img.category || ''
  showChangeCategoryDialog.value = true
}

const submitChangeCategory = async () => {
  if (!currentImageId.value) return
  changingCategory.value = true
  try {
    await api.updateImage(currentImageId.value, { category: newCategoryForImage.value })
    ElMessage.success('分类修改成功')
    showChangeCategoryDialog.value = false
    fetchImages()
    fetchCategories()
  } catch (e) {
    ElMessage.error('修改分类失败')
  } finally {
    changingCategory.value = false
  }
}

const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这张图片吗？', '提示', { type: 'warning' })
    await api.deleteImage(id)
    ElMessage.success('删除成功')
    fetchImages()
    fetchCategories()
  } catch (e) {
    if (e !== 'cancel') ElMessage.error('删除失败')
  }
}

const handleBatchDelete = async () => {
  try {
    await ElMessageBox.confirm(`确定要删除选中的 ${selectedIds.value.length} 张图片吗？`, '提示', { type: 'warning' })
    await api.deleteImages(selectedIds.value)
    ElMessage.success('批量删除成功')
    selectedIds.value = []
    fetchImages()
    fetchCategories()
  } catch (e) {
    if (e !== 'cancel') ElMessage.error('批量删除失败')
  }
}

const toggleSelect = (id) => {
  const index = selectedIds.value.indexOf(id)
  if (index > -1) {
    selectedIds.value.splice(index, 1)
  } else {
    selectedIds.value.push(id)
  }
}

const handlePageChange = (p) => {
  page.value = p
  fetchImages()
}

const formatSize = (bytes) => {
  if (!bytes) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i]
}

onMounted(() => {
  fetchImages()
  fetchCategories()
})
</script>

<style scoped>
.image-library {
  padding: 24px;
}

.library-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.library-header h2 {
  font-size: 18px;
  margin: 0;
}

.filter-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  align-items: center;
}

.image-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.image-card {
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s;
  position: relative;
}

.image-card:hover {
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
}

.image-card.selected {
  border-color: var(--el-color-primary);
}

.image-checkbox {
  position: absolute;
  top: 8px;
  left: 8px;
  z-index: 10;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 4px;
  padding: 2px;
}

.image-preview {
  width: 100%;
  height: 160px;
  display: block;
}

.image-info {
  padding: 12px;
  border-top: 1px solid #f0f0f0;
}

.image-name {
  font-size: 13px;
  color: #333;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 4px;
}

.image-meta {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #999;
}

.image-category {
  background: #f0f0f0;
  padding: 2px 6px;
  border-radius: 2px;
}

.image-actions {
  display: flex;
  justify-content: center;
  gap: 4px;
  padding: 8px 12px;
  border-top: 1px solid #f0f0f0;
}

.pagination-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 24px;
}

.selection-info {
  display: flex;
  align-items: center;
  gap: 16px;
  color: #666;
  font-size: 14px;
}

.empty-state {
  grid-column: 1 / -1;
  padding: 60px 0;
}

.upload-progress {
  margin-top: 20px;
  padding: 16px;
  background: #f5f7fa;
  border-radius: 4px;
}

.progress-text {
  text-align: center;
  margin-top: 8px;
  font-size: 13px;
  color: #666;
}
</style>
