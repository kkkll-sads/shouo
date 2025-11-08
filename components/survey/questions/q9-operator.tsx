'use client'

import React from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface Q9OperatorProps {
  value?: string
  onChange: (value: string) => void
}

export function Q9Operator({ value, onChange }: Q9OperatorProps) {
  return (
    <div>
      <Label htmlFor="q9" className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        您的数字店所在城市是？
      </Label>
      <p className="text-base text-gray-600 mb-4">（用于规划区域活动、线下据点）</p>
      <Input
        id="q9"
        type="text"
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="请输入您的数字店所在城市"
        className="w-full"
      />
    </div>
  )
}

