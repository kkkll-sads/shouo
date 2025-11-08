'use client'

import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

interface Q6ConsumerProps {
  value?: string[]
  onChange: (value: string[]) => void
}

export function Q6Consumer({ value = [], onChange }: Q6ConsumerProps) {
  const options = [
    { key: 'A', text: '推荐官：分享好东西给朋友，获得奖励。' },
    { key: 'B', text: '社群团长：负责我所在小区的社群维护和订单整理。' },
    { key: 'C', text: '内容创作者：拍摄开箱、好物分享视频。' },
    { key: 'D', text: '意见领袖：积极参与调研和问卷，持续提供反馈。' },
    { key: 'E', text: '暂时只想作为安静购物的用户。' }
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
        除了购物，您是否愿意以其他形式参与新平台？（可多选）
      </label>
      <div className="space-y-4">
        {options.map((option) => (
          <div key={option.key} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
            <Checkbox
              id={`q6-con-${option.key}`}
              checked={value.includes(option.key)}
              onCheckedChange={() => handleToggle(option.key)}
              className="mt-1 flex-shrink-0 w-5 h-5"
            />
            <div className="flex-1 min-w-0">
              <Label htmlFor={`q6-con-${option.key}`} className="cursor-pointer flex items-baseline gap-2">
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

