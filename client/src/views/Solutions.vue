<template>
  <div class="solutions-page">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="container">
        <h1>解决方案</h1>
        <p>针对不同应用场景的专业解决方案</p>
      </div>
    </div>

    <!-- 解决方案列表 -->
    <div class="container section">
      <div class="solutions-list">
        <!-- 方案1：村级分散式监测 -->
        <div class="solution-block" id="village">
          <div class="solution-header">
            <div class="solution-icon">🏘️</div>
            <div class="solution-info">
              <span class="solution-tag">0-200户规模</span>
              <h2>村级分散式污水处理监测方案</h2>
              <p>针对农村分散式污水处理设施的在线监测解决方案</p>
            </div>
          </div>
          <div class="solution-content">
            <div class="solution-desc">
              <h3>方案背景</h3>
              <p>农村生活污水具有分散性强、水量小、排放不规律等特点，传统监测方式成本高、效果差。本方案采用微型监测站，实现对分散式污水处理设施的实时监测。</p>
              
              <h3>核心优势</h3>
              <ul>
                <li>微型化设计，适合分散式设施</li>
                <li>免试剂技术，60天超长运维周期</li>
                <li>4G无线传输，无需布线</li>
                <li>太阳能供电，适合无电地区</li>
                <li>接入省级监控平台，符合HJ212协议</li>
              </ul>

              <h3>推荐产品</h3>
              <div class="recommended-products">
                <div class="product-item">
                  <span class="product-name">农村生活污水在线一体化监测设备 ZL-CN-0011</span>
                  <span class="product-price">¥19,999</span>
                </div>
                <div class="product-item">
                  <span class="product-name">立杆式农村污水在线监测设备 ZL-CN-0012</span>
                  <span class="product-price">¥19,800</span>
                </div>
              </div>

              <div class="solution-actions">
                <router-link to="/contact" class="btn btn-primary">获取方案报价</router-link>
                <router-link to="/products" class="btn btn-outline">查看产品详情</router-link>
              </div>
            </div>
            <div class="solution-specs">
              <h3>技术参数</h3>
              <table class="specs-table">
                <tr>
                  <td>监测参数</td>
                  <td>COD、氨氮、总磷、pH、流量</td>
                </tr>
                <tr>
                  <td>测量周期</td>
                  <td>5分钟/次（可配置）</td>
                </tr>
                <tr>
                  <td>数据传输</td>
                  <td>全网通4G / NB-IoT</td>
                </tr>
                <tr>
                  <td>供电方式</td>
                  <td>市电220V / 太阳能供电</td>
                </tr>
                <tr>
                  <td>运维周期</td>
                  <td>≥60天</td>
                </tr>
                <tr>
                  <td>防护等级</td>
                  <td>IP66</td>
                </tr>
              </table>
            </div>
          </div>
        </div>

        <!-- 方案2：镇级集中式监测 -->
        <div class="solution-block" id="town">
          <div class="solution-header">
            <div class="solution-icon">🏢</div>
            <div class="solution-info">
              <span class="solution-tag">200-2000户规模</span>
              <h2>镇级污水处理厂监测方案</h2>
              <p>针对镇级污水处理厂的在线监测解决方案</p>
            </div>
          </div>
          <div class="solution-content">
            <div class="solution-desc">
              <h3>方案背景</h3>
              <p>镇级污水处理厂是农村污水治理的核心设施，出水水质直接关系到区域水环境质量。本方案提供全面的在线监测方案，确保出水达标排放。</p>
              
              <h3>核心优势</h3>
              <ul>
                <li>多参数同时监测，全面覆盖</li>
                <li>高精度传感器，数据准确可靠</li>
                <li>实时数据上传，远程监控</li>
                <li>智能预警，提前发现异常</li>
                <li>运维成本降低70%以上</li>
              </ul>

              <h3>推荐产品</h3>
              <div class="recommended-products">
                <div class="product-item">
                  <span class="product-name">总磷总氮在线监测微化学 ZL-TPTN2000</span>
                  <span class="product-price">¥30,000</span>
                </div>
              </div>

              <div class="solution-actions">
                <router-link to="/contact" class="btn btn-primary">获取方案报价</router-link>
                <router-link to="/products" class="btn btn-outline">查看产品详情</router-link>
              </div>
            </div>
            <div class="solution-specs">
              <h3>技术参数</h3>
              <table class="specs-table">
                <tr>
                  <td>监测参数</td>
                  <td>COD、氨氮、总磷、总氮、pH、DO</td>
                </tr>
                <tr>
                  <td>测量周期</td>
                  <td>2分钟/次（可配置）</td>
                </tr>
                <tr>
                  <td>数据传输</td>
                  <td>有线网络 / 4G双备份</td>
                </tr>
                <tr>
                  <td>供电方式</td>
                  <td>市电220V（双路供电）</td>
                </tr>
                <tr>
                  <td>运维周期</td>
                  <td>≥30天</td>
                </tr>
                <tr>
                  <td>防护等级</td>
                  <td>IP54</td>
                </tr>
              </table>
            </div>
          </div>
        </div>

        <!-- 方案3：太阳能离网方案 -->
        <div class="solution-block" id="solar">
          <div class="solution-header">
            <div class="solution-icon">☀️</div>
            <div class="solution-info">
              <span class="solution-tag">无电/缺电场景</span>
              <h2>太阳能离网监测方案</h2>
              <p>针对无电力覆盖地区的监测解决方案</p>
            </div>
          </div>
          <div class="solution-content">
            <div class="solution-desc">
              <h3>方案背景</h3>
              <p>部分农村地区电网覆盖不足，传统的市电供电方案难以实施。本方案采用太阳能供电系统，配合低功耗设备，实现无电地区的在线监测。</p>
              
              <h3>核心优势</h3>
              <ul>
                <li>纯太阳能供电，零电费</li>
                <li>连续阴雨天气可运行7天以上</li>
                <li>一体化设计，安装简便</li>
                <li>4G/北斗双模通信</li>
                <li>适应各种恶劣环境</li>
              </ul>

              <div class="solution-actions">
                <router-link to="/contact" class="btn btn-primary">获取方案报价</router-link>
                <router-link to="/products" class="btn btn-outline">查看产品详情</router-link>
              </div>
            </div>
            <div class="solution-specs">
              <h3>技术参数</h3>
              <table class="specs-table">
                <tr>
                  <td>太阳能板</td>
                  <td>100W单晶硅（可选双板）</td>
                </tr>
                <tr>
                  <td>蓄电池</td>
                  <td>100Ah胶体电池</td>
                </tr>
                <tr>
                  <td>阴雨续航</td>
                  <td>≥7天</td>
                </tr>
                <tr>
                  <td>通信方式</td>
                  <td>4G全网通 / 北斗短报文</td>
                </tr>
                <tr>
                  <td>工作温度</td>
                  <td>-20°C ~ 60°C</td>
                </tr>
                <tr>
                  <td>防护等级</td>
                  <td>IP67</td>
                </tr>
              </table>
            </div>
          </div>
        </div>

        <!-- 方案4：智慧监控平台 -->
        <div class="solution-block" id="platform">
          <div class="solution-header">
            <div class="solution-icon">📊</div>
            <div class="solution-info">
              <span class="solution-tag">多站点管理</span>
              <h2>智慧水务监控平台方案</h2>
              <p>区域级集中监控管理解决方案</p>
            </div>
          </div>
          <div class="solution-content">
            <div class="solution-desc">
              <h3>方案背景</h3>
              <p>当监测站点数量增多时，需要一个统一的监控平台来管理所有站点数据。本方案提供完整的智慧水务监控平台，支持大规模站点接入。</p>
              
              <h3>核心功能</h3>
              <ul>
                <li>实时数据展示，大屏可视化</li>
                <li>智能预警，自动推送报警</li>
                <li>运维工单闭环管理</li>
                <li>数据报表自动生成</li>
                <li>对接省级监控平台（HJ212）</li>
              </ul>

              <h3>平台特点</h3>
              <div class="platform-features">
                <div class="feature-item">
                  <span class="feature-icon">🗺️</span>
                  <span class="feature-text">GIS地图展示</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">📈</span>
                  <span class="feature-text">数据分析</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">🔔</span>
                  <span class="feature-text">智能预警</span>
                </div>
                <div class="feature-item">
                  <span class="feature-icon">📋</span>
                  <span class="feature-text">运维管理</span>
                </div>
              </div>

              <div class="solution-actions">
                <router-link to="/contact" class="btn btn-primary">预约演示</router-link>
              </div>
            </div>
            <div class="solution-specs">
              <h3>平台规格</h3>
              <table class="specs-table">
                <tr>
                  <td>最大站点数</td>
                  <td>无限制</td>
                </tr>
                <tr>
                  <td>数据存储</td>
                  <td>≥5年</td>
                </tr>
                <tr>
                  <td>响应时间</td>
                  <td>≤5秒</td>
                </tr>
                <tr>
                  <td>数据采集</td>
                  <td>实时（5分钟/次）</td>
                </tr>
                <tr>
                  <td>报警响应</td>
                  <td>≤2小时</td>
                </tr>
                <tr>
                  <td>部署方式</td>
                  <td>云端/本地部署</td>
                </tr>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container">
        <div class="cta-content">
          <h2>不确定哪种方案适合您？</h2>
          <p>我们的技术顾问将根据您的实际情况，为您推荐最佳解决方案</p>
          <div class="cta-buttons">
            <router-link to="/contact" class="btn btn-primary">在线咨询</router-link>
            <a href="tel:400-888-8888" class="btn btn-outline">电话咨询</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'

onMounted(() => {
  // 设置页面标题
  document.title = '解决方案 - 湛蓝之源智慧水务'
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

.solutions-list {
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.solution-block {
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.solution-header {
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
  padding: 40px;
  display: flex;
  align-items: center;
  gap: 24px;
}

.solution-icon {
  font-size: 64px;
}

.solution-info .solution-tag {
  display: inline-block;
  padding: 4px 12px;
  background: #0d47a1;
  color: #fff;
  border-radius: 20px;
  font-size: 12px;
  margin-bottom: 8px;
}

.solution-info h2 {
  font-size: 24px;
  color: #0d47a1;
  margin-bottom: 8px;
}

.solution-info p {
  color: #666;
}

.solution-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
  padding: 40px;
}

.solution-desc h3 {
  font-size: 18px;
  color: #0d47a1;
  margin-bottom: 12px;
  margin-top: 24px;
}

.solution-desc h3:first-child {
  margin-top: 0;
}

.solution-desc p {
  color: #666;
  line-height: 1.8;
  margin-bottom: 16px;
}

.solution-desc ul {
  list-style: none;
  margin-bottom: 24px;
}

.solution-desc li {
  padding: 8px 0;
  padding-left: 24px;
  position: relative;
  color: #666;
}

.solution-desc li::before {
  content: '✓';
  position: absolute;
  left: 0;
  color: #4caf50;
}

.recommended-products {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;
}

.product-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #f5f5f5;
  border-radius: 8px;
}

.product-name {
  font-weight: 500;
}

.product-price {
  color: #f44336;
  font-weight: 700;
}

.solution-actions {
  display: flex;
  gap: 16px;
  margin-top: 24px;
}

.solution-specs h3 {
  font-size: 18px;
  color: #0d47a1;
  margin-bottom: 16px;
}

.specs-table {
  width: 100%;
  border-collapse: collapse;
}

.specs-table tr {
  border-bottom: 1px solid #e0e0e0;
}

.specs-table tr:last-child {
  border-bottom: none;
}

.specs-table td {
  padding: 12px 0;
}

.specs-table td:first-child {
  color: #666;
  width: 120px;
}

.specs-table td:last-child {
  font-weight: 500;
}

.platform-features {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
  margin-bottom: 24px;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: #f5f5f5;
  border-radius: 8px;
}

.feature-icon {
  font-size: 24px;
}

.feature-text {
  font-weight: 500;
}

.cta-section {
  background: linear-gradient(135deg, #0d47a1, #1976d2);
  padding: 80px 0;
  color: #fff;
  text-align: center;
  margin-top: 48px;
}

.cta-content h2 {
  font-size: 28px;
  margin-bottom: 16px;
}

.cta-content p {
  font-size: 16px;
  opacity: 0.9;
  margin-bottom: 32px;
}

.cta-buttons {
  display: flex;
  gap: 16px;
  justify-content: center;
}

.cta-buttons .btn-outline {
  border-color: #fff;
  color: #fff;
}

.cta-buttons .btn-outline:hover {
  background: #fff;
  color: #0d47a1;
}

@media (max-width: 768px) {
  .solution-header {
    flex-direction: column;
    text-align: center;
  }

  .solution-content {
    grid-template-columns: 1fr;
  }

  .solution-actions {
    flex-direction: column;
  }

  .platform-features {
    grid-template-columns: 1fr;
  }
}
</style>
