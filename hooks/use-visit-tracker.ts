import { useEffect } from 'react'

interface VisitData {
  success: boolean
  message?: string
  fileName?: string
  error?: string
}

/**
 * 访问量追踪 Hook
 * 用于记录用户访问页面的信息
 * 
 * @param pageName - 页面名称（如 'home', 'merchant-query'）
 * @param enabled - 是否启用追踪（默认 true）
 */
export function useVisitTracker(pageName: string, enabled: boolean = true) {
  useEffect(() => {
    if (!enabled) return

    // 延迟记录，避免影响页面加载性能
    // 延迟 2 秒确保服务器已准备好
    const timer = setTimeout(() => {
      trackVisit(pageName).catch(err => {
        // 静默处理错误，不影响用户体验
        console.debug('访问记录后台错误（已忽略）:', err)
      })
    }, 2000)

    return () => clearTimeout(timer)
  }, [pageName, enabled])
}

/**
 * 手动记录访问
 * @param pageName - 页面名称
 * @param retries - 重试次数（默认 3 次）
 */
export async function trackVisit(pageName: string, retries: number = 3): Promise<VisitData> {
  let lastError: Error | null = null

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch('/api/track-visit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          page: pageName
        })
      })

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data: VisitData = await response.json()
      if (attempt > 1) {
        console.log(`✅ 访问记录成功（第 ${attempt} 次尝试）`)
      }
      return data
    } catch (error) {
      lastError = error instanceof Error ? error : new Error(String(error))
      console.warn(`⚠️ 记录访问失败（第 ${attempt}/${retries} 次尝试）:`, lastError.message)

      // 如果不是最后一次尝试，等待后重试
      if (attempt < retries) {
        await new Promise(resolve => setTimeout(resolve, 500 * attempt))
      }
    }
  }

  console.error('❌ 记录访问失败（所有重试均失败）:', lastError?.message)
  return {
    success: false,
    error: '记录访问失败'
  }
}

/**
 * 获取访问统计
 */
export async function getVisitStats() {
  try {
    const response = await fetch('/api/track-visit', {
      method: 'GET'
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return data.data
  } catch (error) {
    console.error('获取统计失败:', error)
    return null
  }
}

