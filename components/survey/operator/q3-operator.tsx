'use client'

import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

interface Q3OperatorProps {
  value?: string[]
  otherValue?: string
  onChange: (value: string[], otherValue?: string) => void
}

export function Q3Operator({ value = [], otherValue, onChange }: Q3OperatorProps) {
  const options = [
    { key: 'A', text: '本地生活服务（如团购餐饮、酒店）' },
    { key: 'B', text: '社区团购与次日达服务' },
    { key: 'C', text: '供应链金融服务（为本地小b端提供小额贷款）' },
    { key: 'D', text: '广告与营销服务（帮助本地品牌推广）' },
    { key: 'E', text: '其他：' }
  ]

  const handleToggle = (key: string) => {
    const newValue = value.includes(key)
      ? value.filter(v => v !== key)
      : [...value, key]
    onChange(newValue, key === 'E' ? (otherValue || '') : otherValue)
  }

  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        除了传统的电商销售，您认为我们共同可以开拓哪些新的盈利业务？（可多选）
      </label>
      <div className="space-y-4">
        {options.map((option) => (
          <div key={option.key} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
            <Checkbox
              id={`q3-op-${option.key}`}
              checked={value.includes(option.key)}
              onCheckedChange={() => handleToggle(option.key)}
              className="mt-1 flex-shrink-0 w-5 h-5"
            />
            <div className="flex-1 min-w-0">
              <Label htmlFor={`q3-op-${option.key}`} className="cursor-pointer flex items-baseline gap-2">
                <span className="font-bold text-gray-700 flex-shrink-0 leading-none">{option.key}.</span>
                <span className="text-gray-800 flex-1 leading-relaxed">{option.text}</span>
              </Label>
              {option.key === 'E' && value.includes('E') && (
                <Input
                  type="text"
                  value={otherValue || ''}
                  onChange={(e) => onChange(value, e.target.value)}
                  placeholder="请填写"
                  className="w-full mt-2 ml-6"
                />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

