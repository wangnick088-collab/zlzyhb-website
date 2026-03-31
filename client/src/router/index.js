import { createRouter, createWebHistory } from 'vue-router'
import Layout from '@/components/layout/Layout.vue'

const routes = [
  {
    path: '/',
    component: Layout,
    children: [
      { path: '', name: 'Home', component: () => import('@/views/Home.vue') },
      { path: 'products', name: 'Products', component: () => import('@/views/Products.vue') },
      { path: 'products/compare', name: 'ProductCompare', component: () => import('@/views/ProductCompare.vue') },
      { path: 'products/:id', name: 'ProductDetail', component: () => import('@/views/ProductDetail.vue') },
      { path: 'news', name: 'News', component: () => import('@/views/News.vue') },
      { path: 'news/:id', name: 'NewsDetail', component: () => import('@/views/NewsDetail.vue') },
      { path: 'cases', name: 'Cases', component: () => import('@/views/Cases.vue') },
      { path: 'cases/:id', name: 'CaseDetail', component: () => import('@/views/CaseDetail.vue') },
      { path: 'about', name: 'About', component: () => import('@/views/About.vue') },
      { path: 'solutions', name: 'Solutions', component: () => import('@/views/Solutions.vue') },
      { path: 'support', name: 'Support', component: () => import('@/views/Support.vue') },
      { path: 'contact', name: 'Contact', component: () => import('@/views/Contact.vue') }
    ]
  },
  {
    path: '/admin/login',
    component: () => import('@/views/admin/Login.vue')
  },
  {
    path: '/admin',
    component: () => import('@/components/layout/AdminLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { path: 'dashboard', name: 'Dashboard', component: () => import('@/views/admin/Dashboard.vue') },
      { path: 'articles', name: 'ArticleList', component: () => import('@/views/admin/ArticleList.vue') },
      { path: 'articles/create', name: 'ArticleCreate', component: () => import('@/views/admin/ArticleEditor.vue') },
      { path: 'articles/:id/edit', name: 'ArticleEdit', component: () => import('@/views/admin/ArticleEditor.vue') },
      { path: 'products', name: 'ProductList', component: () => import('@/views/admin/ProductList.vue') },
      { path: 'products/create', name: 'ProductCreate', component: () => import('@/views/admin/ProductEditor.vue') },
      { path: 'products/:id/edit', name: 'ProductEdit', component: () => import('@/views/admin/ProductEditor.vue') },
      { path: 'cases', name: 'CaseList', component: () => import('@/views/admin/CaseList.vue') },
      { path: 'inquiries', name: 'InquiryList', component: () => import('@/views/admin/InquiryList.vue') },
      { path: 'images', name: 'ImageLibrary', component: () => import('@/views/admin/ImageLibrary.vue') },
      { path: 'page-settings', name: 'PageSettings', component: () => import('@/views/admin/PageSettings.vue') },
      { path: 'seo-settings', name: 'SeoSettings', component: () => import('@/views/admin/SeoSettings.vue') }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// 路由守卫
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.meta.requiresAuth && !token) {
    next('/admin/login')
  } else {
    next()
  }
})

export default router
