<template>
  <div class="article-list">
    <div class="list-header">
      <h2>文章管理</h2>
      <router-link to="/admin/articles/create" class="btn btn-primary">
        <span>+</span> 创建文章
      </router-link>
    </div>

    <div class="filter-bar">
      <el-select v-model="filterStatus" placeholder="状态" clearable @change="fetchArticles">
        <el-option label="全部" value="" />
        <el-option label="已发布" value="published" />
        <el-option label="草稿" value="draft" />
      </el-select>
      <el-input 
        v-model="keyword" 
        placeholder="搜索文章标题" 
        clearable 
        @clear="fetchArticles"
        style="width: 200px"
      >
        <template #append>
          <el-button @click="fetchArticles">搜索</el-button>
        </template>
      </el-input>
    </div>

    <el-table :data="articles" v-loading="loading" stripe>
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="title" label="标题" min-width="200" />
      <el-table-column prop="category_name" label="分类" width="120" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 'published' ? 'success' : 'info'" size="small">
            {{ row.status === 'published' ? '已发布' : '草稿' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="published_at" label="发布时间" width="120">
        <template #default="{ row }">
          {{ row.published_at ? formatDate(row.published_at) : '-' }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="200" fixed="right">
        <template #default="{ row }">
          <el-button size="small" @click="$router.push(`/admin/articles/${row.id}/edit`)">编辑</el-button>
          <el-button 
            v-if="row.status !== 'published'" 
            size="small" 
            type="success"
            @click="handlePublish(row.id)"
          >发布</el-button>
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
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import api from '@/api'

const loading = ref(false)
const articles = ref([])
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)
const filterStatus = ref('')
const keyword = ref('')

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('zh-CN')
}

const fetchArticles = async () => {
  loading.value = true
  try {
    const params = { page: page.value, pageSize: pageSize.value }
    if (filterStatus.value) params.status = filterStatus.value
    if (keyword.value) params.keyword = keyword.value
    
    const res = await api.getArticles(params)
    if (res.success) {
      articles.value = res.data.list
      total.value = res.data.pagination.total
    }
  } catch (e) {
    ElMessage.error('获取文章列表失败')
  } finally {
    loading.value = false
  }
}

const handlePublish = async (id) => {
  try {
    await api.publishArticle(id)
    ElMessage.success('发布成功')
    fetchArticles()
  } catch (e) {
    ElMessage.error('发布失败')
  }
}

const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这篇文章吗？', '提示', { type: 'warning' })
    await api.deleteArticle(id)
    ElMessage.success('删除成功')
    fetchArticles()
  } catch (e) {
    if (e !== 'cancel') ElMessage.error('删除失败')
  }
}

const handlePageChange = (p) => {
  page.value = p
  fetchArticles()
}

onMounted(fetchArticles)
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

.filter-bar {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.pagination {
  margin-top: 24px;
  justify-content: center;
}
</style>
