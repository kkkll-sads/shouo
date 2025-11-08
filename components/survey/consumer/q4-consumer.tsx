'use client'

import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

interface Q4ConsumerProps {
  value?: string[]
  onChange: (value: string[]) => void
}

export function Q4Consumer({ value = [], onChange }: Q4ConsumerProps) {
  const options = [
    { key: 'A', text: '产品评测官：免费抢先体验新品，提交评测报告。' },
    { key: 'B', text: '定价委员会：对部分商品的定价提出建议。' },
    { key: 'C', text: '活动策划组：参与策划自己喜欢的平台营销活动。' },
    { key: 'D', text: '公开建议墙：我的建议和平台的回复都对所有人公开。' }
  ]

  const handleToggle = (key: string) => {
    const newValue = value.includes(key)
      ? value.filter(v => v !== key)
      : [...value, key]
    onChange(newValue)
  }

  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        您最愿意参与哪种形式的"共同治理"？（可多选）
      </label>
      <div className="space-y-4">
        {options.map((option) => (
          <div key={option.key} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
            <Checkbox
              id={`q4-con-${option.key}`}
              checked={value.includes(option.key)}
              onCheckedChange={() => handleToggle(option.key)}
              className="mt-1 flex-shrink-0 w-5 h-5"
            />
            <div className="flex-1 min-w-0">
              <Label htmlFor={`q4-con-${option.key}`} className="cursor-pointer flex items-baseline gap-2">
                <span className="font-bold text-gray-700 flex-shrink-0 leading-none">{option.key}.</span>
                <span className="text-gray-800 flex-1 leading-relaxed">{option.text}</span>
              </Label>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

