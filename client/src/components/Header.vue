<template>
  <header class="header" :class="{ 'header--scrolled': isScrolled }">
    <div class="header__container container">
      <!-- Logo -->
      <div class="header__logo" @click="$router.push('/')">
        <img src="@/assets/images/logo.png" alt="湛蓝之源" class="header__logo-img" @error="handleImageError" />
        <div class="header__logo-text">
          <span class="header__logo-title">湛蓝之源</span>
          <span class="header__logo-subtitle">智慧水务监测专家</span>
        </div>
      </div>

      <!-- 导航菜单 -->
      <nav class="header__nav" :class="{ 'header__nav--open': isMobileMenuOpen }">
        <el-menu
          :default-active="activeMenu"
          mode="horizontal"
          :ellipsis="false"
          @select="handleMenuSelect"
        >
          <el-menu-item index="/">首页</el-menu-item>
          <el-menu-item index="/products">产品中心</el-menu-item>
          <el-menu-item index="/news">新闻中心</el-menu-item>
          <el-menu-item index="/cases">成功案例</el-menu-item>
          <el-menu-item index="/solutions">解决方案</el-menu-item>
          <el-menu-item index="/support">技术支持</el-menu-item>
          <el-menu-item index="/about">关于我们</el-menu-item>
        </el-menu>
      </nav>

      <!-- 联系方式 -->
      <div class="header__contact">
        <div class="header__contact-phone">
          <i class="el-icon-phone"></i>
          <span class="header__contact-text">400-888-8888</span>
        </div>
        <el-button type="primary" size="default" @click="handleContact">
          立即咨询
        </el-button>
      </div>

      <!-- 移动端菜单按钮 -->
      <button
        class="header__mobile-toggle"
        @click="toggleMobileMenu"
        :aria-label="isMobileMenuOpen ? '关闭菜单' : '打开菜单'"
      >
        <span class="header__mobile-toggle-line" :class="{ 'is-open': isMobileMenuOpen }"></span>
        <span class="header__mobile-toggle-line" :class="{ 'is-open': isMobileMenuOpen }"></span>
        <span class="header__mobile-toggle-line" :class="{ 'is-open': isMobileMenuOpen }"></span>
      </button>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const activeMenu = computed(() => {
  const path = route.path
  if (path === '/') return '/'
  return '/' + path.split('/')[1]
})

const handleScroll = () => {
  isScrolled.value = window.scrollY > 50
}

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const handleMenuSelect = (index) => {
  router.push(index)
  isMobileMenuOpen.value = false
}

const handleContact = () => {
  router.push('/contact')
}

const handleImageError = (e) => {
  e.target.style.display = 'none'
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  height: var(--header-height);
  background: transparent;
  transition: all var(--transition-normal);
}

.header--scrolled {
  background: var(--white);
  box-shadow: var(--shadow);
}

.header__container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
}

/* Logo */
.header__logo {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  cursor: pointer;
}

.header__logo-img {
  width: 40px;
  height: 40px;
  object-fit: contain;
}

.header__logo-text {
  display: flex;
  flex-direction: column;
}

.header__logo-title {
  font-size: var(--font-size-lg);
  font-weight: 700;
  color: var(--primary-color);
  line-height: 1.2;
}

.header--scrolled .header__logo-title {
  color: var(--primary-color);
}

.header:not(.header--scrolled) .header__logo-title {
  color: var(--white);
}

.header__logo-subtitle {
  font-size: var(--font-size-xs);
  color: var(--text-light);
  line-height: 1.2;
}

.header--scrolled .header__logo-subtitle {
  color: var(--text-light);
}

.header:not(.header--scrolled) .header__logo-subtitle {
  color: rgba(255, 255, 255, 0.8);
}

/* 导航菜单 */
.header__nav {
  flex: 1;
  display: flex;
  justify-content: center;
}

.header__nav :deep(.el-menu) {
  display: flex;
  gap: var(--spacing-xs);
}

.header__nav :deep(.el-menu-item) {
  padding: 0 var(--spacing-md);
  height: 50px;
  line-height: 50px;
  font-size: var(--font-size-md);
  color: var(--text-color);
  border-bottom: none;
}

.header:not(.header--scrolled) .header__nav :deep(.el-menu-item) {
  color: var(--white);
}

.header__nav :deep(.el-menu-item:hover),
.header__nav :deep(.el-menu-item.is-active) {
  border-bottom: 2px solid var(--primary-color);
}

/* 联系方式 */
.header__contact {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.header__contact-phone {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--font-size-md);
  font-weight: 600;
}

.header--scrolled .header__contact-phone {
  color: var(--primary-color);
}

.header:not(.header--scrolled) .header__contact-phone {
  color: var(--white);
}

.header__contact-text {
  white-space: nowrap;
}

/* 移动端菜单按钮 */
.header__mobile-toggle {
  display: none;
  flex-direction: column;
  justify-content: space-between;
  width: 24px;
  height: 18px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
}

.header__mobile-toggle-line {
  width: 100%;
  height: 2px;
  background-color: var(--white);
  border-radius: 2px;
  transition: all var(--transition-fast);
}

.header--scrolled .header__mobile-toggle-line {
  background-color: var(--primary-color);
}

.header__mobile-toggle-line.is-open:nth-child(1) {
  transform: translateY(8px) rotate(45deg);
}

.header__mobile-toggle-line.is-open:nth-child(2) {
  opacity: 0;
}

.header__mobile-toggle-line.is-open:nth-child(3) {
  transform: translateY(-8px) rotate(-45deg);
}

/* 响应式 */
@media (max-width: 1024px) {
  .header__contact-phone span {
    display: none;
  }
}

@media (max-width: 768px) {
  .header__nav {
    position: fixed;
    top: var(--header-height);
    left: 0;
    right: 0;
    background: var(--white);
    padding: var(--spacing-md);
    box-shadow: var(--shadow);
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: all var(--transition-normal);
  }

  .header__nav--open {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }

  .header__nav :deep(.el-menu) {
    flex-direction: column;
    gap: 0;
  }

  .header__nav :deep(.el-menu-item) {
    height: 50px;
    line-height: 50px;
    border-bottom: 1px solid var(--border-color);
    color: var(--text-color);
  }

  .header__nav :deep(.el-menu-item:hover),
  .header__nav :deep(.el-menu-item.is-active) {
    border-bottom: none;
    background: var(--bg-color);
  }

  .header__contact {
    display: none;
  }

  .header__mobile-toggle {
    display: flex;
  }
}
</style>
