'use client'

import React, { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

interface QuestionCardProps {
  icon: string
  title: string
  currentStep: number
  totalSteps: number
  children: React.ReactNode
  onNext?: () => void
  onPrev?: () => void
  showNext?: boolean
  showPrev?: boolean
  nextDisabled?: boolean
  nextText?: string
  prevText?: string
}

/**
 * 通用问题卡片组件
 * 每个问题独立成一张卡片
 */
export function QuestionCard({
  icon,
  title,
  currentStep,
  totalSteps,
  children,
  onNext,
  onPrev,
  showNext = true,
  showPrev = true,
  nextDisabled = false,
  nextText = '下一页',
  prevText = '上一页'
}: QuestionCardProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    // 页面切换时的淡入动画
    setIsAnimating(true)
    const timer = setTimeout(() => setIsAnimating(false), 300)
    return () => clearTimeout(timer)
  }, [currentStep])

  return (
    <div 
      className={`bg-white rounded-lg shadow-lg p-6 sm:p-8 md:p-12 max-w-3xl mx-auto transition-all duration-300 ${
        isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
      }`}
    >
      {/* 卡片头部 */}
      <div className="text-center mb-6 sm:mb-8">
        <div className="text-4xl sm:text-5xl mb-3 sm:mb-4 animate-bounce-subtle">{icon}</div>
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 mb-2 font-handwriting">{title}</h2>
        <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
          <span className="font-medium">{currentStep}</span>
          <span>/</span>
          <span>{totalSteps}</span>
        </div>
      </div>

      {/* 进度条 */}
      <div className="mb-6 sm:mb-8">
        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* 问题内容 */}
      <div className="space-y-6">
        {children}
      </div>

      {/* 导航按钮 */}
      <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200 gap-4">
        {showPrev && onPrev ? (
          <Button
            onClick={onPrev}
            variant="outline"
            className="text-gray-700 border-gray-300 hover:bg-gray-50 min-h-[44px] min-w-[88px] px-4 sm:px-6 py-2 sm:py-3 text-base sm:text-lg touch-manipulation"
          >
            {prevText}
          </Button>
        ) : (
          <div />
        )}
        
        {showNext && onNext && (
          <Button
            onClick={onNext}
            disabled={nextDisabled}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg font-semibold min-h-[44px] min-w-[100px] transition-all duration-200 active:scale-95 touch-manipulation shadow-md hover:shadow-lg"
          >
            {nextText}
          </Button>
        )}
      </div>
    </div>
  )
}
