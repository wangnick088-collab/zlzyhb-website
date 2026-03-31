<template>
  <section class="stats" ref="statsRef">
    <div class="container">
      <div class="stats__grid">
        <div
          v-for="(stat, index) in stats"
          :key="stat.id"
          class="stats__item"
          :class="{ 'is-visible': isVisible }"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="stats__icon">
            <i :class="stat.icon"></i>
          </div>
          <div class="stats__content">
            <div class="stats__value">
              <span class="stats__number">{{ isVisible ? animatedValues[index] : 0 }}</span>
              <span class="stats__unit">{{ stat.unit }}</span>
            </div>
            <div class="stats__label">{{ stat.label }}</div>
            <div class="stats__desc">{{ stat.description }}</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, onMounted, onUnmounted, watch } from 'vue'

const stats = [
  {
    id: 1,
    icon: 'el-icon-office-building',
    value: 200,
    unit: '+',
    label: '服务村庄',
    description: '覆盖全国多个省份的农村地区'
  },
  {
    id: 2,
    icon: 'el-icon-data-line',
    value: 98,
    unit: '%',
    label: '设备运行率',
    description: '稳定可靠的长期运行保障'
  },
  {
    id: 3,
    icon: 'el-icon-time',
    value: 60,
    unit: '天',
    label: '免维护周期',
    description: '超长免维护，降低运营成本'
  },
  {
    id: 4,
    icon: 'el-icon-bell',
    value: 24,
    unit: 'h',
    label: '快速响应',
    description: '全天候技术支持与售后服务'
  }
]

const statsRef = ref(null)
const isVisible = ref(false)
const animatedValues = reactive(stats.map(() => 0))

let observer = null

const animateValue = (index, start, end, duration) => {
  const startTime = performance.now()
  const animate = (currentTime) => {
    const elapsed = currentTime - startTime
    const progress = Math.min(elapsed / duration, 1)
    // 使用缓动函数
    const easeOutQuart = 1 - Math.pow(1 - progress, 4)
    animatedValues[index] = Math.round(start + (end - start) * easeOutQuart)
    
    if (progress < 1) {
      requestAnimationFrame(animate)
    }
  }
  requestAnimationFrame(animate)
}

const startAnimation = () => {
  if (!isVisible.value) {
    isVisible.value = true
    stats.forEach((stat, index) => {
      setTimeout(() => {
        animateValue(index, 0, stat.value, 2000)
      }, index * 150)
    })
  }
}

onMounted(() => {
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startAnimation()
        }
      })
    },
    {
      threshold: 0.3
    }
  )
  
  if (statsRef.value) {
    observer.observe(statsRef.value)
  }
})

onUnmounted(() => {
  if (observer) {
    observer.disconnect()
  }
})
</script>

<style scoped>
.stats {
  background: var(--white);
  padding: var(--spacing-3xl) 0;
  margin-top: calc(-1 * var(--spacing-3xl));
  position: relative;
  z-index: 10;
}

.stats__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-xl);
}

.stats__item {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-md);
  padding: var(--spacing-xl);
  background: var(--white);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  transition: all var(--transition-normal);
  opacity: 0;
  transform: translateY(20px);
}

.stats__item.is-visible {
  animation: slideUp 0.6s ease forwards;
}

@keyframes slideUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stats__item:hover {
  transform: translateY(-5px);
  box-shadow: var(--shadow-hover);
}

.stats__icon {
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--secondary-color), var(--primary-color));
  border-radius: var(--radius-lg);
  flex-shrink: 0;
}

.stats__icon i {
  font-size: 28px;
  color: var(--white);
}

.stats__content {
  flex: 1;
}

.stats__value {
  display: flex;
  align-items: baseline;
  gap: var(--spacing-xs);
  margin-bottom: var(--spacing-xs);
}

.stats__number {
  font-size: var(--font-size-4xl);
  font-weight: 700;
  color: var(--primary-color);
  line-height: 1;
}

.stats__unit {
  font-size: var(--font-size-xl);
  font-weight: 600;
  color: var(--accent-color);
}

.stats__label {
  font-size: var(--font-size-md);
  font-weight: 600;
  color: var(--text-color);
  margin-bottom: var(--spacing-xs);
}

.stats__desc {
  font-size: var(--font-size-sm);
  color: var(--text-light);
}

/* 响应式 */
@media (max-width: 1024px) {
  .stats__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .stats {
    padding: var(--spacing-2xl) 0;
  }

  .stats__grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-md);
  }

  .stats__item {
    padding: var(--spacing-lg);
  }

  .stats__icon {
    width: 50px;
    height: 50px;
  }

  .stats__icon i {
    font-size: 24px;
  }

  .stats__number {
    font-size: var(--font-size-3xl);
  }
}
</style>
