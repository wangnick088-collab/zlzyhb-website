<template>
  <article class="advantage-card">
    <div class="advantage-card__icon">
      <i :class="advantage.icon"></i>
    </div>
    <h3 class="advantage-card__title">{{ advantage.title }}</h3>
    <p class="advantage-card__desc">{{ advantage.description }}</p>
  </article>
</template>

<script setup>
defineProps({
  advantage: {
    type: Object,
    required: true
  }
})
</script>

<style scoped>
.advantage-card {
  text-align: center;
  padding: var(--spacing-xl);
  background: var(--bg-color);
  border-radius: var(--radius-lg);
  transition: all var(--transition-normal);
}

.advantage-card:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow);
}

.advantage-card__icon {
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--white);
  border-radius: 50%;
  margin: 0 auto var(--spacing-lg);
  box-shadow: var(--shadow);
}

.advantage-card__icon i {
  font-size: 36px;
  color: var(--secondary-color);
}

.advantage-card__title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: var(--spacing-sm);
}

.advantage-card__desc {
  font-size: var(--font-size-sm);
  color: var(--text-light);
  line-height: 1.6;
}

@media (max-width: 768px) {
  .advantage-card {
    padding: var(--spacing-lg);
  }

  .advantage-card__icon {
    width: 60px;
    height: 60px;
  }

  .advantage-card__icon i {
    font-size: 28px;
  }
}
</style>
