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
    { key: 'A', text: '作为积极用户：积极使用产品，提供反馈。' },
    { key: 'B', text: '作为推荐官：愿意向身边的人分享我们的新故事。' },
    { key: 'C', text: '作为区域联络人：负责本地用户的沟通与活动组织。' },
    { key: 'D', text: '作为产品顾问：凭借您的经验，为选品或模式建言献策。' },
    { key: 'E', text: '作为投资人/股东：在有合适方案时，愿意投入资金或资源。' },
    { key: 'F', text: '暂时观望，不做承诺。' },
    { key: 'G', text: '作为城市/区域合伙人，负责本地的市场拓展和运营。', highlight: true },
    { key: 'H', text: '作为新模式的线下体验中心/仓储配送点，提供场地和支持。', highlight: true },
    { key: 'I', text: '作为供应商/服务商，为我本地的优质商品或服务寻求合作。', highlight: true }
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
        您是否愿意在未来以某种形式，继续参与到新事业中？（可多选）
      </label>
      <div className="space-y-4">
        {options.map((option) => (
          <div 
            key={option.key} 
            className={`flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation ${option.highlight ? 'bg-orange-50 border-2 border-orange-200' : ''}`}
          >
            <Checkbox
              id={`q7-${option.key}`}
              checked={value.includes(option.key)}
              onCheckedChange={() => handleToggle(option.key)}
              className="mt-1 flex-shrink-0 w-5 h-5"
            />
            <div className="flex-1 min-w-0">
              <Label htmlFor={`q7-${option.key}`} className="cursor-pointer flex items-baseline gap-2">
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

