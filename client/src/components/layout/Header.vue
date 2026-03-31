<template>
  <header class="header">
    <div class="header-top">
      <div class="container">
        <div class="header-top-content">
          <span class="company-name">湛蓝之源（广东）环保技术有限公司</span>
          <div class="contact-info">
            <span>全国服务热线：18028046010</span>
          </div>
        </div>
      </div>
    </div>
    <nav class="header-nav">
      <div class="container">
        <div class="nav-content">
          <router-link to="/" class="logo">
            <div class="logo-icon" v-if="companyLogo">
              <img :src="companyLogo" alt="logo" class="logo-img" />
            </div>
            <div v-else class="logo-icon">🌊</div>
            <div class="logo-text">
              <span class="logo-title">湛蓝之源</span>
              <span class="logo-subtitle">智慧水务专家</span>
            </div>
          </router-link>
          <div class="nav-menu" :class="{ 'is-active': mobileMenuOpen }">
            <router-link to="/" class="nav-item" @click="mobileMenuOpen = false">首页</router-link>
            <router-link to="/products" class="nav-item" @click="mobileMenuOpen = false">产品中心</router-link>
            <router-link to="/news" class="nav-item" @click="mobileMenuOpen = false">新闻中心</router-link>
            <router-link to="/cases" class="nav-item" @click="mobileMenuOpen = false">成功案例</router-link>
            <router-link to="/about" class="nav-item" @click="mobileMenuOpen = false">关于我们</router-link>
            <router-link to="/contact" class="nav-item nav-contact" @click="mobileMenuOpen = false">联系报价</router-link>
          </div>
          <button class="mobile-toggle" @click="mobileMenuOpen = !mobileMenuOpen">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  </header>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import api from '@/api'

const mobileMenuOpen = ref(false)
const companyLogo = ref('')

onMounted(async () => {
  // 获取公司Logo设置
  try {
    const res = await api.getConfig('companyLogo')
    if (res.success && res.data) {
      companyLogo.value = res.data.value || ''
    }
  } catch (e) {
    console.error('获取Logo失败:', e)
  }
})
</script>

<style scoped>
.header {
  background: #fff;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-top {
  background: linear-gradient(135deg, #0d47a1, #1976d2);
  color: #fff;
  padding: 8px 0;
  font-size: 13px;
}

.header-top-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.header-nav {
  padding: 0;
}

.nav-content {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
}

.logo {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
}

.logo-icon {
  font-size: 36px;
  display: flex;
  align-items: center;
}

.logo-img {
  height: 50px;
  width: auto;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.logo-title {
  font-size: 20px;
  font-weight: 700;
  color: #0d47a1;
  line-height: 1.2;
}

.logo-subtitle {
  font-size: 12px;
  color: #757575;
}

.nav-menu {
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav-item {
  padding: 8px 16px;
  color: #333;
  font-size: 15px;
  border-radius: 4px;
  transition: all 0.3s;
}

.nav-item:hover,
.nav-item.router-link-active {
  color: #0d47a1;
  background: rgba(13, 71, 161, 0.08);
}

.nav-contact {
  background: linear-gradient(135deg, #0d47a1, #1976d2);
  color: #fff !important;
}

.nav-contact:hover {
  background: linear-gradient(135deg, #1976d2, #0d47a1);
}

.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 5px;
  padding: 10px;
  background: none;
  border: none;
  cursor: pointer;
}

.mobile-toggle span {
  width: 24px;
  height: 2px;
  background: #333;
  transition: all 0.3s;
}

@media (max-width: 768px) {
  .mobile-toggle {
    display: flex;
  }
  
  .nav-menu {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    background: #fff;
    flex-direction: column;
    padding: 16px;
    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    display: none;
  }
  
  .nav-menu.is-active {
    display: flex;
  }
  
  .nav-item {
    width: 100%;
    text-align: center;
    padding: 12px;
  }
}
</style>
