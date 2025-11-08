'use client'

import React from 'react'
import { Textarea } from '@/components/ui/textarea'

interface Q11Props {
  value?: string
  onChange: (value: string) => void
}

export function Q11({ value, onChange }: Q11Props) {
  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        在您看来，原"数字店"模式最根本的问题出在哪儿？
      </label>
      <Textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="请分享您的观点..."
        className="min-h-[150px]"
      />
    </div>
  )
}

