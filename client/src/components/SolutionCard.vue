<template>
  <article class="solution-card" @click="handleClick">
    <div class="solution-card__icon">
      <i :class="solution.icon"></i>
    </div>
    <h3 class="solution-card__title">{{ solution.title }}</h3>
    <p class="solution-card__desc">{{ solution.description }}</p>
    <ul class="solution-card__features">
      <li v-for="feature in solution.features" :key="feature">
        <i class="el-icon-check"></i>
        <span>{{ feature }}</span>
      </li>
    </ul>
    <div class="solution-card__arrow">
      <i class="el-icon-arrow-right"></i>
    </div>
  </article>
</template>

<script setup>
import { useRouter } from 'vue-router'

const props = defineProps({
  solution: {
    type: Object,
    required: true
  }
})

const router = useRouter()

const handleClick = () => {
  router.push(`/solutions/${props.solution.id}`)
}
</script>

<style scoped>
.solution-card {
  background: var(--white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow);
  transition: all var(--transition-normal);
  cursor: pointer;
  position: relative;
  overflow: hidden;
}

.solution-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, var(--secondary-color), var(--accent-color));
  transform: scaleX(0);
  transform-origin: left;
  transition: transform var(--transition-normal);
}

.solution-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
}

.solution-card:hover::before {
  transform: scaleX(1);
}

.solution-card__icon {
  width: 70px;
  height: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, rgba(49, 130, 206, 0.1), rgba(56, 161, 105, 0.1));
  border-radius: var(--radius-lg);
  margin-bottom: var(--spacing-lg);
}

.solution-card__icon i {
  font-size: 32px;
  color: var(--secondary-color);
}

.solution-card__title {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: var(--spacing-sm);
}

.solution-card__desc {
  font-size: var(--font-size-sm);
  color: var(--text-light);
  line-height: 1.6;
  margin-bottom: var(--spacing-lg);
}

.solution-card__features {
  list-style: none;
}

.solution-card__features li {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
  padding: var(--spacing-xs) 0;
  font-size: var(--font-size-sm);
  color: var(--text-color);
}

.solution-card__features li i {
  color: var(--accent-color);
}

.solution-card__arrow {
  position: absolute;
  bottom: var(--spacing-lg);
  right: var(--spacing-lg);
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-color);
  border-radius: 50%;
  color: var(--secondary-color);
  transition: all var(--transition-fast);
}

.solution-card:hover .solution-card__arrow {
  background: var(--secondary-color);
  color: var(--white);
  transform: translateX(5px);
}

@media (max-width: 768px) {
  .solution-card {
    padding: var(--spacing-lg);
  }

  .solution-card__icon {
    width: 60px;
    height: 60px;
  }

  .solution-card__icon i {
    font-size: 28px;
  }
}
</style>
