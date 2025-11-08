'use client'

import React from 'react'
import { Textarea } from '@/components/ui/textarea'

interface Q1OperatorProps {
  value?: string
  onChange: (value: string) => void
}

export function Q1Operator({ value, onChange }: Q1OperatorProps) {
  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        在您看来，原"数字店"或代理模式最根本的缺陷是什么？如果请您设计一个新模型，它的核心原则应该是什么？
      </label>
      <p className="text-sm text-gray-600 mb-4">
        （例如：避免囤货、总部与门店权责对等、利润分配即时透明…）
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

