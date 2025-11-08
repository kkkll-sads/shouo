'use client'

import { useState } from 'react'
import { Play, X } from 'lucide-react'

interface VideoPlayerProps {
  videoUrl?: string
  title?: string
  description?: string
  thumbnailUrl?: string
}

export function VideoPlayer({
  videoUrl = 'https://www.youtube.com/embed/dQw4w9WgXcQ',
  title = '树拍易购宣传视频',
  description = '了解树拍易购如何赋能实体经济，推动数字化转型',
  thumbnailUrl = '/placeholder.jpg'
}: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  return (
    <div className="w-full">
      <div className="max-w-4xl mx-auto">
        {/* 视频容器 */}
        <div className="relative w-full">
          {/* 视频播放器 */}
          <div className={`relative bg-black rounded-2xl overflow-hidden shadow-2xl ${isFullscreen ? 'fixed inset-0 z-50 rounded-none' : ''}`}>
            {/* 视频 iframe */}
            <div className={`relative w-full ${isFullscreen ? 'h-screen' : 'aspect-video'}`}>
              {isPlaying ? (
                <>
                  {/* YouTube 嵌入 */}
                  <iframe
                    className="w-full h-full"
                    src={`${videoUrl}?autoplay=1`}
                    title={title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  
                  {/* 关闭全屏按钮 */}
                  {isFullscreen && (
                    <button
                      onClick={() => setIsFullscreen(false)}
                      className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/70 text-white p-2 rounded-lg transition"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  )}
                </>
              ) : (
                <>
                  {/* 缩略图 */}
                  <img
                    src={thumbnailUrl}
                    alt={title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* 播放按钮覆盖层 */}
                  <div className="absolute inset-0 bg-black/40 hover:bg-black/50 transition flex items-center justify-center cursor-pointer group">
                    <button
                      onClick={() => setIsPlaying(true)}
                      className="bg-orange-600 hover:bg-orange-700 text-white p-4 rounded-full transition transform group-hover:scale-110"
                    >
                      <Play className="w-8 h-8 fill-current" />
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* 全屏按钮 */}
            {isPlaying && !isFullscreen && (
              <button
                onClick={() => setIsFullscreen(true)}
                className="absolute bottom-4 right-4 bg-black/50 hover:bg-black/70 text-white px-4 py-2 rounded-lg transition text-sm font-semibold"
              >
                全屏
              </button>
            )}
          </div>



        </div>
      </div>
    </div>
  )
}

