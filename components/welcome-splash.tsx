'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'

interface WelcomeSplashProps {
  isOpen: boolean
  onClose: () => void
  onNext: () => void
}

/**
 * 启动页/封面组件
 * 凤凰涅槃，因你而生
 */
export function WelcomeSplash({ isOpen, onClose, onNext }: WelcomeSplashProps) {
  const router = useRouter()
  
  const handleStart = () => {
    onClose() // 关闭启动页
    router.push('/user-survey') // 跳转到用户调研页面
  }

  const handleOpinionCollection = () => {
    onClose() // 关闭启动页
    router.push('/opinion-collection') // 跳转到意见征集页面
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title=""
      content={
        <div className="relative w-full flex flex-col items-center bg-white min-h-[600px] md:min-h-[800px]">
          {/* 关闭按钮 */}
          <button
            onClick={onNext}
            className="absolute top-4 right-4 z-20 bg-black/50 hover:bg-black/70 active:bg-black/80 text-white rounded-full p-2.5 sm:p-3 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 flex-shrink-0 shadow-lg backdrop-blur-sm border-2 border-white/30 hover:border-white/50 min-w-[44px] min-h-[44px] flex items-center justify-center touch-manipulation"
            aria-label="关闭"
            type="button"
          >
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* 内容区域 */}
          <div className="w-full flex flex-col items-center">
            {/* 顶部logo区域 - 金色渐变背景 */}
            <div className="w-full bg-gradient-to-b from-orange-200 via-orange-100 to-orange-50 px-6 py-8 sm:py-12 md:py-16 flex flex-col items-center">
              {/* 凤凰logo - 使用SVG或大号emoji */}
              <div className="text-7xl sm:text-8xl md:text-9xl mb-4" style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}>
                🔥
              </div>
              
              {/* 标题 */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 font-handwriting">
                凤凰涅槃
              </h1>
            </div>

            {/* 白色波浪分隔区域 */}
            <div className="w-full bg-white relative overflow-hidden">
              {/* 波浪形状分隔线 - 使用SVG波浪 */}
              <div className="absolute top-0 left-0 right-0" style={{ height: '40px' }}>
                <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-full">
                  <path d="M0,60 Q300,20 600,60 T1200,60 L1200,120 L0,120 Z" fill="white" />
                </svg>
              </div>
              
              {/* 主要内容 */}
              <div className="pt-12 pb-16 px-6 text-center relative z-10">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
                  凤凰涅槃, 因你而生
                </h2>
                
                <p className="text-base sm:text-lg md:text-xl text-gray-700 mb-8">
                  致树拍用户们的一封《家书》
                </p>
                
                <div className="space-y-2 text-sm sm:text-base md:text-lg text-gray-600 mb-16">
                  <p>希望之光,温暖前行</p>
                  <p>真诚对话,共赴新生</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* 按钮区域 - 固定在底部，PC端往下移动 */}
          <div className="absolute bottom-0 left-0 right-0 z-10 w-full flex flex-col items-center gap-3 sm:gap-4 pb-4 sm:pb-6 md:pb-12 lg:pb-16 xl:pb-20 pointer-events-none">
            <div className="pointer-events-auto flex flex-col items-center gap-3 sm:gap-4 w-full max-w-[90%]">
              <Button
                onClick={handleStart}
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-base sm:text-lg md:text-xl lg:text-2xl font-bold px-6 sm:px-8 md:px-12 lg:px-16 py-3 sm:py-4 md:py-5 lg:py-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
              >
                开始用户调研
              </Button>
              <Button
                onClick={handleOpinionCollection}
                size="lg"
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-base sm:text-lg md:text-xl lg:text-2xl font-bold px-6 sm:px-8 md:px-12 lg:px-16 py-3 sm:py-4 md:py-5 lg:py-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 w-full sm:w-auto"
              >
                开始提交意见
              </Button>
            </div>
          </div>
        </div>
      }
      showCloseButton={false}
      showOverlay={true}
      closeOnOverlayClick={false}
      animated={true}
      maxWidth="max-w-md sm:max-w-lg md:max-w-xl lg:max-w-2xl xl:max-w-[1200px]"
      className="welcome-splash-modal !overflow-hidden !max-h-none"
    />
  )
}

