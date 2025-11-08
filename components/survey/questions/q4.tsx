'use client'

import React from 'react'
import { Textarea } from '@/components/ui/textarea'

interface Q4Props {
  value?: string
  onChange: (value: string) => void
}

export function Q4({ value, onChange }: Q4Props) {
  return (
    <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6">
      <h3 className="text-xl sm:text-2xl font-bold text-orange-900 mb-4 font-handwriting">那份难忘的温度</h3>
      <p className="text-lg text-gray-700 mb-4">
        除了董事长，在树拍的员工中（例如：客服、市场经理、运营人员等），有没有谁曾给您留下过深刻的印象？可以是因为TA的专业、耐心、热情，或是在困难时期仍与您并肩沟通。请写下TA的姓氏或岗位，并简单说说原因。
      </p>
      <p className="text-base text-gray-600 mb-4">
        （例如："王客服，在最混乱的时候还能耐心接我电话"、"市场部的小李，每次活动都特别用心"）
      </p>
      <Textarea
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        placeholder="请写下TA的姓氏或岗位，并简单说说原因..."
        className="min-h-[120px] bg-white"
      />
    </div>
  )
}

