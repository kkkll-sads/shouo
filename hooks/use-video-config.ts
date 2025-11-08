import { useState, useEffect } from 'react'

interface VideoConfig {
  videoId: string
  title: string
  updatedAt: string
}

export function useVideoConfig() {
  const [config, setConfig] = useState<VideoConfig | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // 获取视频配置
  const fetchConfig = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/video-config')
      if (!response.ok) {
        throw new Error('获取视频配置失败')
      }
      const data = await response.json()
      setConfig(data.data)
      setError(null)
    } catch (err) {
      console.error('获取视频配置失败:', err)
      setError('获取视频配置失败')
    } finally {
      setLoading(false)
    }
  }

  // 更新视频配置
  const updateConfig = async (videoId: string, title?: string) => {
    try {
      setLoading(true)
      const response = await fetch('/api/video-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoId, title })
      })
      if (!response.ok) {
        throw new Error('更新视频配置失败')
      }
      const data = await response.json()
      setConfig(data.data)
      setError(null)
      return true
    } catch (err) {
      console.error('更新视频配置失败:', err)
      setError('更新视频配置失败')
      return false
    } finally {
      setLoading(false)
    }
  }

  // 初始加载
  useEffect(() => {
    fetchConfig()
  }, [])

  return {
    config,
    loading,
    error,
    fetchConfig,
    updateConfig
  }
}

