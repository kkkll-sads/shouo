'use client'

import React from 'react'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'

interface UserTypeSelectorProps {
  onSelect: (userType: 'consumer' | 'operator') => void
}

/**
 * 用户类型选择器（前置筛选问题）
 */
export function UserTypeSelector({ onSelect }: UserTypeSelectorProps) {
  const [selectedType, setSelectedType] = React.useState<string>('')

  const handleNext = () => {
    if (selectedType === 'A') {
      onSelect('consumer')
    } else if (selectedType === 'B') {
      onSelect('operator')
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 md:p-12 max-w-3xl mx-auto">
      {/* 卡片头部 */}
      <div className="text-center mb-8">
        <div className="text-5xl sm:text-6xl mb-4">🎯</div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 font-handwriting">
          请选择您的身份
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          这将帮助我们为您提供更合适的调研内容
        </p>
      </div>

      {/* 问题内容 */}
      <div className="space-y-6 mb-8">
        <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
          请问您在原树拍易购平台的身份更接近于？
        </label>
        
        <RadioGroup
          value={selectedType}
          onValueChange={(value: string) => setSelectedType(value)}
          className="space-y-4"
        >
          <div className="flex items-start gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation border-2 border-gray-200 hover:border-orange-300">
            <RadioGroupItem value="A" id="type-a" className="mt-1 flex-shrink-0 w-5 h-5" />
            <div className="flex-1 min-w-0">
              <Label htmlFor="type-a" className="cursor-pointer flex items-baseline gap-2">
                <span className="font-bold text-gray-700 flex-shrink-0 leading-none">A.</span>
                <span className="text-gray-800 flex-1 text-lg leading-relaxed">
                  主要是购物和参与活动的 <strong>消费者</strong>
                </span>
              </Label>
            </div>
          </div>
          
          <div className="flex items-start gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation border-2 border-gray-200 hover:border-orange-300">
            <RadioGroupItem value="B" id="type-b" className="mt-1 flex-shrink-0 w-5 h-5" />
            <div className="flex-1 min-w-0">
              <Label htmlFor="type-b" className="cursor-pointer flex items-baseline gap-2">
                <span className="font-bold text-gray-700 flex-shrink-0 leading-none">B.</span>
                <span className="text-gray-800 flex-1 text-lg leading-relaxed">
                  拥有/运营树拍数字店，或是区域合作伙伴的 <strong>经营者</strong>
                </span>
              </Label>
            </div>
          </div>
        </RadioGroup>
      </div>

      {/* 按钮 */}
      <div className="flex justify-center">
        <Button
          onClick={handleNext}
          disabled={!selectedType}
          className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 sm:px-12 py-3 sm:py-4 text-lg sm:text-xl font-semibold min-h-[50px] sm:min-h-[60px] min-w-[200px] transition-all duration-200 active:scale-95 touch-manipulation shadow-md hover:shadow-lg"
        >
          继续
        </Button>
      </div>
    </div>
  )
}

