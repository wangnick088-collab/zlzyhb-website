<template>
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div class="sidebar-header">
        <router-link to="/" class="sidebar-logo">
          <span class="logo-icon">🌊</span>
          <span>管理后台</span>
        </router-link>
      </div>
      <nav class="sidebar-nav">
        <router-link to="/admin/dashboard" class="nav-item">
          <span class="nav-icon">📊</span>
          <span>仪表盘</span>
        </router-link>
        <router-link to="/admin/articles" class="nav-item">
          <span class="nav-icon">📝</span>
          <span>文章管理</span>
        </router-link>
        <router-link to="/admin/products" class="nav-item">
          <span class="nav-icon">📦</span>
          <span>产品管理</span>
        </router-link>
        <router-link to="/admin/cases" class="nav-item">
          <span class="nav-icon">🏆</span>
          <span>案例管理</span>
        </router-link>
        <router-link to="/admin/inquiries" class="nav-item">
          <span class="nav-icon">📋</span>
          <span>询价管理</span>
        </router-link>
        <router-link to="/admin/images" class="nav-item">
          <span class="nav-icon">🖼️</span>
          <span>图片库</span>
        </router-link>
        <router-link to="/admin/page-settings" class="nav-item">
          <span class="nav-icon">⚙️</span>
          <span>页面设置</span>
        </router-link>
        <router-link to="/admin/seo-settings" class="nav-item">
          <span class="nav-icon">🔍</span>
          <span>搜索优化</span>
        </router-link>
        <a href="/" class="nav-item" target="_blank">
          <span class="nav-icon">🌐</span>
          <span>查看网站</span>
        </a>
      </nav>
      <div class="sidebar-footer">
        <button @click="handleLogout" class="logout-btn">
          <span class="nav-icon">🚪</span>
          <span>退出登录</span>
        </button>
      </div>
    </aside>
    <div class="admin-main">
      <header class="admin-header">
        <h1 class="page-title">{{ pageTitle }}</h1>
        <div class="user-info">
          <span>{{ authStore.user?.username }}</span>
        </div>
      </header>
      <main class="admin-content">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const pageTitle = computed(() => {
  const titles = {
    Dashboard: '仪表盘',
    ArticleList: '文章管理',
    ArticleCreate: '创建文章',
    ArticleEdit: '编辑文章',
    ProductList: '产品管理',
    ProductCreate: '创建产品',
    ProductEdit: '编辑产品',
    CaseList: '案例管理',
    InquiryList: '询价管理',
    ImageLibrary: '图片库管理',
    PageSettings: '页面设置',
    SeoSettings: '搜索优化设置'
  }
  return titles[route.name] || '管理后台'
})

const handleLogout = async () => {
  await authStore.logout()
  router.push('/admin')
}
</script>

<style scoped>
.admin-layout {
  display: flex;
  min-height: 100vh;
}

.admin-sidebar {
  width: 240px;
  background: #1a237e;
  color: #fff;
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  padding: 20px;
  border-bottom: 1px solid rgba(255,255,255,0.1);
}

.sidebar-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  color: #fff;
  font-size: 18px;
  font-weight: 600;
}

.sidebar-logo .logo-icon {
  font-size: 24px;
}

.sidebar-nav {
  flex: 1;
  padding: 16px 0;
}

.nav-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 20px;
  color: rgba(255,255,255,0.7);
  transition: all 0.3s;
}

.nav-item:hover,
.nav-item.router-link-active {
  background: rgba(255,255,255,0.1);
  color: #fff;
}

.nav-icon {
  font-size: 18px;
}

.sidebar-footer {
  padding: 16px 20px;
  border-top: 1px solid rgba(255,255,255,0.1);
}

.logout-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  padding: 12px;
  background: rgba(244,67,54,0.2);
  border: none;
  border-radius: 6px;
  color: #fff;
  cursor: pointer;
  transition: background 0.3s;
}

.logout-btn:hover {
  background: rgba(244,67,54,0.4);
}

.admin-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #f5f5f5;
}

.admin-header {
  background: #fff;
  padding: 16px 24px;
  border-bottom: 1px solid #e0e0e0;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-title {
  font-size: 18px;
  color: #333;
}

.user-info {
  color: #666;
}

.admin-content {
  flex: 1;
  padding: 24px;
}
</style>
