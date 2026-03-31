<template>
  <article class="news-card" @click="handleClick">
    <div class="news-card__date">
      <span class="news-card__day">{{ day }}</span>
      <span class="news-card__month">{{ month }}月</span>
    </div>
    <div class="news-card__content">
      <h3 class="news-card__title">{{ news.title }}</h3>
      <p class="news-card__desc" v-if="news.description">
        {{ news.description }}
      </p>
      <div class="news-card__meta">
        <span class="news-card__category" v-if="news.category">
          {{ news.category }}
        </span>
        <span class="news-card__views" v-if="news.views">
          <i class="el-icon-view"></i>
          {{ news.views }}
        </span>
      </div>
    </div>
  </article>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'

const props = defineProps({
  news: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const date = computed(() => {
  return props.news.date ? new Date(props.news.date) : new Date()
})

const day = computed(() => date.value.getDate())
const month = computed(() => date.value.getMonth() + 1)

const handleClick = () => {
  router.push(`/news/${props.news.id}`)
}
</script>

<style scoped>
.news-card {
  display: flex;
  gap: var(--spacing-lg);
  padding: var(--spacing-lg);
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  cursor: pointer;
  transition: all var(--transition-normal);
}

.news-card:hover {
  transform: translateX(5px);
  box-shadow: var(--shadow-hover);
}

.news-card__date {
  flex-shrink: 0;
  width: 70px;
  height: 70px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--secondary-color), var(--primary-color));
  border-radius: var(--radius-md);
  color: var(--white);
}

.news-card__day {
  font-size: var(--font-size-2xl);
  font-weight: 700;
  line-height: 1;
}

.news-card__month {
  font-size: var(--font-size-xs);
  opacity: 0.8;
}

.news-card__content {
  flex: 1;
  min-width: 0;
}

.news-card__title {
  font-size: var(--font-size-md);
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: var(--spacing-sm);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color var(--transition-fast);
}

.news-card:hover .news-card__title {
  color: var(--secondary-color);
}

.news-card__desc {
  font-size: var(--font-size-sm);
  color: var(--text-light);
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  margin-bottom: var(--spacing-sm);
}

.news-card__meta {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  font-size: var(--font-size-xs);
  color: var(--text-light);
}

.news-card__category {
  padding: 2px var(--spacing-sm);
  background: var(--bg-color);
  border-radius: var(--radius-sm);
}

.news-card__views {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
}

@media (max-width: 768px) {
  .news-card {
    flex-direction: column;
    gap: var(--spacing-md);
  }

  .news-card__date {
    width: 50px;
    height: 50px;
  }

  .news-card__day {
    font-size: var(--font-size-lg);
  }
}
</style>
