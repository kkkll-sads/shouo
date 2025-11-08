'use client'

import React from 'react'
import { Textarea } from '@/components/ui/textarea'

interface Q5OperatorProps {
  value?: string
  onChange: (value: string) => void
}

export function Q5Operator({ value, onChange }: Q5OperatorProps) {
  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        在"透明度"方面，您认为平台对经营者最重要的透明应该体现在哪里？
      </label>
      <p className="text-sm text-gray-600 mb-4">
        （例如：公开平台整体的成本与利润结构？清晰展示每一笔分成的计算逻辑？开放上游供应商的报价？）
      </p>
      <Textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="请分享您的观点..."
        className="min-h-[180px]"
      />
    </div>
  )
}

