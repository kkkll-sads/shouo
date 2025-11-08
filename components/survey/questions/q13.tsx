'use client'

import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

interface Q13Props {
  value?: string[]
  onChange: (value: string[]) => void
}

export function Q13({ value = [], onChange }: Q13Props) {
  const options = [
    { key: 'A', text: '场地资源：我拥有/可以找到性价比高的线下门店或仓库。' },
    { key: 'B', text: '本地团队：我拥有一支有战斗力的本地运营或地推团队。' },
    { key: 'C', text: '地方政府关系：我与本地的工商、社区等有良好关系。' },
    { key: 'D', text: '本地供应链：我熟悉本地的特产、货源或制造商。' },
    { key: 'E', text: '本地用户群体：我拥有一个信任我的本地用户社群。' }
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
        除了资金，您认为您能为新事业带来的最独特的三大资源是什么？（可多选）
      </label>
      <div className="space-y-4">
        {options.map((option) => (
          <div key={option.key} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
            <Checkbox
              id={`q13-${option.key}`}
              checked={value.includes(option.key)}
              onCheckedChange={() => handleToggle(option.key)}
              className="mt-1 flex-shrink-0 w-5 h-5"
            />
            <div className="flex-1 min-w-0">
              <Label htmlFor={`q13-${option.key}`} className="cursor-pointer flex items-baseline gap-2">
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

