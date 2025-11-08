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
    { key: 'A', text: '线上社群（微信/QQ群）内稳定军心，积极沟通' },
    { key: 'B', text: '线下与其他用户联动，收集意见，传递信息' },
    { key: 'C', text: '通过社交媒体（微博、抖音等）发布正面信息' },
    { key: 'D', text: '主动研究模式，为平台转型提供思路' },
    { key: 'E', text: '保留了实体门店/门头，等待重启' },
    { key: 'F', text: '其他：' },
    { key: 'G', text: '维持门店运营，承担租金人力成本，等待重启。' },
    { key: 'H', text: '安抚和服务本地用户群，处理本地客诉和沟通。' },
    { key: 'I', text: '为数字店模式转型，主动提供了市场分析和建议。' }
  ]

  const handleToggle = (key: string) => {
    const newValue = value.includes(key)
      ? value.filter(v => v !== key)
      : [...value, key]
    onChange(newValue, key === 'F' ? (otherValue || '') : otherValue)
  }

  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        在过去几个月，您为树拍的发声或付出，主要是在哪些方面？（可多选）
      </label>
      <div className="space-y-4">
        {options.map((option) => (
          <div key={option.key} className={`flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation ${option.key >= 'G' ? 'bg-orange-50 border-2 border-orange-200' : ''}`}>
            <Checkbox
              id={`q3-${option.key}`}
              checked={value.includes(option.key)}
              onCheckedChange={() => handleToggle(option.key)}
              className="mt-1 flex-shrink-0 w-5 h-5"
            />
            <div className="flex-1 min-w-0">
              <Label htmlFor={`q3-${option.key}`} className="cursor-pointer flex items-start gap-2">
                <span className="font-bold text-gray-700 flex-shrink-0">{option.key}.</span>
                <span className="text-gray-800 flex-1">{option.text}</span>
              </Label>
              {option.key === 'F' && value.includes('F') && (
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

