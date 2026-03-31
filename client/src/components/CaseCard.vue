<template>
  <article class="case-card" @click="handleClick">
    <!-- 封面图 -->
    <div class="case-card__image">
      <img :src="caseData.image" :alt="caseData.title" @error="handleImageError" />
      <!-- 位置标签 -->
      <div class="case-card__location">
        <i class="el-icon-location-information"></i>
        <span>{{ caseData.location }}</span>
      </div>
    </div>

    <!-- 内容 -->
    <div class="case-card__content">
      <!-- 标题 -->
      <h3 class="case-card__title">{{ caseData.title }}</h3>

      <!-- 项目规模 -->
      <div class="case-card__scale">
        <div class="case-card__scale-item">
          <i class="el-icon-office-building"></i>
          <span>{{ caseData.villageCount }}个村庄</span>
        </div>
        <div class="case-card__scale-item">
          <i class="el-icon-s-grid"></i>
          <span>{{ caseData.deviceCount }}台设备</span>
        </div>
      </div>

      <!-- 效果数据 -->
      <div class="case-card__effects" v-if="caseData.effects && caseData.effects.length">
        <div
          v-for="effect in caseData.effects"
          :key="effect.label"
          class="case-card__effect"
        >
          <span class="case-card__effect-value">{{ effect.value }}</span>
          <span class="case-card__effect-label">{{ effect.label }}</span>
        </div>
      </div>

      <!-- 简介 -->
      <p class="case-card__desc" v-if="caseData.description">
        {{ caseData.description }}
      </p>

      <!-- 查看更多 -->
      <div class="case-card__more">
        <span>查看详情</span>
        <i class="el-icon-arrow-right"></i>
      </div>
    </div>
  </article>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  caseData: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const handleClick = () => {
  router.push(`/cases/${props.caseData.id}`)
}

const handleImageError = (e) => {
  e.target.src = '/placeholder-case.png'
}
</script>

<style scoped>
.case-card {
  background: var(--white);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: var(--shadow);
  transition: all var(--transition-normal);
  cursor: pointer;
}

.case-card:hover {
  transform: translateY(-8px);
  box-shadow: var(--shadow-hover);
}

/* 图片区域 */
.case-card__image {
  position: relative;
  width: 100%;
  height: 220px;
  overflow: hidden;
}

.case-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform var(--transition-normal);
}

.case-card:hover .case-card__image img {
  transform: scale(1.1);
}

/* 位置标签 */
.case-card__location {
  position: absolute;
  bottom: var(--spacing-sm);
  left: var(--spacing-sm);
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-sm);
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(10px);
  border-radius: var(--radius-sm);
  color: var(--white);
  font-size: var(--font-size-sm);
}

.case-card__location i {
  color: var(--accent-color);
}

/* 内容区域 */
.case-card__content {
  padding: var(--spacing-lg);
}

.case-card__title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: var(--spacing-md);
  line-height: 1.4;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* 项目规模 */
.case-card__scale {
  display: flex;
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-md);
  padding-bottom: var(--spacing-md);
  border-bottom: 1px solid var(--border-color);
}

.case-card__scale-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  font-size: var(--font-size-sm);
  color: var(--text-light);
}

.case-card__scale-item i {
  color: var(--secondary-color);
}

/* 效果数据 */
.case-card__effects {
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-md);
  padding: var(--spacing-sm);
  background: linear-gradient(135deg, rgba(56, 161, 105, 0.1), rgba(49, 130, 206, 0.1));
  border-radius: var(--radius-md);
}

.case-card__effect {
  flex: 1;
  text-align: center;
}

.case-card__effect-value {
  display: block;
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--accent-color);
  line-height: 1.2;
}

.case-card__effect-label {
  display: block;
  font-size: var(--font-size-xs);
  color: var(--text-light);
  margin-top: 2px;
}

/* 简介 */
.case-card__desc {
  font-size: var(--font-size-sm);
  color: var(--text-light);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: var(--spacing-md);
}

/* 查看更多 */
.case-card__more {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm);
  background: var(--bg-color);
  border-radius: var(--radius-md);
  color: var(--secondary-color);
  font-size: var(--font-size-sm);
  font-weight: 500;
  transition: all var(--transition-fast);
}

.case-card:hover .case-card__more {
  background: var(--secondary-color);
  color: var(--white);
}

/* 响应式 */
@media (max-width: 768px) {
  .case-card__image {
    height: 180px;
  }

  .case-card__content {
    padding: var(--spacing-md);
  }

  .case-card__title {
    font-size: var(--font-size-md);
  }

  .case-card__effects {
    flex-wrap: wrap;
  }

  .case-card__effect {
    min-width: 50%;
  }
}
</style>
