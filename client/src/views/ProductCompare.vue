<template>
  <div class="compare-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="container">
        <h1>产品对比</h1>
        <p>对比不同产品的参数，选择最适合您的监测方案</p>
      </div>
    </div>

    <div class="container section">
      <!-- 产品选择 -->
      <div class="product-selector">
        <h3>选择要对比的产品（最多4个）</h3>
        <div class="selector-grid">
          <div
            v-for="product in allProducts"
            :key="product.id"
            :class="['selector-item', { selected: selectedIds.includes(product.id) }]"
            @click="toggleProduct(product)"
          >
            <span class="check-icon">{{ selectedIds.includes(product.id) ? '✓' : '+' }}</span>
            <span class="product-name">{{ product.name }}</span>
            <span class="product-model">{{ product.model }}</span>
          </div>
        </div>
      </div>

      <!-- 对比表格 -->
      <div class="compare-table-wrapper" v-if="selectedProducts.length > 0">
        <table class="compare-table">
          <thead>
            <tr>
              <th class="sticky-col">对比项目</th>
              <th v-for="product in selectedProducts" :key="product.id">
                <div class="product-header">
                  <span class="product-icon">📊</span>
                  <div class="product-title">
                    <h4>{{ product.name }}</h4>
                    <p>{{ product.model }}</p>
                  </div>
                  <button class="remove-btn" @click="removeProduct(product.id)">×</button>
                </div>
              </th>
            </tr>
          </thead>
          <tbody>
            <!-- 价格 -->
            <tr class="highlight-row">
              <td class="sticky-col">参考价格</td>
              <td v-for="product in selectedProducts" :key="product.id" class="price-cell">
                <span class="price">¥{{ product.price?.toLocaleString() }}</span>
                <span class="price-note">电议议价</span>
              </td>
            </tr>
            
            <!-- 基本信息 -->
            <tr class="section-row">
              <td class="sticky-col" colspan="100%">基本信息</td>
            </tr>
            <tr>
              <td class="sticky-col">产品类型</td>
              <td v-for="product in selectedProducts" :key="product.id">
                {{ product.category_name }}
              </td>
            </tr>
            <tr>
              <td class="sticky-col">监测参数</td>
              <td v-for="product in selectedProducts" :key="product.id">
                <div v-if="getParams(product).length > 0">
                  <span v-for="(param, idx) in getParams(product)" :key="idx" class="param-tag">
                    {{ param }}
                  </span>
                </div>
                <span v-else class="na">COD、氨氮、pH、流量</span>
              </td>
            </tr>
            
            <!-- 技术参数 -->
            <tr class="section-row">
              <td class="sticky-col" colspan="100%">技术参数</td>
            </tr>
            <tr>
              <td class="sticky-col">测量周期</td>
              <td v-for="product in selectedProducts" :key="product.id">
                {{ getSpec(product, 'measurement_cycle') || '5分钟/次' }}
              </td>
            </tr>
            <tr>
              <td class="sticky-col">测量精度</td>
              <td v-for="product in selectedProducts" :key="product.id">
                {{ getSpec(product, 'accuracy') || '±5%FS' }}
              </td>
            </tr>
            <tr>
              <td class="sticky-col">通信方式</td>
              <td v-for="product in selectedProducts" :key="product.id">
                {{ getSpec(product, 'communication') || '4G全网通' }}
              </td>
            </tr>
            <tr>
              <td class="sticky-col">供电方式</td>
              <td v-for="product in selectedProducts" :key="product.id">
                {{ getSpec(product, 'power') || '市电220V / 太阳能' }}
              </td>
            </tr>
            <tr>
              <td class="sticky-col">防护等级</td>
              <td v-for="product in selectedProducts" :key="product.id">
                {{ getSpec(product, 'protection') || 'IP54-IP66' }}
              </td>
            </tr>
            <tr>
              <td class="sticky-col">工作温度</td>
              <td v-for="product in selectedProducts" :key="product.id">
                {{ getSpec(product, 'temp') || '-10°C ~ 45°C' }}
              </td>
            </tr>
            
            <!-- 运维 -->
            <tr class="section-row">
              <td class="sticky-col" colspan="100%">运维参数</td>
            </tr>
            <tr>
              <td class="sticky-col">运维周期</td>
              <td v-for="product in selectedProducts" :key="product.id">
                {{ getSpec(product, 'maintenance_cycle') || '30-60天' }}
              </td>
            </tr>
            <tr>
              <td class="sticky-col">试剂需求</td>
              <td v-for="product in selectedProducts" :key="product.id">
                {{ getSpec(product, 'reagent') || '免试剂' }}
              </td>
            </tr>
            <tr>
              <td class="sticky-col">校准周期</td>
              <td v-for="product in selectedProducts" :key="product.id">
                {{ getSpec(product, 'calibration') || '3-6个月' }}
              </td>
            </tr>
            
            <!-- 适用场景 -->
            <tr class="section-row">
              <td class="sticky-col" colspan="100%">适用场景</td>
            </tr>
            <tr>
              <td class="sticky-col">适用规模</td>
              <td v-for="product in selectedProducts" :key="product.id">
                {{ getSpec(product, 'scale') || '分散式农村污水' }}
              </td>
            </tr>
            <tr>
              <td class="sticky-col">安装方式</td>
              <td v-for="product in selectedProducts" :key="product.id">
                {{ getSpec(product, 'install') || '立杆/壁挂' }}
              </td>
            </tr>
            
            <!-- 操作 -->
            <tr class="action-row">
              <td class="sticky-col">操作</td>
              <td v-for="product in selectedProducts" :key="product.id">
                <div class="action-buttons">
                  <router-link :to="`/products/${product.id}`" class="btn btn-sm btn-outline">
                    查看详情
                  </router-link>
                  <router-link to="/contact" class="btn btn-sm btn-primary">
                    询价
                  </router-link>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- 空状态 -->
      <div v-else class="empty-state">
        <div class="empty-icon">📊</div>
        <h3>请选择要对比的产品</h3>
        <p>从上方列表选择至少2个产品进行对比</p>
      </div>
    </div>

    <!-- 选型建议 -->
    <section class="suggestion-section">
      <div class="container">
        <div class="section-title">
          <h2>选型建议</h2>
          <p>根据不同需求推荐合适的产品方案</p>
        </div>
        <div class="suggestion-grid">
          <div class="suggestion-card">
            <div class="suggestion-icon">🏘️</div>
            <h3>村级分散式</h3>
            <p>处理规模0-200户，适合分散式农村污水设施</p>
            <div class="suggestion-product">推荐：ZL-CN-0011</div>
          </div>
          <div class="suggestion-card">
            <div class="suggestion-icon">🏢</div>
            <h3>镇级集中式</h3>
            <p>处理规模200-2000户，适合镇级污水处理厂</p>
            <div class="suggestion-product">推荐：ZL-TPTN2000</div>
          </div>
          <div class="suggestion-card">
            <div class="suggestion-icon">☀️</div>
            <h3>无电地区</h3>
            <p>电网覆盖不足的偏远农村地区</p>
            <div class="suggestion-product">推荐：太阳能供电方案</div>
          </div>
          <div class="suggestion-card">
            <div class="suggestion-icon">🔬</div>
            <h3>高精度监测</h3>
            <p>对监测精度有较高要求的项目</p>
            <div class="suggestion-product">推荐：总磷总氮监测仪</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import api from '@/api'

const allProducts = ref([])
const selectedIds = ref([])

const selectedProducts = computed(() => {
  return allProducts.value.filter(p => selectedIds.value.includes(p.id))
})

const getParams = (product) => {
  if (product.parameters) {
    try {
      const params = typeof product.parameters === 'string' 
        ? JSON.parse(product.parameters) 
        : product.parameters
      return params.map(p => p.name || p).slice(0, 4)
    } catch (e) {
      return []
    }
  }
  return []
}

const getSpec = (product, key) => {
  if (product.parameters) {
    try {
      const params = typeof product.parameters === 'string' 
        ? JSON.parse(product.parameters) 
        : product.parameters
      const param = params.find(p => {
        const name = (p.name || '').toLowerCase()
        return name.includes(key) || name.includes(getSpecKey(key))
      })
      return param ? param.value || param : null
    } catch (e) {
      return null
    }
  }
  return null
}

const getSpecKey = (key) => {
  const mapping = {
    measurement_cycle: '测量周期',
    accuracy: '精度',
    communication: '通信',
    power: '供电',
    protection: '防护',
    temp: '温度',
    maintenance_cycle: '运维',
    reagent: '试剂',
    calibration: '校准',
    scale: '规模',
    install: '安装'
  }
  return mapping[key] || key
}

const toggleProduct = (product) => {
  const idx = selectedIds.value.indexOf(product.id)
  if (idx > -1) {
    selectedIds.value.splice(idx, 1)
  } else if (selectedIds.value.length < 4) {
    selectedIds.value.push(product.id)
  } else {
    alert('最多只能选择4个产品进行对比')
  }
}

const removeProduct = (id) => {
  const idx = selectedIds.value.indexOf(id)
  if (idx > -1) {
    selectedIds.value.splice(idx, 1)
  }
}

onMounted(async () => {
  document.title = '产品对比 - 湛蓝之源智慧水务'
  
  try {
    const res = await api.getPublicProducts()
    if (res.success && res.data) {
      allProducts.value = res.data
      // 默认选中前2个
      if (res.data.length >= 2) {
        selectedIds.value = [res.data[0].id, res.data[1].id]
      }
    }
  } catch (e) {
    console.error('获取产品失败:', e)
  }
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

.product-selector {
  background: #fff;
  padding: 24px;
  border-radius: 12px;
  margin-bottom: 32px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.product-selector h3 {
  font-size: 16px;
  color: #333;
  margin-bottom: 16px;
}

.selector-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.selector-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.selector-item:hover {
  border-color: #0d47a1;
}

.selector-item.selected {
  border-color: #0d47a1;
  background: #e3f2fd;
}

.check-icon {
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #e0e0e0;
  border-radius: 50%;
  font-size: 12px;
  color: #fff;
}

.selector-item.selected .check-icon {
  background: #0d47a1;
}

.product-name {
  font-weight: 500;
  font-size: 14px;
}

.product-model {
  color: #999;
  font-size: 12px;
}

.compare-table-wrapper {
  overflow-x: auto;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.compare-table {
  width: 100%;
  border-collapse: collapse;
  min-width: 800px;
}

.compare-table th,
.compare-table td {
  padding: 16px;
  text-align: left;
  border-bottom: 1px solid #e0e0e0;
}

.compare-table th {
  background: #f5f7fa;
  font-weight: 600;
}

.sticky-col {
  position: sticky;
  left: 0;
  background: #fff;
  z-index: 1;
  min-width: 150px;
  font-weight: 600;
  color: #333;
}

.compare-table thead .sticky-col {
  background: #f5f7fa;
}

.section-row td {
  background: #f0f4f8 !important;
  font-weight: 600;
  color: #0d47a1;
}

.highlight-row {
  background: #fff8e1;
}

.highlight-row .sticky-col {
  background: #fff8e1;
}

.price-cell {
  text-align: center;
}

.price {
  display: block;
  font-size: 24px;
  font-weight: 700;
  color: #f44336;
}

.price-note {
  font-size: 12px;
  color: #999;
}

.param-tag {
  display: inline-block;
  padding: 4px 8px;
  background: #e3f2fd;
  color: #0d47a1;
  border-radius: 4px;
  font-size: 12px;
  margin-right: 4px;
  margin-bottom: 4px;
}

.na {
  color: #999;
  font-style: italic;
}

.product-header {
  text-align: center;
  position: relative;
}

.product-icon {
  font-size: 40px;
  margin-bottom: 8px;
}

.product-title h4 {
  font-size: 14px;
  margin-bottom: 4px;
}

.product-title p {
  font-size: 12px;
  color: #666;
}

.remove-btn {
  position: absolute;
  top: 0;
  right: 0;
  width: 24px;
  height: 24px;
  border: none;
  background: #f44336;
  color: #fff;
  border-radius: 50%;
  cursor: pointer;
  font-size: 16px;
  line-height: 1;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.btn-sm {
  padding: 6px 12px;
  font-size: 12px;
}

.empty-state {
  text-align: center;
  padding: 80px 20px;
  background: #fff;
  border-radius: 12px;
}

.empty-icon {
  font-size: 64px;
  margin-bottom: 16px;
}

.empty-state h3 {
  font-size: 20px;
  margin-bottom: 8px;
}

.empty-state p {
  color: #666;
}

.suggestion-section {
  background: #f5f7fa;
  padding: 60px 0;
  margin-top: 48px;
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

.suggestion-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
}

.suggestion-card {
  background: #fff;
  padding: 32px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.suggestion-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.suggestion-card h3 {
  font-size: 18px;
  margin-bottom: 8px;
}

.suggestion-card p {
  color: #666;
  font-size: 14px;
  margin-bottom: 16px;
}

.suggestion-product {
  padding: 8px 16px;
  background: #e8f5e9;
  color: #2e7d32;
  border-radius: 20px;
  font-size: 14px;
  font-weight: 500;
}

@media (max-width: 992px) {
  .suggestion-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .suggestion-grid {
    grid-template-columns: 1fr;
  }
}
</style>
