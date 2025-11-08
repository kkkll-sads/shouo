'use client'

import React from 'react'
import { Textarea } from '@/components/ui/textarea'

interface Q8Props {
  value?: string
  onChange: (value: string) => void
}

export function Q8({ value, onChange }: Q8Props) {
  return (
    <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6">
      <h3 className="text-xl sm:text-2xl font-bold text-orange-900 mb-4 font-handwriting">请为我们指明方向</h3>
      <p className="text-lg text-gray-700 mb-4">
        您认为，新团队最应该继承和发扬老树拍团队身上的哪一种精神或特质？
      </p>
      <Textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="请分享您的想法..."
        className="min-h-[150px] bg-white"
      />
    </div>
  )
}

