<template>
  <div class="page-settings">
    <div class="settings-header">
      <h2>页面图片设置</h2>
      <p class="subtitle">管理首页和各页面的图片配置</p>
    </div>

    <el-tabs v-model="activeTab" class="settings-tabs">
      <!-- 首页图片 -->
      <el-tab-pane label="首页图片" name="home">
        <div class="settings-section">
          <h3>首页 Banner 图片</h3>
          <p class="section-desc">设置首页 Hero 区域的背景图片</p>
          <div class="image-setting-item">
            <div class="image-preview-box">
              <el-image
                v-if="settings.homeBanner"
                :src="settings.homeBanner"
                fit="cover"
                class="preview-image"
              />
              <div v-else class="preview-placeholder">
                <span>未设置</span>
              </div>
            </div>
            <div class="image-setting-actions">
              <el-input
                v-model="settings.homeBanner"
                placeholder="输入图片URL或从图片库选择"
                style="margin-bottom: 12px"
              />
              <el-button type="primary" @click="openImagePicker('homeBanner')">
                从图片库选择
              </el-button>
            </div>
          </div>

          <h3>首页应用场景设置</h3>
          <p class="section-desc">设置首页应用场景卡片的图片和文字</p>
          <div class="image-grid-settings">
            <div v-for="(item, index) in settings.solutions" :key="index" class="image-setting-item" style="flex-direction: column; align-items: stretch;">
              <span class="image-label">方案 {{ index + 1 }}</span>
              <div style="display: flex; gap: 16px; margin-bottom: 12px;">
                <div class="image-preview-box small">
                  <el-image
                    v-if="item.url"
                    :src="item.url"
                    fit="cover"
                    class="preview-image"
                  />
                  <div v-else class="preview-placeholder small">
                    <span>未设置</span>
                  </div>
                </div>
                <div class="image-setting-actions" style="flex: 1;">
                  <el-input
                    v-model="item.url"
                    placeholder="图片URL"
                    size="small"
                    style="margin-bottom: 8px;"
                  />
                  <el-button size="small" @click="openImagePickerForSolution(index)">
                    选择图片
                  </el-button>
                </div>
              </div>
              <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 8px;">
                <el-input v-model="item.title" placeholder="标题" size="small" />
                <el-input v-model="item.desc" placeholder="描述" size="small" />
                <el-input v-model="item.tag" placeholder="标签" size="small" />
              </div>
            </div>
          </div>
        </div>
      </el-tab-pane>

      <!-- 产品图片 -->
      <el-tab-pane label="产品图片" name="products">
        <div class="settings-section">
          <h3>产品默认图片</h3>
          <p class="section-desc">设置产品列表中使用的默认占位图</p>
          <div class="image-setting-item">
            <div class="image-preview-box">
              <el-image
                v-if="settings.productDefault"
                :src="settings.productDefault"
                fit="cover"
                class="preview-image"
              />
              <div v-else class="preview-placeholder">
                <span>未设置</span>
              </div>
            </div>
            <div class="image-setting-actions">
              <el-input
                v-model="settings.productDefault"
                placeholder="输入图片URL或从图片库选择"
                style="margin-bottom: 12px"
              />
              <el-button type="primary" @click="openImagePicker('productDefault')">
                从图片库选择
              </el-button>
            </div>
          </div>
        </div>
      </el-tab-pane>

      <!-- 其他设置 -->
      <el-tab-pane label="其他设置" name="other">
        <div class="settings-section">
          <h3>案例默认图片</h3>
          <div class="image-setting-item">
            <div class="image-preview-box">
              <el-image
                v-if="settings.caseDefault"
                :src="settings.caseDefault"
                fit="cover"
                class="preview-image"
              />
              <div v-else class="preview-placeholder">
                <span>未设置</span>
              </div>
            </div>
            <div class="image-setting-actions">
              <el-input
                v-model="settings.caseDefault"
                placeholder="输入图片URL或从图片库选择"
                style="margin-bottom: 12px"
              />
              <el-button type="primary" @click="openImagePicker('caseDefault')">
                从图片库选择
              </el-button>
            </div>
          </div>

          <h3 style="margin-top: 32px">公司Logo</h3>
          <div class="image-setting-item">
            <div class="image-preview-box small">
              <el-image
                v-if="settings.companyLogo"
                :src="settings.companyLogo"
                fit="contain"
                class="preview-image"
              />
              <div v-else class="preview-placeholder small">
                <span>未设置</span>
              </div>
            </div>
            <div class="image-setting-actions">
              <el-input
                v-model="settings.companyLogo"
                placeholder="输入Logo URL"
                style="margin-bottom: 12px"
              />
              <el-button type="primary" @click="openImagePicker('companyLogo')">
                从图片库选择
              </el-button>
            </div>
          </div>

          <h3 style="margin-top: 32px">页脚Logo</h3>
          <div class="image-setting-item">
            <div class="image-preview-box small">
              <el-image
                v-if="settings.footerLogo"
                :src="settings.footerLogo"
                fit="contain"
                class="preview-image"
              />
              <div v-else class="preview-placeholder small">
                <span>未设置</span>
              </div>
            </div>
            <div class="image-setting-actions">
              <el-input
                v-model="settings.footerLogo"
                placeholder="输入页脚Logo URL"
                style="margin-bottom: 12px"
              />
              <el-button type="primary" @click="openImagePicker('footerLogo')">
                从图片库选择
              </el-button>
            </div>
          </div>
        </div>
      </el-tab-pane>

    </el-tabs>

    <!-- 保存按钮 -->
    <div class="settings-footer">
      <el-button @click="loadSettings">重置</el-button>
      <el-button type="primary" :loading="saving" @click="saveSettings">
        保存设置
      </el-button>
    </div>

    <!-- 图片选择对话框 -->
    <el-dialog v-model="showImagePicker" title="选择图片" width="900px">
      <div class="image-picker">
        <div class="picker-header">
          <el-input
            v-model="imageKeyword"
            placeholder="搜索图片"
            style="width: 200px"
            clearable
            @change="searchImages"
          />
          <el-button @click="searchImages">搜索</el-button>
        </div>
        <div v-loading="loadingImages" class="picker-grid">
          <div
            v-for="img in imageList"
            :key="img.id"
            class="picker-item"
            :class="{ selected: selectedImageUrl === img.url }"
            @click="selectImage(img)"
          >
            <el-image :src="img.url" fit="cover" class="picker-image" />
            <div class="picker-item-name">{{ img.originalname }}</div>
          </div>
        </div>
        <div v-if="imageList.length === 0 && !loadingImages" class="picker-empty">
          <span>暂无图片，请先上传</span>
        </div>
      </div>
      <template #footer>
        <el-button @click="showImagePicker = false">取消</el-button>
        <el-button type="primary" :disabled="!selectedImageUrl" @click="confirmImageSelection">
          确认选择
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import api from '@/api'

const activeTab = ref('home')
const saving = ref(false)
const loadingImages = ref(false)
const showImagePicker = ref(false)
const imageList = ref([])
const imageKeyword = ref('')
const selectedImageUrl = ref('')
const currentSettingKey = ref('')
const currentSolutionIndex = ref(-1)

const settings = reactive({
  homeBanner: '',
  productDefault: '',
  caseDefault: '',
  companyLogo: '',
  footerLogo: '',
  solutions: [
    { url: '', title: '', desc: '', tag: '' },
    { url: '', title: '', desc: '', tag: '' },
    { url: '', title: '', desc: '', tag: '' },
    { url: '', title: '', desc: '', tag: '' }
  ]
})

const loadSettings = async () => {
  try {
    const res = await api.getConfig()
    if (res.success && res.data) {
      // 解析并应用设置
      const data = res.data
      if (data.homeBanner) settings.homeBanner = data.homeBanner
      if (data.productDefault) settings.productDefault = data.productDefault
      if (data.caseDefault) settings.caseDefault = data.caseDefault
      if (data.companyLogo) settings.companyLogo = data.companyLogo
      if (data.footerLogo) settings.footerLogo = data.footerLogo
      if (data.solutions) {
        // solutions 可能是数组或字符串
        const parsed = typeof data.solutions === 'string' ? JSON.parse(data.solutions) : data.solutions
        if (Array.isArray(parsed)) {
          settings.solutions = parsed
        }
      }
    }
  } catch (e) {
    console.error('加载设置失败', e)
  }
}

const saveSettings = async () => {
  saving.value = true
  try {
    const configs = {
      homeBanner: settings.homeBanner,
      productDefault: settings.productDefault,
      caseDefault: settings.caseDefault,
      companyLogo: settings.companyLogo,
      footerLogo: settings.footerLogo,
      solutions: JSON.stringify(settings.solutions)
    }
    await api.setConfigs(configs)
    ElMessage.success('设置保存成功')
  } catch (e) {
    ElMessage.error('保存失败')
  } finally {
    saving.value = false
  }
}

const openImagePicker = (key) => {
  currentSettingKey.value = key
  currentSolutionIndex.value = -1
  selectedImageUrl.value = ''
  loadImages()
  showImagePicker.value = true
}

const openImagePickerForSolution = (index) => {
  currentSettingKey.value = ''
  currentSolutionIndex.value = index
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
  if (!imageKeyword.value.trim()) {
    loadImages()
    return
  }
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
  if (currentSolutionIndex.value >= 0) {
    settings.solutions[currentSolutionIndex.value].url = selectedImageUrl.value
  } else if (currentSettingKey.value) {
    settings[currentSettingKey.value] = selectedImageUrl.value
  }
  showImagePicker.value = false
  ElMessage.success('图片已选择')
}

onMounted(() => {
  loadSettings()
})
</script>

<style scoped>
.page-settings {
  padding: 24px;
  max-width: 900px;
}

.settings-header {
  margin-bottom: 24px;
}

.settings-header h2 {
  font-size: 18px;
  margin: 0 0 8px 0;
}

.subtitle {
  color: #666;
  font-size: 14px;
  margin: 0;
}

.settings-tabs {
  background: #fff;
  padding: 24px;
  border-radius: 8px;
}

.settings-section h3 {
  font-size: 16px;
  margin: 24px 0 8px 0;
  color: #333;
}

.section-desc {
  color: #999;
  font-size: 13px;
  margin: 0 0 16px 0;
}

.settings-section h3:first-child {
  margin-top: 0;
}

.image-setting-item {
  display: flex;
  gap: 24px;
  align-items: flex-start;
  padding: 16px;
  background: #f9f9f9;
  border-radius: 8px;
  margin-bottom: 16px;
}

.image-preview-box {
  width: 200px;
  height: 120px;
  border-radius: 8px;
  overflow: hidden;
  flex-shrink: 0;
  background: #e8e8e8;
}

.image-preview-box.small {
  width: 120px;
  height: 80px;
}

.preview-image {
  width: 100%;
  height: 100%;
}

.preview-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
  font-size: 13px;
}

.preview-placeholder.small {
  font-size: 12px;
}

.image-setting-actions {
  flex: 1;
}

.image-grid-settings {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.image-label {
  display: block;
  font-weight: 500;
  margin-bottom: 8px;
}

.settings-footer {
  margin-top: 24px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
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
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  background: #f9f9f9;
}

.picker-empty {
  text-align: center;
  padding: 60px;
  color: #999;
}

@media (max-width: 768px) {
  .image-setting-item {
    flex-direction: column;
  }

  .image-preview-box {
    width: 100%;
    height: 160px;
  }

  .image-grid-settings {
    grid-template-columns: 1fr;
  }

  .picker-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}


</style>
