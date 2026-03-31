<template>
  <div class="product-list">
    <div class="list-header">
      <h2>产品管理</h2>
      <div class="header-actions">
        <el-button @click="showCategoryDialog = true">分类管理</el-button>
        <router-link to="/admin/products/create" class="btn btn-primary">
          <span>+</span> 添加产品
        </router-link>
      </div>
    </div>

    <!-- 筛选栏 -->
    <div class="filter-bar">
      <el-select v-model="filterCategory" placeholder="产品分类" clearable style="width: 160px" @change="fetchProducts">
        <el-option v-for="cat in categories" :key="cat.id" :label="cat.name" :value="cat.id" />
      </el-select>
      <el-input
        v-model="keyword"
        placeholder="搜索产品名称"
        style="width: 200px"
        clearable
        @clear="fetchProducts"
        @keyup.enter="fetchProducts"
      />
      <el-button @click="fetchProducts">搜索</el-button>
    </div>

    <el-table :data="products" v-loading="loading" stripe>
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="name" label="产品名称" min-width="200" />
      <el-table-column prop="model" label="型号" width="120" />
      <el-table-column prop="category_name" label="分类" width="120">
        <template #default="{ row }">
          <span v-if="row.category_name">{{ row.category_name }}</span>
          <span v-else class="text-muted">未分类</span>
        </template>
      </el-table-column>
      <el-table-column prop="price" label="价格" width="120">
        <template #default="{ row }">
          <span v-if="row.price">¥{{ row.price.toLocaleString() }}</span>
          <span v-else class="text-muted">-</span>
        </template>
      </el-table-column>
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 'active' ? 'success' : 'info'" size="small">
            {{ row.status === 'active' ? '上架' : '下架' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="220" fixed="right">
        <template #default="{ row }">
          <el-button size="small" @click="toggleStatus(row)">
            {{ row.status === 'active' ? '下架' : '上架' }}
          </el-button>
          <el-button size="small" @click="$router.push(`/admin/products/${row.id}/edit`)">编辑</el-button>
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

    <!-- 分类管理对话框 -->
    <el-dialog v-model="showCategoryDialog" title="产品分类管理" width="600px">
      <div class="category-manager">
        <div class="category-form">
          <el-input v-model="newCategoryName" placeholder="新分类名称" style="width: 200px" />
          <el-button type="primary" @click="createCategory" :loading="categoryLoading">添加</el-button>
        </div>
        <el-table :data="categories" size="small" class="category-table">
          <el-table-column prop="name" label="分类名称" />
          <el-table-column prop="slug" label="标识" width="120" />
          <el-table-column label="操作" width="120">
            <template #default="{ row }">
              <el-button size="small" text type="danger" @click="deleteCategory(row.id)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import api from '@/api'

const loading = ref(false)
const products = ref([])
const categories = ref([])
const selectedIds = ref([])
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)
const keyword = ref('')
const filterCategory = ref('')
const showCategoryDialog = ref(false)
const newCategoryName = ref('')
const categoryLoading = ref(false)

const fetchProducts = async () => {
  loading.value = true
  try {
    const res = await api.getProducts({
      page: page.value,
      pageSize: pageSize.value,
      keyword: keyword.value || undefined,
      category_id: filterCategory.value || undefined
    })
    if (res.success) {
      products.value = res.data.list
      total.value = res.data.pagination.total
    }
  } catch (e) {
    ElMessage.error('获取产品列表失败')
  } finally {
    loading.value = false
  }
}

const fetchCategories = async () => {
  try {
    const res = await api.getCategories({ type: 'product' })
    if (res.success) {
      categories.value = res.data
    }
  } catch (e) {
    console.error('获取分类失败', e)
  }
}

const toggleStatus = async (product) => {
  const newStatus = product.status === 'active' ? 'inactive' : 'active'
  try {
    await api.updateProduct(product.id, { status: newStatus })
    ElMessage.success(newStatus === 'active' ? '已上架' : '已下架')
    fetchProducts()
  } catch (e) {
    ElMessage.error('状态更新失败')
  }
}

const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这个产品吗？', '提示', { type: 'warning' })
    await api.deleteProduct(id)
    ElMessage.success('删除成功')
    fetchProducts()
  } catch (e) {
    if (e !== 'cancel') ElMessage.error('删除失败')
  }
}

const createCategory = async () => {
  if (!newCategoryName.value.trim()) {
    ElMessage.warning('请输入分类名称')
    return
  }
  categoryLoading.value = true
  try {
    await api.createCategory({ name: newCategoryName.value, type: 'product' })
    ElMessage.success('分类创建成功')
    newCategoryName.value = ''
    fetchCategories()
  } catch (e) {
    ElMessage.error('创建分类失败')
  } finally {
    categoryLoading.value = false
  }
}

const deleteCategory = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这个分类吗？', '提示', { type: 'warning' })
    await api.deleteCategory(id)
    ElMessage.success('分类已删除')
    fetchCategories()
  } catch (e) {
    if (e !== 'cancel') ElMessage.error('删除分类失败')
  }
}

const handlePageChange = (p) => {
  page.value = p
  fetchProducts()
}

onMounted(() => {
  fetchProducts()
  fetchCategories()
})
</script>

<style scoped>
.product-list {
  padding: 24px;
}

.list-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.list-header h2 {
  font-size: 18px;
  margin: 0;
}

.header-actions {
  display: flex;
  gap: 12px;
}

.filter-bar {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  align-items: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  padding: 8px 16px;
  border-radius: 4px;
  font-size: 14px;
  text-decoration: none;
  cursor: pointer;
}

.btn-primary {
  background: #409eff;
  color: #fff;
  border: none;
}

.btn-primary:hover {
  background: #66b1ff;
}

.pagination {
  margin-top: 24px;
  justify-content: center;
}

.text-muted {
  color: #999;
}

.category-manager {
  padding: 16px 0;
}

.category-form {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.category-table {
  margin-top: 12px;
}
</style>
