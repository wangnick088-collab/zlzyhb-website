<template>
  <article class="product-card" @click="handleClick">
    <!-- 封面图 -->
    <div class="product-card__image">
      <img :src="product.image" :alt="product.name" @error="handleImageError" />
      <!-- 标签 -->
      <div v-if="product.tag" class="product-card__tag" :class="`product-card__tag--${product.tagType || 'default'}`">
        {{ product.tag }}
      </div>
      <!-- 悬浮遮罩 -->
      <div class="product-card__overlay">
        <i class="el-icon-view"></i>
        <span>查看详情</span>
      </div>
    </div>

    <!-- 内容 -->
    <div class="product-card__content">
      <!-- 产品名称 -->
      <h3 class="product-card__name">{{ product.name }}</h3>

      <!-- 型号 -->
      <div class="product-card__meta">
        <span class="product-card__model">
          <i class="el-icon-document"></i>
          {{ product.model }}
        </span>
        <span class="product-card__category">{{ product.category }}</span>
      </div>

      <!-- 参数 -->
      <div class="product-card__params">
        <div v-for="param in product.params" :key="param.label" class="product-card__param">
          <span class="product-card__param-label">{{ param.label }}:</span>
          <span class="product-card__param-value">{{ param.value }}</span>
        </div>
      </div>

      <!-- 价格和按钮 -->
      <div class="product-card__footer">
        <div class="product-card__price" v-if="product.price">
          <span class="product-card__price-value">¥{{ product.price }}</span>
          <span class="product-card__price-unit">/台</span>
        </div>
        <el-button type="primary" size="small" @click.stop="handleDetail">
          查看详情
        </el-button>
      </div>
    </div>
  </article>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  product: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const handleClick = () => {
  router.push(`/products/${props.product.id}`)
}

const handleDetail = () => {
  router.push(`/products/${props.product.id}`)
}

const handleImageError = (e) => {
  e.target.src = '/placeholder-product.png'
}
</script>

<style scoped>
.product-card {
  background: var(--white);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: all var(--transition-normal);
  cursor: pointer;
}

.product-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-hover);
}

/* 图片区域 */
.product-card__image {
  position: relative;
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: var(--bg-color);
}

.product-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-normal);
}

.product-card:hover .product-card__image img {
  transform: scale(1.1);
}

/* 标签 */
.product-card__tag {
  position: absolute;
  top: var(--spacing-sm);
  left: var(--spacing-sm);
  padding: var(--spacing-xs) var(--spacing-sm);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  font-weight: 600;
  color: var(--white);
}

.product-card__tag--default {
  background: var(--accent-color);
}

.product-card__tag--hot {
  background: #e53e3e;
}

.product-card__tag--new {
  background: var(--secondary-color);
}

.product-card__tag--recommend {
  background: #dd6b20;
}

/* 悬浮遮罩 */
.product-card__overlay {
  position: absolute;
  inset: 0;
  background: rgba(26, 54, 93, 0.8);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  opacity: 0;
  transition: opacity var(--transition-normal);
}

.product-card:hover .product-card__overlay {
  opacity: 1;
}

.product-card__overlay i {
  font-size: 36px;
  color: var(--white);
}

.product-card__overlay span {
  font-size: var(--font-size-md);
  color: var(--white);
}

/* 内容区域 */
.product-card__content {
  padding: var(--spacing-lg);
}

.product-card__name {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: var(--spacing-sm);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-card__meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
}

.product-card__model {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--font-size-sm);
  color: var(--text-light);
}

.product-card__category {
  padding: 2px var(--spacing-sm);
  background: var(--bg-color);
  border-radius: var(--radius-sm);
  font-size: var(--font-size-xs);
  color: var(--text-light);
}

/* 参数 */
.product-card__params {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--spacing-xs);
  padding: var(--spacing-sm);
  background: var(--bg-color);
  border-radius: var(--radius-md);
  margin-bottom: var(--spacing-md);
}

.product-card__param {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--font-size-xs);
}

.product-card__param-label {
  color: var(--text-light);
}

.product-card__param-value {
  color: var(--text-color);
  font-weight: 500;
}

/* 底部 */
.product-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.product-card__price {
  display: flex;
  align-items: baseline;
}

.product-card__price-value {
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--accent-color);
}

.product-card__price-unit {
  font-size: var(--font-size-sm);
  color: var(--text-light);
  margin-left: 2px;
}

/* 响应式 */
@media (max-width: 768px) {
  .product-card__image {
    height: 160px;
  }

  .product-card__content {
    padding: var(--spacing-md);
  }

  .product-card__name {
    font-size: var(--font-size-md);
  }

  .product-card__params {
    grid-template-columns: 1fr;
  }
}
</style>
