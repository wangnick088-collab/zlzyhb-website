/**
 * 滚动动画 composable
 * 用于元素进入视口时触发动画
 */
import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollAnimation(options = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    once = true
  } = options

  const elementRef = ref(null)
  const isVisible = ref(false)
  let observer = null

  const observe = () => {
    if (!elementRef.value) return

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            isVisible.value = true
            if (once && observer) {
              observer.unobserve(entry.target)
            }
          } else if (!once) {
            isVisible.value = false
          }
        })
      },
      {
        threshold,
        rootMargin
      }
    )

    observer.observe(elementRef.value)
  }

  const disconnect = () => {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  onMounted(() => {
    observe()
  })

  onUnmounted(() => {
    disconnect()
  })

  return {
    elementRef,
    isVisible
  }
}

/**
 * 多元素滚动动画
 */
export function useScrollAnimationGroup(options = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px',
    staggerDelay = 100
  } = options

  const containerRef = ref(null)
  const visibleItems = ref(new Set())
  let observer = null

  const observe = () => {
    if (!containerRef.value) return

    const items = containerRef.value.querySelectorAll('[data-animate]')

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.dataset.animate, 10)
            setTimeout(() => {
              visibleItems.value.add(index)
              visibleItems.value = new Set(visibleItems.value)
            }, index * staggerDelay)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        threshold,
        rootMargin
      }
    )

    items.forEach((item) => observer.observe(item))
  }

  const disconnect = () => {
    if (observer) {
      observer.disconnect()
      observer = null
    }
  }

  onMounted(() => {
    observe()
  })

  onUnmounted(() => {
    disconnect()
  })

  return {
    containerRef,
    visibleItems
  }
}
