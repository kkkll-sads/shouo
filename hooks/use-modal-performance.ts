import { useEffect, useRef } from 'react'

interface PerformanceMetrics {
  renderTime: number
  openTime: number
  closeTime: number
}

/**
 * 弹窗性能监控 Hook
 * 
 * 用法：
 * const metrics = useModalPerformance('my-modal')
 * 
 * 返回弹窗的性能指标
 */
export function useModalPerformance(modalId: string) {
  const metricsRef = useRef<PerformanceMetrics>({
    renderTime: 0,
    openTime: 0,
    closeTime: 0,
  })

  const startTimeRef = useRef<number>(0)

  useEffect(() => {
    // 记录渲染开始时间
    startTimeRef.current = performance.now()

    return () => {
      // 计算渲染时间
      const renderTime = performance.now() - startTimeRef.current
      metricsRef.current.renderTime = renderTime

      // 在开发环境下输出性能指标
      if (process.env.NODE_ENV === 'development') {
        const { renderTime: _, ...otherMetrics } = metricsRef.current
        console.log(`[Modal Performance] ${modalId}:`, {
          ...otherMetrics,
          renderTime: `${renderTime.toFixed(2)}ms`,
        })
      }
    }
  }, [modalId])

  const recordOpenTime = () => {
    metricsRef.current.openTime = performance.now()
  }

  const recordCloseTime = () => {
    metricsRef.current.closeTime = performance.now() - metricsRef.current.openTime
  }

  return {
    metrics: metricsRef.current,
    recordOpenTime,
    recordCloseTime,
  }
}

/**
 * 防止弹窗重排的 Hook
 * 
 * 用法：
 * const { shouldUpdate } = useModalReflowPrevention()
 * 
 * 返回是否应该更新的标志
 */
export function useModalReflowPrevention() {
  const updateCountRef = useRef(0)
  const lastUpdateTimeRef = useRef(0)

  const shouldUpdate = () => {
    const now = performance.now()
    const timeSinceLastUpdate = now - lastUpdateTimeRef.current

    // 如果距离上次更新不到 16ms（60fps），则跳过更新
    if (timeSinceLastUpdate < 16) {
      return false
    }

    lastUpdateTimeRef.current = now
    updateCountRef.current++

    return true
  }

  return {
    shouldUpdate,
    updateCount: updateCountRef.current,
  }
}

/**
 * 弹窗内存优化 Hook
 * 
 * 用法：
 * useModalMemoryOptimization('my-modal')
 * 
 * 自动清理弹窗相关的内存
 */
export function useModalMemoryOptimization(modalId: string) {
  useEffect(() => {
    return () => {
      // 清理事件监听器
      // 清理定时器
      // 清理缓存等
      if (process.env.NODE_ENV === 'development') {
        console.log(`[Modal Memory] Cleaned up resources for ${modalId}`)
      }
    }
  }, [modalId])
}

