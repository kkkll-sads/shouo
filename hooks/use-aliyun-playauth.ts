import { useState, useEffect } from 'react'

interface PlayAuthResponse {
  success: boolean
  playAuth?: string
  videoId?: string
  expiration?: number
  error?: string
}

interface UseAliyunPlayAuthOptions {
  videoId: string
  autoFetch?: boolean
}

/**
 * Hook: 获取阿里云 VOD PlayAuth
 * 用于播放受保护的视频
 */
export function useAliyunPlayAuth({
  videoId,
  autoFetch = true
}: UseAliyunPlayAuthOptions) {
  const [playAuth, setPlayAuth] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchPlayAuth = async (id: string = videoId) => {
    if (!id) {
      setError('缺少 videoId')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/aliyun-playauth', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ videoId: id })
      })

      let data: PlayAuthResponse

      if (!response.ok) {
        // 尝试解析错误响应
        let errorMessage = `HTTP 错误 (${response.status})`
        try {
          const errorData = await response.json()
          data = errorData
          if (errorData.msg) {
            errorMessage = errorData.msg
          } else if (errorData.message) {
            errorMessage = errorData.message
          }
        } catch {
          // 如果无法解析 JSON，使用默认错误信息
          data = { success: false, error: errorMessage }
        }
        throw new Error(errorMessage)
      }

      data = await response.json()

      if (data.success && data.playAuth) {
        setPlayAuth(data.playAuth)
        const expiration = data.expiration || 7200 // 默认 2 小时
        console.log('✅ PlayAuth 获取成功，有效期:', expiration, '秒')

        // 设置过期时间提醒（提前 5 分钟刷新）
        // expiration 是秒数，需要转换为毫秒
        const refreshTime = Math.max((expiration - 300) * 1000, 60000) // 最少等待 1 分钟
        console.log('⏰ PlayAuth 将在', Math.round(refreshTime / 1000), '秒后刷新')

        const timer = setTimeout(() => {
          console.log('🔄 PlayAuth 即将过期，重新获取...')
          fetchPlayAuth(id)
        }, refreshTime)

        return () => clearTimeout(timer)
      } else {
        throw new Error(data.error || '获取 PlayAuth 失败')
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : '未知错误'
      setError(errorMessage)
      console.error('❌ 获取 PlayAuth 失败:', errorMessage)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (autoFetch && videoId) {
      fetchPlayAuth(videoId)
    }
  }, [videoId, autoFetch])

  return {
    playAuth,
    loading,
    error,
    fetchPlayAuth,
    retry: () => fetchPlayAuth(videoId)
  }
}

