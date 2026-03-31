<template>
  <footer class="footer">
    <div class="footer-main">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-about">
            <div class="footer-logo">
              <img v-if="footerLogo" :src="footerLogo" alt="logo" class="footer-logo-img" />
              <span v-else class="logo-icon">🌊</span>
              <span class="logo-text">湛蓝之源</span>
            </div>
            <p class="footer-desc">
              湛蓝之源（广东）环保技术有限公司是一家专注于农村生活污水在线监测设备研发、生产和销售的高新技术企业。
            </p>
            <div class="footer-cert">
              <span>高新技术企业</span>
              <span>ISO9001</span>
            </div>
          </div>
          <div class="footer-links">
            <h4>产品中心</h4>
            <ul>
              <li><router-link to="/products">在线监测设备</router-link></li>
              <li><router-link to="/products">水质传感器</router-link></li>
              <li><router-link to="/products">专用监测仪</router-link></li>
              <li><router-link to="/products">辅助设备</router-link></li>
            </ul>
          </div>
          <div class="footer-links">
            <h4>解决方案</h4>
            <ul>
              <li><router-link to="/cases">村级监测站</router-link></li>
              <li><router-link to="/cases">镇级监测站</router-link></li>
              <li><router-link to="/cases">太阳能方案</router-link></li>
              <li><router-link to="/cases">智慧监控平台</router-link></li>
            </ul>
          </div>
          <div class="footer-contact">
            <h4>联系我们</h4>
            <ul>
              <li>
                <span class="contact-icon">📞</span>
                <span>18028046010</span>
              </li>
              <li>
                <span class="contact-icon">📧</span>
                <span>zhanlanzhiyuan@yeah.net</span>
              </li>
              <li>
                <span class="contact-icon">📍</span>
                <span>广东省广州市花都区天贵路88号科创大厦801</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <div class="container">
        <p>&copy; 2026 湛蓝之源（广东）环保技术有限公司 版权所有</p>
        <div class="footer-bottom-links">
          <router-link to="/about">关于我们</router-link>
          <router-link to="/contact">联系我们</router-link>
          <router-link to="/news">新闻动态</router-link>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/api'

const footerLogo = ref('')

onMounted(async () => {
  try {
    const res = await api.getConfig('footerLogo')
    if (res.success && res.data) {
      footerLogo.value = res.data.value || ''
    }
  } catch (e) {
    console.error('获取页脚Logo失败:', e)
  }
})
</script>

<style scoped>
.footer {
  background: #1a237e;
  color: #fff;
}

.footer-main {
  padding: 60px 0 40px;
}

.footer-grid {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 40px;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.footer-logo .logo-icon {
  font-size: 32px;
}

.footer-logo-img {
  height: 40px;
  width: auto;
}

.footer-logo .logo-text {
  font-size: 20px;
  font-weight: 700;
}

.footer-desc {
  color: rgba(255,255,255,0.7);
  line-height: 1.8;
  margin-bottom: 16px;
}

.footer-cert {
  display: flex;
  gap: 12px;
}

.footer-cert span {
  background: rgba(255,255,255,0.1);
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 12px;
}

.footer-links h4,
.footer-contact h4 {
  font-size: 16px;
  margin-bottom: 20px;
  color: #fff;
}

.footer-links ul {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-links a {
  color: rgba(255,255,255,0.7);
  transition: color 0.3s;
}

.footer-links a:hover {
  color: #00bcd4;
}

.footer-contact ul {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-contact li {
  display: flex;
  align-items: center;
  gap: 10px;
  color: rgba(255,255,255,0.7);
}

.contact-icon {
  font-size: 16px;
}

.footer-bottom {
  background: #0d1442;
  padding: 20px 0;
}

.footer-bottom .container {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.footer-bottom p {
  color: rgba(255,255,255,0.5);
  font-size: 13px;
}

.footer-bottom-links {
  display: flex;
  gap: 24px;
}

.footer-bottom-links a {
  color: rgba(255,255,255,0.5);
  font-size: 13px;
  transition: color 0.3s;
}

.footer-bottom-links a:hover {
  color: #00bcd4;
}

@media (max-width: 992px) {
  .footer-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 576px) {
  .footer-grid {
    grid-template-columns: 1fr;
  }
  
  .footer-bottom .container {
    flex-direction: column;
    gap: 12px;
    text-align: center;
  }
}
</style>
