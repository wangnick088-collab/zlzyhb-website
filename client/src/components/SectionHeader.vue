<template>
  <div class="section-header" :class="{ 'text-center': center }">
    <div class="section-header__icon" v-if="icon">
      <i :class="icon"></i>
    </div>
    <h2 class="section-header__title">{{ title }}</h2>
    <p class="section-header__subtitle" v-if="subtitle">{{ subtitle }}</p>
    <div class="section-header__line"></div>
  </div>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: ''
  },
  center: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.section-header {
  margin-bottom: var(--spacing-2xl);
}

.text-center {
  text-align: center;
}

.section-header__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, var(--secondary-color), var(--primary-color));
  border-radius: 50%;
  margin-bottom: var(--spacing-md);
}

.section-header__icon i {
  font-size: 28px;
  color: var(--white);
}

.text-center .section-header__icon {
  margin-left: auto;
  margin-right: auto;
}

.section-header__title {
  font-size: var(--font-size-3xl);
  font-weight: 700;
  color: var(--text-color);
  margin-bottom: var(--spacing-sm);
}

.section-header__subtitle {
  font-size: var(--font-size-md);
  color: var(--text-light);
  max-width: 600px;
}

.text-center .section-header__subtitle {
  margin-left: auto;
  margin-right: auto;
}

.section-header__line {
  width: 60px;
  height: 3px;
  background: var(--accent-color);
  border-radius: var(--radius-full);
  margin-top: var(--spacing-md);
}

.text-center .section-header__line {
  margin-left: auto;
  margin-right: auto;
}

@media (max-width: 768px) {
  .section-header__title {
    font-size: var(--font-size-2xl);
  }

  .section-header__icon {
    width: 50px;
    height: 50px;
  }

  .section-header__icon i {
    font-size: 24px;
  }
}
</style>
