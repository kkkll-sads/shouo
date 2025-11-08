'use client'

import React from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface Q10Props {
  value?: string
  onChange: (value: string) => void
}

export function Q10({ value, onChange }: Q10Props) {
  return (
    <div>
      <Label htmlFor="q10" className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        （可选）如果您愿意与我们进行更深入的交流，请留下您的联系方式。
      </Label>
      <p className="text-base text-orange-600 font-medium mb-4">选填</p>
      <Input
        id="q10"
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="微信/电话"
        className="w-full"
      />
    </div>
  )
}

