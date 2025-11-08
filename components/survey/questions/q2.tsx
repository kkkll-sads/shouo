'use client'

import React from 'react'
import { Textarea } from '@/components/ui/textarea'

interface Q2Props {
  value?: string
  onChange: (value: string) => void
}

export function Q2({ value, onChange }: Q2Props) {
  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        在树拍的旅程中，最让您难忘的一个瞬间或感受是什么？
      </label>
      <p className="text-base text-gray-600 mb-4">
        （例如：第一次成功提现的喜悦、在一次活动中认识的新朋友、某个觉得产品特别好的时刻等）
      </p>
      <Textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="请分享您的难忘瞬间..."
        className="min-h-[120px]"
      />
    </div>
  )
}

