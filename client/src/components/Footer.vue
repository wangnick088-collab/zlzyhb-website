<template>
  <footer class="footer">
    <!-- 主内容区 -->
    <div class="footer__main">
      <div class="container">
        <div class="footer__grid">
          <!-- 产品分类 -->
          <div class="footer__column">
            <h4 class="footer__title">产品中心</h4>
            <ul class="footer__list">
              <li><a href="/products/micro-station">微型水质监测站</a></li>
              <li><a href="/products/mini-station">小型水质监测站</a></li>
              <li><a href="/products/sensor">传感器系列</a></li>
              <li><a href="/products/software">智慧水务平台</a></li>
              <li><a href="/products/accessories">配件耗材</a></li>
            </ul>
          </div>

          <!-- 快速链接 -->
          <div class="footer__column">
            <h4 class="footer__title">快速链接</h4>
            <ul class="footer__list">
              <li><a href="/news">新闻资讯</a></li>
              <li><a href="/cases">成功案例</a></li>
              <li><a href="/solutions">解决方案</a></li>
              <li><a href="/support">技术支持</a></li>
              <li><a href="/about">关于我们</a></li>
            </ul>
          </div>

          <!-- 联系方式 -->
          <div class="footer__column">
            <h4 class="footer__title">联系我们</h4>
            <ul class="footer__list footer__list--contact">
              <li>
                <i class="el-icon-location-information"></i>
                <span>广东省广州市天河区科技园</span>
              </li>
              <li>
                <i class="el-icon-phone"></i>
                <span>400-888-8888</span>
              </li>
              <li>
                <i class="el-icon-message"></i>
                <span>info@zlzyhb.com</span>
              </li>
              <li>
                <i class="el-icon-clock"></i>
                <span>周一至周五 9:00-18:00</span>
              </li>
            </ul>
          </div>

          <!-- 关注我们 -->
          <div class="footer__column">
            <h4 class="footer__title">关注我们</h4>
            <div class="footer__qrcode">
              <div class="footer__qrcode-item">
                <div class="footer__qrcode-img" @click="previewQrcode('wechat')">
                  <img src="@/assets/images/qrcode-wechat.png" alt="微信公众号" @error="handleImageError" />
                </div>
                <span>微信公众号</span>
              </div>
            </div>
            <div class="footer__social">
              <a href="#" class="footer__social-link" title="微博">
                <i class="el-icon-connection"></i>
              </a>
              <a href="#" class="footer__social-link" title="抖音">
                <i class="el-icon-video-camera"></i>
              </a>
              <a href="#" class="footer__social-link" title="百家号">
                <i class="el-icon-document"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部版权 -->
    <div class="footer__bottom">
      <div class="container">
        <div class="footer__bottom-content">
          <p class="footer__copyright">
            © {{ currentYear }} 湛蓝之源（广东）环保技术有限公司 版权所有
          </p>
          <div class="footer__links">
            <a href="/privacy">隐私政策</a>
            <span class="footer__divider">|</span>
            <a href="/terms">使用条款</a>
            <span class="footer__divider">|</span>
            <a href="/sitemap">网站地图</a>
          </div>
        </div>
        <p class="footer__beian">
          <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener">
            粤ICP备XXXXXXXX号
          </a>
        </p>
      </div>
    </div>

    <!-- 二维码预览 -->
    <el-dialog
      v-model="qrcodeDialogVisible"
      title="扫码关注"
      width="300px"
      :append-to-body="true"
    >
      <div class="footer__qrcode-preview">
        <img :src="currentQrcodeUrl" alt="二维码" />
        <p>{{ currentQrcodeTitle }}</p>
      </div>
    </el-dialog>
  </footer>
</template>

<script setup>
import { ref, computed } from 'vue'

const currentYear = computed(() => new Date().getFullYear())
const qrcodeDialogVisible = ref(false)
const currentQrcodeUrl = ref('')
const currentQrcodeTitle = ref('')

const handleImageError = (e) => {
  e.target.style.display = 'none'
}

const previewQrcode = (type) => {
  if (type === 'wechat') {
    currentQrcodeUrl.value = '/qrcode-wechat.png'
    currentQrcodeTitle.value = '微信公众号'
    qrcodeDialogVisible.value = true
  }
}
</script>

<style scoped>
.footer {
  background-color: var(--primary-color);
  color: rgba(255, 255, 255, 0.9);
}

.footer__main {
  padding: var(--spacing-3xl) 0;
}

.footer__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--spacing-2xl);
}

.footer__title {
  font-size: var(--font-size-lg);
  font-weight: 600;
  color: var(--white);
  margin-bottom: var(--spacing-lg);
  padding-bottom: var(--spacing-sm);
  border-bottom: 2px solid var(--accent-color);
  display: inline-block;
}

.footer__list {
  list-style: none;
}

.footer__list li {
  margin-bottom: var(--spacing-sm);
}

.footer__list a {
  color: rgba(255, 255, 255, 0.8);
  font-size: var(--font-size-sm);
  transition: color var(--transition-fast);
}

.footer__list a:hover {
  color: var(--accent-color);
}

.footer__list--contact li {
  display: flex;
  align-items: flex-start;
  gap: var(--spacing-sm);
  color: rgba(255, 255, 255, 0.8);
  font-size: var(--font-size-sm);
  line-height: 1.8;
}

.footer__list--contact i {
  color: var(--accent-color);
  flex-shrink: 0;
  margin-top: 3px;
}

/* 二维码 */
.footer__qrcode {
  display: flex;
  gap: var(--spacing-md);
}

.footer__qrcode-item {
  text-align: center;
}

.footer__qrcode-img {
  width: 100px;
  height: 100px;
  background: var(--white);
  border-radius: var(--radius-md);
  padding: var(--spacing-xs);
  cursor: pointer;
  transition: transform var(--transition-fast);
}

.footer__qrcode-img:hover {
  transform: scale(1.05);
}

.footer__qrcode-img img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.footer__qrcode-item span {
  display: block;
  margin-top: var(--spacing-xs);
  font-size: var(--font-size-xs);
}

/* 社交媒体 */
.footer__social {
  display: flex;
  gap: var(--spacing-md);
  margin-top: var(--spacing-lg);
}

.footer__social-link {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  color: var(--white);
  font-size: var(--font-size-lg);
  transition: all var(--transition-fast);
}

.footer__social-link:hover {
  background: var(--accent-color);
  transform: translateY(-3px);
}

/* 底部版权 */
.footer__bottom {
  background: rgba(0, 0, 0, 0.2);
  padding: var(--spacing-lg) 0;
}

.footer__bottom-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--spacing-md);
}

.footer__copyright {
  font-size: var(--font-size-sm);
  color: rgba(255, 255, 255, 0.7);
}

.footer__links {
  display: flex;
  align-items: center;
  gap: var(--spacing-sm);
}

.footer__links a {
  color: rgba(255, 255, 255, 0.7);
  font-size: var(--font-size-sm);
  transition: color var(--transition-fast);
}

.footer__links a:hover {
  color: var(--white);
}

.footer__divider {
  color: rgba(255, 255, 255, 0.3);
}

.footer__beian {
  margin-top: var(--spacing-sm);
  text-align: center;
}

.footer__beian a {
  color: rgba(255, 255, 255, 0.5);
  font-size: var(--font-size-xs);
}

.footer__beian a:hover {
  color: var(--white);
}

/* 二维码预览 */
.footer__qrcode-preview {
  text-align: center;
}

.footer__qrcode-preview img {
  width: 200px;
  height: 200px;
  margin: 0 auto var(--spacing-md);
}

.footer__qrcode-preview p {
  color: var(--text-color);
  font-size: var(--font-size-md);
}

/* 响应式 */
@media (max-width: 1024px) {
  .footer__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .footer__grid {
    grid-template-columns: 1fr;
    gap: var(--spacing-xl);
  }

  .footer__main {
    padding: var(--spacing-2xl) 0;
  }

  .footer__bottom-content {
    flex-direction: column;
    text-align: center;
  }
}
</style>
