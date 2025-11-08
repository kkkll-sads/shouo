'use client'

import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

interface Q7OperatorProps {
  value?: string[]
  onChange: (value: string[]) => void
}

export function Q7Operator({ value = [], onChange }: Q7OperatorProps) {
  const options = [
    { key: 'A', text: '城市/区域总合伙人，负责组建本地团队，开拓市场。' },
    { key: 'B', text: '旗舰体验店店主，提供场地，作为本地的形象和服务中心。' },
    { key: 'C', text: '供应链合作伙伴，为我本地的优质商品或服务资源寻求上行通道。' },
    { key: 'D', text: '顾问，凭借我的经验，为模式设计和区域策略提供咨询。' },
    { key: 'E', text: '我需要看到更详细的方案后再做决定。' }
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
        如果重启，您愿意以何种身份/方式参与？（可多选）
      </label>
      <div className="space-y-4">
        {options.map((option) => (
          <div key={option.key} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
            <Checkbox
              id={`q7-op-${option.key}`}
              checked={value.includes(option.key)}
              onCheckedChange={() => handleToggle(option.key)}
              className="mt-1 flex-shrink-0 w-5 h-5"
            />
            <div className="flex-1 min-w-0">
              <Label htmlFor={`q7-op-${option.key}`} className="cursor-pointer flex items-baseline gap-2">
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

