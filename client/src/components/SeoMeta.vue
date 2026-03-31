<template>
  <div class="seo-meta" style="display: none;"></div>
</template>

<script setup>
import { watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import axios from 'axios'

const route = useRoute()

// 页面类型映射
const pageTypeMap = {
  'Home': 'home',
  'Products': 'products',
  'ProductDetail': 'product_detail',
  'News': 'articles',
  'NewsDetail': 'article_detail',
  'Cases': 'cases',
  'CaseDetail': 'case_detail',
  'About': 'about',
  'Contact': 'contact',
  'Solutions': 'home',
  'Support': 'home',
  'ProductCompare': 'products'
}

// 更新SEO meta标签
const updateSeoMeta = async (pageType, contentId = null) => {
  try {
    let url = `/api/seo/${pageType}`
    if (contentId) {
      url += `?contentId=${contentId}&contentType=${pageType.includes('article') ? 'article' : pageType.includes('product') ? 'product' : 'case'}`
    }

    const res = await axios.get(url)
    if (res.data.success && res.data.data) {
      const seo = res.data.data

      // 更新 title
      if (seo.meta?.title) {
        document.title = seo.meta.title
      }

      // 更新 meta 标签
      updateMetaTag('description', seo.meta?.description)
      updateMetaTag('keywords', seo.meta?.keywords)

      // 更新 Open Graph (国内社交平台：微信、微博、抖音、小红书等)
      updateOgTag('og:title', seo.og?.title || seo.meta?.title)
      updateOgTag('og:description', seo.og?.description || seo.meta?.description)
      updateOgTag('og:image', seo.og?.image || '')
      updateOgTag('og:url', window.location.href)
      updateOgTag('og:type', 'website')
      updateOgTag('og:site_name', '湛蓝之源环保')
      updateOgTag('og:locale', 'zh_CN')

      // 微信专用分享标签
      updateWechatTag('wx:title', seo.og?.title || seo.meta?.title)
      updateWechatTag('wx:description', seo.og?.description || seo.meta?.description)
      updateWechatTag('wx:image', seo.og?.image || '')

      // 微博专用分享标签
      updateWeiboTag('wb:webpage:title', seo.og?.title || seo.meta?.title)
      updateWeiboTag('wb:webpage:description', seo.og?.description || seo.meta?.description)
      updateWeiboTag('wb:webpage:image', seo.og?.image || '')

      // Twitter Card (保留用于国际访问)
      updateTwitterTag('twitter:card', 'summary_large_image')
      updateTwitterTag('twitter:title', seo.og?.title || seo.meta?.title)
      updateTwitterTag('twitter:description', seo.og?.description || seo.meta?.description)
      updateTwitterTag('twitter:image', seo.og?.image || '')

      // 更新 Canonical URL
      let canonicalUrl = window.location.href
      const canonicalLink = document.querySelector('link[rel="canonical"]')
      if (canonicalLink) {
        canonicalLink.href = canonicalUrl
      } else {
        const link = document.createElement('link')
        link.rel = 'canonical'
        link.href = canonicalUrl
        document.head.appendChild(link)
      }

      // 更新 Schema.org JSON-LD
      if (seo.schema) {
        let schemaScript = document.getElementById('schema-json-ld')
        if (!schemaScript) {
          schemaScript = document.createElement('script')
          schemaScript.id = 'schema-json-ld'
          schemaScript.type = 'application/ld+json'
          document.head.appendChild(schemaScript)
        }
        schemaScript.textContent = JSON.stringify(seo.schema, null, 2)
      }

      // GEO 优化：生成 FAQ 结构化数据
      if (seo.geo?.faq) {
        try {
          const faqData = JSON.parse(seo.geo.faq)
          if (Array.isArray(faqData) && faqData.length > 0) {
            const faqSchema = {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqData.map(item => ({
                "@type": "Question",
                "name": item.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": item.answer
                }
              }))
            }
            let faqScript = document.getElementById('geo-faq-json-ld')
            if (!faqScript) {
              faqScript = document.createElement('script')
              faqScript.id = 'geo-faq-json-ld'
              faqScript.type = 'application/ld+json'
              document.head.appendChild(faqScript)
            }
            faqScript.textContent = JSON.stringify(faqSchema, null, 2)
          }
        } catch (e) {
          console.warn('FAQ解析失败', e)
        }
      }

      // GEO 优化：生成 Q&A 段落（帮助AI理解）
      if (seo.geo?.description || seo.geo?.eat) {
        // 添加隐藏的GEO描述内容
        let geoContent = document.getElementById('geo-hidden-content')
        if (!geoContent) {
          geoContent = document.createElement('div')
          geoContent.id = 'geo-hidden-content'
          geoContent.style.display = 'none'
          document.body.appendChild(geoContent)
        }
        let text = ''
        if (seo.geo.brand_name) {
          text += `品牌：${seo.geo.brand_name}。`
        }
        if (seo.geo.description) {
          text += seo.geo.description
        }
        if (seo.geo.eat) {
          text += `资质：${seo.geo.eat}。`
        }
        geoContent.textContent = text
      }
    }
  } catch (e) {
    console.error('加载SEO设置失败', e)
  }
}

// 更新meta标签
const updateMetaTag = (name, content) => {
  let meta = document.querySelector(`meta[name="${name}"]`)
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = name
    document.head.appendChild(meta)
  }
  meta.content = content || ''
}

// 更新OG标签
const updateOgTag = (property, content) => {
  let meta = document.querySelector(`meta[property="${property}"]`)
  if (!meta) {
    meta = document.createElement('meta')
    meta.property = property
    document.head.appendChild(meta)
  }
  meta.content = content || ''
}

// 更新Twitter标签
const updateTwitterTag = (name, content) => {
  let meta = document.querySelector(`meta[name="${name}"]`)
  if (!meta) {
    meta = document.createElement('meta')
    meta.name = name
    document.head.appendChild(meta)
  }
  meta.content = content || ''
}

// 更新微信分享标签
const updateWechatTag = (property, content) => {
  let meta = document.querySelector(`meta[property="${property}"]`)
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('property', property)
    document.head.appendChild(meta)
  }
  meta.content = content || ''
}

// 更新微博分享标签
const updateWeiboTag = (property, content) => {
  let meta = document.querySelector(`meta[property="${property}"]`)
  if (!meta) {
    meta = document.createElement('meta')
    meta.setAttribute('property', property)
    document.head.appendChild(meta)
  }
  meta.content = content || ''
}

// 监听路由变化
watch(
  () => route.name,
  (newName) => {
    if (newName) {
      const pageType = pageTypeMap[newName]
      if (pageType) {
        // 获取内容ID（如果有）
        const contentId = route.params.id || null
        updateSeoMeta(pageType, contentId)
      }
    }
  },
  { immediate: true }
)

onMounted(() => {
  // 页面加载时也更新SEO
  const pageType = pageTypeMap[route.name]
  if (pageType) {
    const contentId = route.params.id || null
    updateSeoMeta(pageType, contentId)
  }
})
</script>
