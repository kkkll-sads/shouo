'use client'

import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'

interface Q2OperatorProps {
  value?: string[]
  onChange: (value: string[]) => void
}

export function Q2Operator({ value = [], onChange }: Q2OperatorProps) {
  const options = [
    { key: 'A', text: '清晰高佣模式：每一笔销售都获得明确且高于行业水平的即时佣金。' },
    { key: 'B', text: '股权绑定模式：接受短期内适度让利，以换取新公司有吸引力的股权或期权，共享长期价值。' },
    { key: 'C', text: '区域合伙模式：在我负责的区域內，享有深度运营权，并与平台按利润进行分成。' },
    { key: 'D', text: '服务赋能模式：平台收取基础服务费，我通过提供本地化配送、售后、社群运营等增值服务来盈利。' }
  ]

  const handleToggle = (key: string) => {
    const newValue = value.includes(key)
      ? value.filter(v => v !== key)
      : [...value, key]
    
    // 限制最多选择2个
    if (newValue.length > 2) {
      // 移除最早选择的选项
      const removed = value[0]
      onChange([...newValue.filter(v => v !== removed)])
    } else {
      onChange(newValue)
    }
  }

  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        新平台的利益分配机制，如何才能最大程度地激励您这样的经营者？（请选择您最认可的两种模式）
      </label>
      <div className="space-y-4">
        {options.map((option) => (
          <div key={option.key} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors touch-manipulation">
            <Checkbox
              id={`q2-op-${option.key}`}
              checked={value.includes(option.key)}
              onCheckedChange={() => handleToggle(option.key)}
              disabled={!value.includes(option.key) && value.length >= 2}
              className="mt-1 flex-shrink-0 w-5 h-5"
            />
            <div className="flex-1 min-w-0">
              <Label htmlFor={`q2-op-${option.key}`} className="cursor-pointer flex items-baseline gap-2">
                <span className="font-bold text-gray-700 flex-shrink-0 leading-none">{option.key}.</span>
                <span className="text-gray-800 flex-1 leading-relaxed">{option.text}</span>
              </Label>
            </div>
          </div>
        ))}
      </div>
      {value.length > 0 && (
        <p className="text-sm text-gray-500 mt-3">
          已选择 {value.length}/2 项
        </p>
      )}
    </div>
  )
}

