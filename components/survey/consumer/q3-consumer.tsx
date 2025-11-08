'use client'

import React from 'react'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'

interface Q3ConsumerProps {
  value?: string
  onChange: (value: string) => void
}

export function Q3Consumer({ value, onChange }: Q3ConsumerProps) {
  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        您认为新平台在"透明度"上，必须做到哪一点，才能让您完全放心？
      </label>
      <RadioGroup
        value={value || ''}
        onValueChange={(val: string) => onChange(val)}
        className="space-y-4"
      >
        {[
          { value: 'A', text: '财务透明：定期公布平台盈利情况和"用户补偿基金"的流水。' },
          { value: 'B', text: '供应链透明：重要商品全程直播生产、仓储、物流过程。' },
          { value: 'C', text: '规则透明：所有活动规则、奖励机制简单清晰，无隐藏条款。' },
          { value: 'D', text: '数据透明：我可随时查看我的数据如何被使用，并决定是否共享。' }
        ].map((option) => (
          <div key={option.value} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
            <RadioGroupItem value={option.value} id={`q3-con-${option.value}`} className="mt-1 flex-shrink-0 w-5 h-5" />
            <div className="flex-1 min-w-0">
              <Label htmlFor={`q3-con-${option.value}`} className="cursor-pointer flex items-baseline gap-2">
                <span className="font-bold text-gray-700 flex-shrink-0 leading-none">{option.value}.</span>
                <span className="text-gray-800 flex-1 leading-relaxed">{option.text}</span>
              </Label>
            </div>
          </div>
        ))}
      </RadioGroup>
    </div>
  )
}

