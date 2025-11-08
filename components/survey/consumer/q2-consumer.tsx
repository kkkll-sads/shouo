'use client'

import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

interface Q2ConsumerProps {
  value?: string[]
  onChange: (value: string[]) => void
}

export function Q2Consumer({ value = [], onChange }: Q2ConsumerProps) {
  const options = [
    { key: 'A', text: '价格保护：购买后一段时间内降价，自动退差价。' },
    { key: 'B', text: '会员制：支付合理的年费，享受全年额外折扣和运费券。' },
    { key: 'C', text: '直播溯源：主播直接到工厂、田间地头直播，看得更放心。' },
    { key: 'D', text: '社区拼团：和邻居一起拼单，享受更低价格和便捷提货。' },
    { key: 'E', text: '旧物回收：可用旧商品抵扣一部分新商品金额。' }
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
        什么样的平台功能，能让您的购物体验大大提升？（可多选）
      </label>
      <div className="space-y-4">
        {options.map((option) => (
          <div key={option.key} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
            <Checkbox
              id={`q2-con-${option.key}`}
              checked={value.includes(option.key)}
              onCheckedChange={() => handleToggle(option.key)}
              className="mt-1 flex-shrink-0 w-5 h-5"
            />
            <div className="flex-1 min-w-0">
              <Label htmlFor={`q2-con-${option.key}`} className="cursor-pointer flex items-baseline gap-2">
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

