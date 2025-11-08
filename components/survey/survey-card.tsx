'use client'

import React from 'react'
import { Button } from '@/components/ui/button'

interface SurveyCardProps {
  icon: string
  title: string
  children: React.ReactNode
  currentStep: number
  totalSteps: number
  onNext?: () => void
  onPrev?: () => void
  showNext?: boolean
  showPrev?: boolean
  nextDisabled?: boolean
  nextText?: string
}

export function SurveyCard({
  icon,
  title,
  children,
  currentStep,
  totalSteps,
  onNext,
  onPrev,
  showNext = true,
  showPrev = true,
  nextDisabled = false,
  nextText = '下一步'
}: SurveyCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 md:p-12 max-w-3xl mx-auto">
      {/* 卡片头部 */}
      <div className="text-center mb-8">
        <div className="text-5xl sm:text-6xl mb-4">{icon}</div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2">{title}</h2>
        <div className="flex items-center justify-center gap-2 text-sm text-gray-500">
          <span className="font-medium">{currentStep}</span>
          <span>/</span>
          <span>{totalSteps}</span>
        </div>
      </div>

      {/* 进度条 */}
      <div className="mb-8">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-orange-500 to-orange-600 h-2 rounded-full transition-all duration-300"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      {/* 卡片内容 */}
      <div className="space-y-6 sm:space-y-8">
        {children}
      </div>

      {/* 导航按钮 */}
      <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
        {showPrev && onPrev ? (
          <Button
            onClick={onPrev}
            variant="outline"
            className="text-gray-700 border-gray-300 hover:bg-gray-50"
          >
            上一步
          </Button>
        ) : (
          <div />
        )}
        
        {showNext && onNext && (
          <Button
            onClick={onNext}
            disabled={nextDisabled}
            className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-6 sm:px-8 py-2 sm:py-3 text-base sm:text-lg font-semibold"
          >
            {nextText}
          </Button>
        )}
      </div>
    </div>
  )
}

