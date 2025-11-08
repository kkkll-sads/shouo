'use client'

import React from 'react'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

interface Q1Props {
  value?: string
  otherValue?: string
  onChange: (value: string, otherValue?: string) => void
}

export function Q1({ value, otherValue, onChange }: Q1Props) {
  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        您最初是因为什么与树拍结缘的？
      </label>
      <RadioGroup
        value={value || ''}
        onValueChange={(val: string) => {
          if (val === 'E') {
            onChange(val, otherValue || '')
          } else {
            onChange(val)
          }
        }}
        className="space-y-4"
      >
        <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
          <RadioGroupItem value="A" id="q1-a" className="mt-1 flex-shrink-0 w-5 h-5" />
          <div className="flex-1 min-w-0">
            <Label htmlFor="q1-a" className="cursor-pointer flex items-baseline gap-2">
              <span className="font-bold text-gray-700 flex-shrink-0 leading-none">A.</span>
              <span className="text-gray-800 flex-1 leading-relaxed">朋友热情推荐</span>
            </Label>
          </div>
        </div>
        <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
          <RadioGroupItem value="B" id="q1-b" className="mt-1 flex-shrink-0 w-5 h-5" />
          <div className="flex-1 min-w-0">
            <Label htmlFor="q1-b" className="cursor-pointer flex items-baseline gap-2">
              <span className="font-bold text-gray-700 flex-shrink-0 leading-none">B.</span>
              <span className="text-gray-800 flex-1 leading-relaxed">被创新的商业模式吸引</span>
            </Label>
          </div>
        </div>
        <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
          <RadioGroupItem value="C" id="q1-c" className="mt-1 flex-shrink-0 w-5 h-5" />
          <div className="flex-1 min-w-0">
            <Label htmlFor="q1-c" className="cursor-pointer flex items-baseline gap-2">
              <span className="font-bold text-gray-700 flex-shrink-0 leading-none">C.</span>
              <span className="text-gray-800 flex-1 leading-relaxed">看好数字店/供应链的未来</span>
            </Label>
          </div>
        </div>
        <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
          <RadioGroupItem value="D" id="q1-d" className="mt-1 flex-shrink-0 w-5 h-5" />
          <div className="flex-1 min-w-0">
            <Label htmlFor="q1-d" className="cursor-pointer flex items-baseline gap-2">
              <span className="font-bold text-gray-700 flex-shrink-0 leading-none">D.</span>
              <span className="text-gray-800 flex-1 leading-relaxed">被创始团队的情怀打动</span>
            </Label>
          </div>
        </div>
        <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
          <RadioGroupItem value="E" id="q1-e" className="mt-1 flex-shrink-0 w-5 h-5" />
          <div className="flex-1 min-w-0">
            <Label htmlFor="q1-e" className="cursor-pointer flex items-baseline gap-2 mb-2">
              <span className="font-bold text-gray-700 flex-shrink-0 leading-none">E.</span>
              <span className="text-gray-800 flex-1 leading-relaxed">其他：</span>
            </Label>
            {value === 'E' && (
              <Input
                type="text"
                value={otherValue || ''}
                onChange={(e) => onChange('E', e.target.value)}
                placeholder="请填写"
                className="w-full ml-6"
              />
            )}
          </div>
        </div>
      </RadioGroup>
    </div>
  )
}

