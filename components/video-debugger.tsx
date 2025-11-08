'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'

export function VideoDebugger() {
  const [debugInfo, setDebugInfo] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  const runDiagnostics = async () => {
    setLoading(true)
    setDebugInfo(null)

    try {
      const diagnostics: {
        timestamp: string
        environment: {
          NEXT_PUBLIC_ALIYUN_DOMAIN: string
          NEXT_PUBLIC_ALIYUN_LICENSE_KEY: string
          NODE_ENV: string
        }
        sdk: {
          aliplayerLoaded: boolean
          sdkVersion: string
        }
        videoConfig: { videoId?: string; [key: string]: any } | null
        playAuth: { success?: boolean; hasPlayAuth?: boolean; expiration?: string; [key: string]: any } | null
        errors: string[]
      } = {
        timestamp: new Date().toISOString(),
        environment: {
          NEXT_PUBLIC_ALIYUN_DOMAIN: process.env.NEXT_PUBLIC_ALIYUN_DOMAIN || '未设置',
          NEXT_PUBLIC_ALIYUN_LICENSE_KEY: process.env.NEXT_PUBLIC_ALIYUN_LICENSE_KEY ? '已设置' : '未设置',
          NODE_ENV: process.env.NODE_ENV || '未设置'
        },
        sdk: {
          aliplayerLoaded: !!(window as any).Aliplayer,
          sdkVersion: (window as any).Aliplayer?.version || '未知'
        },
        videoConfig: null,
        playAuth: null,
        errors: [] as string[]
      }

      // 检查视频配置
      try {
        const configResponse = await fetch('/api/video-config')
        if (configResponse.ok) {
          const configData = await configResponse.json()
          diagnostics.videoConfig = configData.data
        } else {
          diagnostics.errors.push(`视频配置API错误: ${configResponse.status}`)
        }
      } catch (err) {
        diagnostics.errors.push(`视频配置请求失败: ${err instanceof Error ? err.message : String(err)}`)
      }

      // 如果有视频ID，测试PlayAuth
      const videoId = diagnostics.videoConfig?.videoId
      if (videoId) {
        try {
          const playAuthResponse = await fetch('/api/aliyun-playauth', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ videoId })
          })
          
          if (playAuthResponse.ok) {
            const playAuthData = await playAuthResponse.json()
            diagnostics.playAuth = {
              success: playAuthData.success,
              hasPlayAuth: !!playAuthData.playAuth,
              expiration: playAuthData.expiration
            }
          } else {
            const errorData = await playAuthResponse.json()
            diagnostics.errors.push(`PlayAuth API错误: ${errorData.error}`)
          }
                 } catch (err) {
           diagnostics.errors.push(`PlayAuth请求失败: ${err instanceof Error ? err.message : String(err)}`)
         }
      }

      setDebugInfo(diagnostics)
    } catch (err) {
      setDebugInfo({
        error: `诊断失败: ${err instanceof Error ? err.message : String(err)}`,
        timestamp: new Date().toISOString()
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>🎬 视频播放器诊断工具</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={runDiagnostics} disabled={loading} className="w-full">
          {loading ? '🔄 诊断中...' : '🔍 运行诊断'}
        </Button>

        {debugInfo && (
          <div className="space-y-4">
            <Alert>
              <AlertDescription>
                诊断完成时间: {debugInfo.timestamp}
              </AlertDescription>
            </Alert>

            <div className="grid gap-4 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">环境配置</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="text-sm bg-gray-100 p-3 rounded overflow-auto">
                    {JSON.stringify(debugInfo.environment, null, 2)}
                  </pre>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">SDK状态</CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="text-sm bg-gray-100 p-3 rounded overflow-auto">
                    {JSON.stringify(debugInfo.sdk, null, 2)}
                  </pre>
                </CardContent>
              </Card>

              {debugInfo.videoConfig && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">视频配置</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <pre className="text-sm bg-gray-100 p-3 rounded overflow-auto">
                      {JSON.stringify(debugInfo.videoConfig, null, 2)}
                    </pre>
                  </CardContent>
                </Card>
              )}

              {debugInfo.playAuth && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">PlayAuth状态</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <pre className="text-sm bg-gray-100 p-3 rounded overflow-auto">
                      {JSON.stringify(debugInfo.playAuth, null, 2)}
                    </pre>
                  </CardContent>
                </Card>
              )}
            </div>

            {debugInfo.errors && debugInfo.errors.length > 0 && (
              <Alert variant="destructive">
                <AlertDescription>
                  <div className="font-semibold mb-2">发现的问题:</div>
                  <ul className="list-disc list-inside space-y-1">
                    {debugInfo.errors.map((error: string, index: number) => (
                      <li key={index} className="text-sm">{error}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
            )}

            {debugInfo.error && (
              <Alert variant="destructive">
                <AlertDescription>{debugInfo.error}</AlertDescription>
              </Alert>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
