<template>
  <div class="about-page">
    <div class="page-header">
      <div class="container">
        <h1>关于我们</h1>
        <p>专注农村污水监测，让水更清、天更蓝</p>
      </div>
    </div>
    
    <section class="section">
      <div class="container">
        <div class="about-grid">
          <div class="about-content">
            <h2>公司介绍</h2>
            <p>湛蓝之源（广东）环保技术有限公司成立于2011年，是一家专注于农村生活污水在线监测设备研发、生产和销售的高新技术企业。</p>
            <p>公司总部位于广州，拥有完善的研发、生产和销售服务体系。产品广泛应用于广东、山东、浙江、江苏等多个省市的农村污水治理项目。</p>
            <p>我们秉承"让水更清、天更蓝"的使命，致力于为农村人居环境改善提供优质的产品和服务。</p>
          </div>
          <div class="about-image">🏢</div>
        </div>
      </div>
    </section>

    <section class="section bg-gray">
      <div class="container">
        <div class="section-title">
          <h2>发展历程</h2>
        </div>
        <div class="timeline">
          <div class="timeline-item" v-for="item in timeline" :key="item.year">
            <div class="timeline-year">{{ item.year }}</div>
            <div class="timeline-content">
              <h3>{{ item.title }}</h3>
              <p>{{ item.desc }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-title">
          <h2>核心技术</h2>
        </div>
        <div class="grid grid-4">
          <div class="tech-card" v-for="tech in techs" :key="tech.title">
            <div class="tech-icon">{{ tech.icon }}</div>
            <h3>{{ tech.title }}</h3>
            <p>{{ tech.desc }}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-title">
          <h2>联系我们</h2>
        </div>
        <div class="contact-grid">
          <div class="contact-info">
            <div class="info-item">
              <span class="icon">📍</span>
              <div>
                <h4>地址</h4>
                <p>广东省广州市花都区天贵路88号科创大厦801</p>
              </div>
            </div>
            <div class="info-item">
              <span class="icon">📞</span>
              <div>
                <h4>电话</h4>
                <p>18028046010</p>
              </div>
            </div>
            <div class="info-item">
              <span class="icon">📧</span>
              <div>
                <h4>邮箱</h4>
                <p>zhanlanzhiyuan@yeah.net</p>
              </div>
            </div>
            <div class="info-item">
              <span class="icon">⏰</span>
              <div>
                <h4>工作时间</h4>
                <p>周一至周五 9:00-18:00</p>
              </div>
            </div>
          </div>
          <div class="contact-map">
            <div class="map-placeholder">🗺️</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const timeline = [
  { year: '2011', title: '公司成立', desc: '湛蓝之源在广州成立' },
  { year: '2015', title: '产品线扩展', desc: '推出第二代水质监测产品' },
  { year: '2018', title: '技术突破', desc: '免试剂监测技术研发成功' },
  { year: '2020', title: '市场扩张', desc: '服务客户超过500家' },
  { year: '2023', title: '智能化升级', desc: '智慧水务平台3.0发布' },
  { year: '2026', title: '持续发展', desc: '持续创新，服务乡村振兴' }
]

const techs = [
  { icon: '🧪', title: '免试剂监测', desc: '紫外吸收法、荧光法等先进测量技术' },
  { icon: '📡', title: '无线传输', desc: '4G/NB-IoT全网通支持，HJ212协议' },
  { icon: '🔋', title: '太阳能供电', desc: '离网地区专用，低功耗设计' },
  { icon: '📊', title: '智慧平台', desc: 'AI预警、远程控制、数据分析' }
]
</script>

<style scoped>
.page-header {
  background: linear-gradient(135deg, #0d47a1, #1976d2);
  color: #fff;
  padding: 60px 0;
  text-align: center;
}

.about-grid {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: 40px;
  align-items: center;
}

.about-content h2 {
  font-size: 28px;
  color: #0d47a1;
  margin-bottom: 24px;
}

.about-content p {
  color: #666;
  line-height: 1.8;
  margin-bottom: 16px;
}

.about-image {
  width: 300px;
  height: 300px;
  background: linear-gradient(135deg, #e3f2fd, #bbdefb);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 120px;
}

.bg-gray {
  background: #f5f5f5;
}

.timeline {
  max-width: 600px;
  margin: 0 auto;
}

.timeline-item {
  display: flex;
  gap: 24px;
  margin-bottom: 32px;
}

.timeline-year {
  width: 80px;
  height: 80px;
  background: #0d47a1;
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  flex-shrink: 0;
}

.timeline-content {
  padding-top: 16px;
}

.timeline-content h3 {
  font-size: 18px;
  margin-bottom: 8px;
}

.timeline-content p {
  color: #666;
}

.tech-card {
  background: #fff;
  padding: 32px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.tech-icon {
  font-size: 48px;
  margin-bottom: 16px;
}

.tech-card h3 {
  font-size: 18px;
  margin-bottom: 8px;
}

.tech-card p {
  color: #666;
  font-size: 14px;
}

.contact-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 40px;
}

.info-item {
  display: flex;
  gap: 16px;
  margin-bottom: 24px;
}

.info-item .icon {
  font-size: 32px;
}

.info-item h4 {
  font-size: 16px;
  margin-bottom: 4px;
}

.info-item p {
  color: #666;
}

.map-placeholder {
  height: 300px;
  background: #e3f2fd;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 80px;
}

@media (max-width: 992px) {
  .about-grid,
  .contact-grid {
    grid-template-columns: 1fr;
  }
  
  .about-image {
    margin: 0 auto;
  }
}
</style>
