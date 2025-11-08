'use client'

import { useEffect, useRef, useState } from 'react'

interface AliyunVideoPlayerProps {
  videoId: string
  playAuth: string
  title?: string
  width?: string
  height?: string
}

export function AliyunVideoPlayer({
  videoId,
  playAuth,
  title = '树拍易购宣传视频',
  width = '100%',
  height = 'auto'
}: AliyunVideoPlayerProps) {
  const playerRef = useRef<any>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [sdkLoaded, setSdkLoaded] = useState(false)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    // 检查 SDK 是否已加载
    const checkSDK = () => {
      if ((window as any).Aliplayer) {
        console.log('✅ 阿里云播放器 SDK 已加载')
        setSdkLoaded(true)
        return true
      }
      return false
    }

    // 如果 SDK 已加载，直接使用
    if (checkSDK()) {
      return
    }

    // 否则等待 SDK 加载
    console.log('⏳ 等待阿里云播放器 SDK 加载...')
    let attempts = 0
    const maxAttempts = 50 // 最多等待 5 秒

    const waitForSDK = setInterval(() => {
      attempts++
      if (checkSDK()) {
        clearInterval(waitForSDK)
      } else if (attempts >= maxAttempts) {
        clearInterval(waitForSDK)
        console.error('❌ 阿里云播放器 SDK 加载超时')
        setError('播放器 SDK 加载失败，请刷新页面重试')
        setIsLoading(false)
      }
    }, 100)

    return () => clearInterval(waitForSDK)
  }, [])

  useEffect(() => {
    if (!sdkLoaded || !containerRef.current) return

    const initializePlayer = () => {
      try {
        if (playerRef.current) {
          playerRef.current.dispose()
        }

        const Aliplayer = (window as any).Aliplayer
        if (!Aliplayer) {
          setError('播放器 SDK 未加载')
          setIsLoading(false)
          return
        }

        console.log('🎬 初始化播放器:', {
          videoId: videoId.substring(0, 20) + '...',
          playAuthLength: playAuth.length,
          domain: process.env.NEXT_PUBLIC_ALIYUN_DOMAIN || 'www.spyggw.cc',
          licenseKey: process.env.NEXT_PUBLIC_ALIYUN_LICENSE_KEY ? '已设置' : '未设置',
          containerId: 'aliyun-player-container'
        })

        // 构建播放器配置
        const playerConfig: any = {
          id: 'aliyun-player-container',
          width: '100%',
          height: '100%',
          vid: videoId,
          playauth: playAuth,
          domain: process.env.NEXT_PUBLIC_ALIYUN_DOMAIN || 'www.spyggw.cc',
          autoplay: false,
          preload: true,
          controlBarPosition: 'bottom',
          useH5Prism: true,
          isLive: false,
          reloadable: true,
          playsinline: true,
          progressMarkers: [],
          snapshot: false,
          enableContextMenu: true,
          useFlashPrism: false
        }

        // 临时移除许可证配置来测试是否是许可证问题
        // 只有在有许可证密钥时才添加许可证配置
        if (process.env.NEXT_PUBLIC_ALIYUN_LICENSE_KEY && process.env.NEXT_PUBLIC_ALIYUN_LICENSE_KEY !== '') {
          playerConfig.license = {
            domain: process.env.NEXT_PUBLIC_ALIYUN_DOMAIN || 'www.spyggw.cc',
            key: process.env.NEXT_PUBLIC_ALIYUN_LICENSE_KEY
          }
          console.log('📋 添加许可证配置')
        } else {
          console.log('📋 跳过许可证配置（未设置或为空）')
        }

        console.log('📋 播放器配置:', playerConfig)

        const player = new Aliplayer(
          playerConfig,
          function (player: any) {
            console.log('✅ 阿里云播放器初始化成功')
            setIsLoading(false)
            playerRef.current = player
          }
        )

        // 监听播放器事件
        player.on('error', (error: any) => {
          console.error('❌ 播放器错误:', error)
          
          // 处理不同类型的错误
          let errorMsg = '播放出错'
          let errorCode = null
          
          if (typeof error === 'string') {
            errorMsg = error
          } else if (error && typeof error === 'object') {
            errorCode = error.code
            errorMsg = error.message || error.code || error.error || JSON.stringify(error)
          }

          console.log('🔍 错误详情:', {
            errorType: typeof error,
            errorCode: errorCode,
            errorMessage: errorMsg,
            errorObject: error,
            videoId: videoId,
            domain: process.env.NEXT_PUBLIC_ALIYUN_DOMAIN
          })

          // 处理特定的错误代码
          if (errorCode === 4400) {
            console.log('🔄 检测到 4400 错误，通常是许可证或域名配置问题')
            setError('播放器许可证配置错误，请联系管理员检查域名和许可证设置')
          } else if (errorCode === 4001) {
            console.log('🔄 检测到 4001 错误，视频不存在或无权访问')
            setError('视频不存在或无权访问，请检查视频ID')
          } else if (errorCode === 4002) {
            console.log('🔄 检测到 4002 错误，PlayAuth 无效')
            setError('播放权限无效，请刷新页面重试')
          } else if (errorMsg.includes('403') || errorMsg.includes('Forbidden')) {
            console.log('🔄 检测到 403 错误，可能是 PlayAuth 过期，需要重新获取')
            setError('视频访问权限过期，请刷新页面重试')
          } else if (errorMsg.includes('404') || errorMsg.includes('Not Found')) {
            console.log('🔄 检测到 404 错误，视频不存在')
            setError('视频不存在，请检查视频ID')
          } else if (errorMsg.includes('license') || errorMsg.includes('许可证')) {
            console.log('🔄 检测到许可证错误')
            setError('播放器许可证配置错误，请联系管理员')
          } else {
            setError(`播放出错: ${errorMsg}${errorCode ? ` (错误代码: ${errorCode})` : ''}`)
          }
          
          setIsLoading(false)
        })

        player.on('ready', () => {
          console.log('✅ 播放器就绪')
          setError(null)
        })
      } catch (err) {
        console.error('播放器初始化失败:', err)
        setError('播放器初始化失败，请刷新页面重试')
        setIsLoading(false)
      }
    }

    initializePlayer()

    return () => {
      if (playerRef.current) {
        try {
          playerRef.current.dispose()
        } catch (e) {
          console.error('销毁播放器失败:', e)
        }
      }
    }
  }, [sdkLoaded, videoId, playAuth])

  if (error) {
    const handleRetry = () => {
      setError(null)
      setIsLoading(true)
      setRetryCount(prev => prev + 1)
      window.location.reload()
    }

    return (
      <div className="w-full bg-gray-100 rounded-lg p-8 text-center border border-red-200">
        <div className="text-red-600 font-semibold mb-2">⚠️ 播放器加载失败</div>
        <p className="text-gray-600 text-sm mb-4">{error}</p>
        <div className="flex gap-3 justify-center">
          <button
            type="button"
            onClick={handleRetry}
            className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 transition font-medium"
          >
            🔄 刷新重试
          </button>
          <button
            type="button"
            onClick={() => window.location.href = '/'}
            className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500 transition font-medium"
          >
            返回首页
          </button>
        </div>
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className="w-full bg-black rounded-lg overflow-hidden shadow-lg"
      style={{
        aspectRatio: '16 / 9'
      }}
    >
      {isLoading && (
        <div className="w-full h-full flex items-center justify-center bg-gray-800">
          <div className="text-center">
            <div className="inline-block">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mb-4"></div>
            </div>
            <p className="text-white text-sm">加载视频中...</p>
          </div>
        </div>
      )}
      <div
        id="aliyun-player-container"
        style={{
          width: '100%',
          height: '100%',
          display: isLoading ? 'none' : 'block'
        }}
      />
    </div>
  )
}

