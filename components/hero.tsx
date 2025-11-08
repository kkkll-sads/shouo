'use client'

import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"
import Image from "next/image"
import { useAliyunPlayAuth } from "@/hooks/use-aliyun-playauth"
import { AliyunVideoPlayer } from "@/components/aliyun-video-player"
import { useVideoConfig } from "@/hooks/use-video-config"
import { useEffect, useState } from "react"

export function Hero() {
  const { config } = useVideoConfig()
  const [videoId, setVideoId] = useState<string>('')

  // 当配置加载完成时，更新视频 ID
  useEffect(() => {
    if (config?.videoId) {
      setVideoId(config.videoId)
    }
  }, [config])

  const { playAuth, loading } = useAliyunPlayAuth({ videoId })
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-primary via-secondary to-accent overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 px-4 py-6 md:px-8 lg:px-16 bg-gradient-to-b from-black/20 to-transparent">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 sm:gap-3">
            <Image
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Snipaste_2025-10-19_11-13-21-v6jm28ufULmhxuNFazbamTATcgjswU.png"
              alt="树拍易购 Logo"
              width={40}
              height={40}
              className="rounded-lg flex-shrink-0"
              priority
            />
            <span className="text-white font-bold text-base sm:text-lg md:text-xl lg:text-2xl truncate">树拍易购</span>
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <a href="/login">
              <Button variant="secondary" size="sm" className="bg-white text-primary hover:bg-white/90 text-xs">
                登录
              </Button>
            </a>
            <Button variant="ghost" size="icon" className="text-white flex-shrink-0">
              <Menu className="h-6 w-6" />
            </Button>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-white/90 hover:text-white transition-colors text-sm lg:text-base">
              产品特色
            </a>
            <a href="#services" className="text-white/90 hover:text-white transition-colors text-sm lg:text-base">
              服务项目
            </a>
            <a href="/merchant-query">
              <Button variant="secondary" className="bg-white text-primary hover:bg-white/90 text-sm lg:text-base">
                商户查询
              </Button>
            </a>
            <a href="/chatlink.html" target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" className="bg-white text-primary hover:bg-white/90 text-sm lg:text-base">
                在线客服
              </Button>
            </a>
            <a href="/user-survey">
              <Button variant="secondary" className="bg-white text-primary hover:bg-white/90 text-sm lg:text-base">
                用户调研
              </Button>
            </a>
            <a href="/opinion-collection">
              <Button variant="secondary" className="bg-white text-primary hover:bg-white/90 text-sm lg:text-base">
                意见征集
              </Button>
            </a>
            <a href="/login">
              <Button variant="secondary" className="bg-white text-primary hover:bg-white/90 text-sm lg:text-base">
                登录
              </Button>
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-4 py-20 pt-20 sm:pt-24 md:pt-28">
        <div className="max-w-5xl mx-auto w-full">
          {/* 视频播放器 */}
          <div className="mb-12 sm:mb-16">
            {loading ? (
              <div className="w-full aspect-video bg-black/50 rounded-2xl flex items-center justify-center">
                <div className="text-white text-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                  <p>加载中...</p>
                </div>
              </div>
            ) : playAuth && videoId ? (
              <AliyunVideoPlayer
                videoId={videoId}
                playAuth={playAuth}
                title="树拍易购宣传视频"
              />
            ) : (
              <div className="w-full aspect-video bg-black/50 rounded-2xl flex items-center justify-center">
                <p className="text-white">视频加载失败，请刷新页面重试</p>
              </div>
            )}
          </div>

          {/* 文字和按钮 */}
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 text-balance">
              数字化赋能
              <br />
              融合创新
            </h1>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-white/90 mb-12 sm:mb-16 max-w-2xl mx-auto text-pretty leading-relaxed">
              为实体制造企业、实体门店和消费者搭建创新的数字化商业生态
              <br />
              让数字技术赋能传统商业，共创美好未来
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <a href="/user-survey">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 bg-transparent w-full sm:w-auto"
                >
                  用户调研
                </Button>
              </a>
              <a href="/opinion-collection">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 bg-transparent w-full sm:w-auto"
                >
                  意见征集
                </Button>
              </a>
              <a href="/chatlink.html" target="_blank" rel="noopener noreferrer">
                <Button size="lg" className="bg-white text-primary hover:bg-white/90 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto">
                  在线客服
                </Button>
              </a>
              {/* 登录按钮已移除
              <a href="/login">
                <Button size="lg" className="bg-white text-orange-500 hover:bg-white/90 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 w-full sm:w-auto">
                  登录
                </Button>
              </a>
              */}
              <a href="/merchant-query">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-white text-white hover:bg-white/10 text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 bg-transparent w-full sm:w-auto"
                >
                  商户查询
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 md:w-[600px] md:h-[600px] bg-white/10 rounded-full blur-3xl" />
      </div>
    </section>
  )
}
