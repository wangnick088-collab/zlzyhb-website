<template>
  <div class="inquiry-list">
    <div class="list-header">
      <h2>询价管理</h2>
      <el-select v-model="filterStatus" placeholder="状态筛选" clearable @change="fetchInquiries">
        <el-option label="全部" value="" />
        <el-option label="待处理" value="pending" />
        <el-option label="已处理" value="processed" />
      </el-select>
    </div>

    <el-table :data="inquiries" v-loading="loading" stripe>
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="name" label="姓名" width="100" />
      <el-table-column prop="company" label="公司" width="150" />
      <el-table-column prop="phone" label="电话" width="130" />
      <el-table-column prop="scale" label="处理规模" width="120" />
      <el-table-column prop="message" label="需求" min-width="200" show-overflow-tooltip />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="{ row }">
          <el-tag :type="row.status === 'pending' ? 'warning' : 'success'" size="small">
            {{ row.status === 'pending' ? '待处理' : '已处理' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="created_at" label="时间" width="120">
        <template #default="{ row }">
          {{ formatDate(row.created_at) }}
        </template>
      </el-table-column>
      <el-table-column label="操作" width="140" fixed="right">
        <template #default="{ row }">
          <el-button 
            v-if="row.status === 'pending'" 
            size="small" 
            type="success"
            @click="handleProcess(row.id)"
          >标记已处理</el-button>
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
const inquiries = ref([])
const filterStatus = ref('')
const page = ref(1)
const pageSize = ref(10)
const total = ref(0)

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('zh-CN')
}

const fetchInquiries = async () => {
  loading.value = true
  try {
    const params = { page: page.value, pageSize: pageSize.value }
    if (filterStatus.value) params.status = filterStatus.value
    const res = await api.getInquiries(params)
    if (res.success) {
      inquiries.value = res.data.list
      total.value = res.data.pagination.total
    }
  } catch (e) {
    ElMessage.error('获取询价列表失败')
  } finally {
    loading.value = false
  }
}

const handleProcess = async (id) => {
  try {
    await api.updateInquiry(id, { status: 'processed' })
    ElMessage.success('已标记为已处理')
    fetchInquiries()
  } catch (e) {
    ElMessage.error('操作失败')
  }
}

const handleDelete = async (id) => {
  try {
    await ElMessageBox.confirm('确定要删除这条询价记录吗？', '提示', { type: 'warning' })
    await api.deleteInquiry(id)
    ElMessage.success('删除成功')
    fetchInquiries()
  } catch (e) {
    if (e !== 'cancel') ElMessage.error('删除失败')
  }
}

const handlePageChange = (p) => {
  page.value = p
  fetchInquiries()
}

onMounted(fetchInquiries)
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
</style>
