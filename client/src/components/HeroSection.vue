<template>
  <section class="hero">
    <!-- 背景动画 -->
    <div class="hero__bg">
      <div class="hero__wave hero__wave--1"></div>
      <div class="hero__wave hero__wave--2"></div>
      <div class="hero__wave hero__wave--3"></div>
    </div>

    <div class="hero__content container">
      <div class="hero__text">
        <!-- 标签 -->
        <div class="hero__badge">
          <i class="el-icon-lightning"></i>
          <span>智慧水务 · 精准监测</span>
        </div>

        <!-- 主标题 -->
        <h1 class="hero__title">
          专业农村污水监测设备
        </h1>

        <!-- 副标题 -->
        <p class="hero__subtitle">
          让每一滴农村污水都被精准监测<br />
          助力美丽乡村建设，守护绿水青山
        </p>

        <!-- CTA按钮 -->
        <div class="hero__actions">
          <el-button type="primary" size="large" @click="handleViewProducts">
            <i class="el-icon-view"></i>
            查看产品
          </el-button>
          <el-button size="large" @click="handleConsult">
            <i class="el-icon-chat-line-round"></i>
            立即咨询
          </el-button>
        </div>

        <!-- 特色标签 -->
        <div class="hero__features">
          <div class="hero__feature">
            <i class="el-icon-time"></i>
            <span>60天免维护</span>
          </div>
          <div class="hero__feature">
            <i class="el-icon-data-line"></i>
            <span>实时数据</span>
          </div>
          <div class="hero__feature">
            <i class="el-icon-cloudy"></i>
            <span>云端监控</span>
          </div>
          <div class="hero__feature">
            <i class="el-icon-bell"></i>
            <span>智能预警</span>
          </div>
        </div>
      </div>

      <!-- 右侧图片/产品展示 -->
      <div class="hero__visual">
        <div class="hero__device">
          <div class="hero__device-ring hero__device-ring--1"></div>
          <div class="hero__device-ring hero__device-ring--2"></div>
          <div class="hero__device-ring hero__device-ring--3"></div>
          <div class="hero__device-center">
            <i class="el-icon-data-analysis"></i>
          </div>
        </div>
        <!-- 数据气泡 -->
        <div class="hero__bubble hero__bubble--1">
          <span class="hero__bubble-value">98.5%</span>
          <span class="hero__bubble-label">监测准确率</span>
        </div>
        <div class="hero__bubble hero__bubble--2">
          <span class="hero__bubble-value">24h</span>
          <span class="hero__bubble-label">全天候监测</span>
        </div>
        <div class="hero__bubble hero__bubble--3">
          <span class="hero__bubble-value">COD</span>
          <span class="hero__bubble-label">化学需氧量</span>
        </div>
      </div>
    </div>

    <!-- 向下滚动提示 -->
    <div class="hero__scroll" @click="handleScrollDown">
      <span>向下滚动</span>
      <i class="el-icon-arrow-down"></i>
    </div>
  </section>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const handleViewProducts = () => {
  router.push('/products')
}

const handleConsult = () => {
  router.push('/contact')
}

const handleScrollDown = () => {
  window.scrollTo({
    top: window.innerHeight,
    behavior: 'smooth'
  })
}
</script>

<style scoped>
.hero {
  position: relative;
  min-height: 100vh;
  background: linear-gradient(135deg, var(--primary-color) 0%, #2c5282 50%, var(--secondary-color) 100%);
  display: flex;
  align-items: center;
  overflow: hidden;
  margin-top: calc(-1 * var(--header-height));
  padding-top: var(--header-height);
}

/* 背景动画 */
.hero__bg {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.hero__wave {
  position: absolute;
  width: 200%;
  height: 200%;
  background: radial-gradient(ellipse at center, rgba(255, 255, 255, 0.05) 0%, transparent 60%);
  animation: wave 20s linear infinite;
}

.hero__wave--1 {
  animation-duration: 25s;
  top: -50%;
  left: -50%;
}

.hero__wave--2 {
  animation-duration: 30s;
  animation-direction: reverse;
  top: -60%;
  left: -60%;
}

.hero__wave--3 {
  animation-duration: 35s;
  top: -40%;
  left: -40%;
}

@keyframes wave {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

/* 内容区 */
.hero__content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-3xl);
  align-items: center;
  position: relative;
  z-index: 1;
  padding: var(--spacing-3xl) 0;
}

/* 文字区域 */
.hero__text {
  color: var(--white);
}

.hero__badge {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-md);
  background: rgba(255, 255, 255, 0.15);
  border-radius: var(--radius-full);
  font-size: var(--font-size-sm);
  margin-bottom: var(--spacing-lg);
  backdrop-filter: blur(10px);
}

.hero__title {
  font-size: var(--font-size-5xl);
  font-weight: 700;
  line-height: 1.2;
  margin-bottom: var(--spacing-lg);
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
}

.hero__subtitle {
  font-size: var(--font-size-xl);
  line-height: 1.8;
  opacity: 0.9;
  margin-bottom: var(--spacing-xl);
}

/* CTA按钮 */
.hero__actions {
  display: flex;
  gap: var(--spacing-md);
  margin-bottom: var(--spacing-2xl);
}

.hero__actions :deep(.el-button) {
  padding: 12px 32px;
  font-size: var(--font-size-md);
  border-radius: var(--radius-full);
}

.hero__actions :deep(.el-button--primary) {
  background: var(--accent-color);
  border-color: var(--accent-color);
}

.hero__actions :deep(.el-button--primary:hover) {
  background: #2f8a5a;
  border-color: #2f8a5a;
}

.hero__actions :deep(.el-button:not(.el-button--primary)) {
  background: transparent;
  border: 2px solid var(--white);
  color: var(--white);
}

.hero__actions :deep(.el-button:not(.el-button--primary):hover) {
  background: var(--white);
  color: var(--primary-color);
}

/* 特色标签 */
.hero__features {
  display: flex;
  flex-wrap: wrap;
  gap: var(--spacing-md);
}

.hero__feature {
  display: flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-xs) var(--spacing-md);
  background: rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-full);
  font-size: var(--font-size-sm);
}

.hero__feature i {
  color: var(--accent-color);
}

/* 视觉区域 */
.hero__visual {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 400px;
}

.hero__device {
  position: relative;
  width: 280px;
  height: 280px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.hero__device-ring {
  position: absolute;
  border-radius: 50%;
  border: 2px solid rgba(255, 255, 255, 0.3);
  animation: pulse 3s ease-in-out infinite;
}

.hero__device-ring--1 {
  width: 100%;
  height: 100%;
  animation-delay: 0s;
}

.hero__device-ring--2 {
  width: 80%;
  height: 80%;
  animation-delay: 0.5s;
}

.hero__device-ring--3 {
  width: 60%;
  height: 60%;
  animation-delay: 1s;
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.3;
  }
  50% {
    transform: scale(1.05);
    opacity: 0.6;
  }
}

.hero__device-center {
  width: 120px;
  height: 120px;
  background: var(--white);
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  z-index: 1;
}

.hero__device-center i {
  font-size: 48px;
  color: var(--primary-color);
}

/* 数据气泡 */
.hero__bubble {
  position: absolute;
  background: var(--white);
  border-radius: var(--radius-lg);
  padding: var(--spacing-sm) var(--spacing-md);
  box-shadow: var(--shadow-lg);
  text-align: center;
  animation: float 4s ease-in-out infinite;
}

.hero__bubble--1 {
  top: 10%;
  right: 0;
  animation-delay: 0s;
}

.hero__bubble--2 {
  bottom: 20%;
  right: 10%;
  animation-delay: 1s;
}

.hero__bubble--3 {
  bottom: 10%;
  left: 0;
  animation-delay: 2s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

.hero__bubble-value {
  display: block;
  font-size: var(--font-size-xl);
  font-weight: 700;
  color: var(--primary-color);
}

.hero__bubble-label {
  display: block;
  font-size: var(--font-size-xs);
  color: var(--text-light);
  margin-top: 2px;
}

/* 滚动提示 */
.hero__scroll {
  position: absolute;
  bottom: var(--spacing-xl);
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--spacing-xs);
  color: rgba(255, 255, 255, 0.7);
  font-size: var(--font-size-sm);
  cursor: pointer;
  transition: color var(--transition-fast);
  animation: bounce 2s ease-in-out infinite;
}

.hero__scroll:hover {
  color: var(--white);
}

@keyframes bounce {
  0%, 100% {
    transform: translateX(-50%) translateY(0);
  }
  50% {
    transform: translateX(-50%) translateY(10px);
  }
}

/* 响应式 */
@media (max-width: 1024px) {
  .hero__content {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .hero__visual {
    display: none;
  }

  .hero__features {
    justify-content: center;
  }

  .hero__actions {
    justify-content: center;
  }
}

@media (max-width: 768px) {
  .hero__title {
    font-size: var(--font-size-4xl);
  }

  .hero__subtitle {
    font-size: var(--font-size-lg);
  }

  .hero__actions {
    flex-direction: column;
    align-items: center;
  }

  .hero__features {
    gap: var(--spacing-sm);
  }
}
</style>
