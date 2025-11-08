'use client'

import React from 'react'
import { Textarea } from '@/components/ui/textarea'

interface Q6OperatorProps {
  value?: string
  onChange: (value: string) => void
}

export function Q6Operator({ value, onChange }: Q6OperatorProps) {
  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        除了资金，请您具体描述您能为新事业带来的、最独特的核心资源。
      </label>
      <p className="text-sm text-gray-600 mb-4">
        （请务必具体，例如："我在宁波XX商圈有一个可长期使用的80平门店"、"我拥有一支5人的本地社群运营团队"、"我熟悉本地所有大型社区的物业并可合作"）
      </p>
      <Textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="请具体描述..."
        className="min-h-[180px]"
      />
    </div>
  )
}

