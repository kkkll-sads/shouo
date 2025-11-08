'use client'

import React from 'react'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'

interface Q6Props {
  value?: string
  onChange: (value: string) => void
}

export function Q6({ value, onChange }: Q6Props) {
  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        对于您在原平台的权益，您更倾向于哪种未来的解决思路？
      </label>
      <RadioGroup
        value={value || ''}
        onValueChange={(val: string) => onChange(val)}
        className="space-y-4"
      >
        {[
          { value: 'A', text: '优先现金回馈：希望新业务盈利后，优先以现金形式分期返还。' },
          { value: 'B', text: '权益转换：愿意将大部分债权转换为新公司的股权或高级会员身份，着眼于长期回报。' },
          { value: 'C', text: '消费抵扣：在新业务中，通过消费券、折扣等形式逐步抵扣。' },
          { value: 'D', text: '听由平台设计公平方案，我愿意配合。' }
        ].map((option) => (
          <div key={option.value} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
            <RadioGroupItem value={option.value} id={`q6-${option.value}`} className="mt-1 flex-shrink-0 w-5 h-5" />
            <div className="flex-1 min-w-0">
              <Label htmlFor={`q6-${option.value}`} className="cursor-pointer flex items-baseline gap-2">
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

