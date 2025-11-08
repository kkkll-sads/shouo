'use client'

import React from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

interface Card3AboutProps {
  data: {
    q9?: string
    q10?: string
  }
  onChange: (data: any) => void
}

export function Card3About({ data, onChange }: Card3AboutProps) {
  const handleChange = (field: string, value: string) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="space-y-8">
      {/* 问题9 */}
      <div>
        <Label htmlFor="q9" className="block text-lg font-semibold text-gray-800 mb-4">
          9. 您的所在城市是？
        </Label>
        <p className="text-sm text-gray-600 mb-3">（用于规划区域活动、线下据点）</p>
        <Input
          id="q9"
          type="text"
          value={data.q9 || ''}
          onChange={(e) => handleChange('q9', e.target.value)}
          placeholder="请输入您的城市"
          className="w-full"
        />
      </div>

      {/* 问题10 */}
      <div>
        <Label htmlFor="q10" className="block text-lg font-semibold text-gray-800 mb-4">
          10. （可选）如果您愿意与我们进行更深入的交流，请留下您的联系方式。
        </Label>
        <p className="text-sm text-orange-600 font-medium mb-3">选填</p>
        <Input
          id="q10"
          type="text"
          value={data.q10 || ''}
          onChange={(e) => handleChange('q10', e.target.value)}
          placeholder="微信/电话"
          className="w-full"
        />
      </div>
    </div>
  )
}

