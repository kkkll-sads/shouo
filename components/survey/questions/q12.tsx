'use client'

import React from 'react'
import { Textarea } from '@/components/ui/textarea'

interface Q12Props {
  value?: string
  onChange: (value: string) => void
}

export function Q12({ value, onChange }: Q12Props) {
  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        如果设计一个全新的、可持续发展的线下门店合作模式，您认为必须满足哪三个条件？
      </label>
      <p className="text-sm text-gray-600 mb-4">
        （例如：轻资产投入、总部精准引流、清晰的利润分成模式、权责明晰…）
      </p>
      <Textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="请列出三个条件..."
        className="min-h-[150px]"
      />
    </div>
  )
}

