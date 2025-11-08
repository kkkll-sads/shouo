'use client'

import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { ChevronUp, ChevronDown } from 'lucide-react'

interface Q5Props {
  value?: string[]
  onChange: (value: string[]) => void
}

const options = [
  '绝对透明：财务、运营数据对核心伙伴部分公开',
  '长期稳定：不追求暴利，但求稳健可持续发展',
  '共同治理：核心伙伴能对重大决策提出建议并监督',
  '极致性价比：能获得真正实惠优质的产品/服务',
  '事业归属：有机会成为股东、合伙人，共享成长红利'
]

export function Q5({ value = [], onChange }: Q5Props) {
  const handleToggle = (index: number) => {
    const key = index.toString()
    const newValue = value.includes(key)
      ? value.filter(v => v !== key)
      : [...value, key]
    onChange(newValue)
  }

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const key = index.toString()
    const currentIndex = value.indexOf(key)
    if (currentIndex === -1) return

    const newValue = [...value]
    if (direction === 'up' && currentIndex > 0) {
      [newValue[currentIndex - 1], newValue[currentIndex]] = [newValue[currentIndex], newValue[currentIndex - 1]]
    } else if (direction === 'down' && currentIndex < newValue.length - 1) {
      [newValue[currentIndex], newValue[currentIndex + 1]] = [newValue[currentIndex + 1], newValue[currentIndex]]
    }
    onChange(newValue)
  }

  const getOrder = (index: number) => {
    const key = index.toString()
    return value.indexOf(key) + 1
  }

  return (
    <div>
      <label className="block text-xl sm:text-2xl font-bold text-gray-800 mb-6 font-handwriting">
        如果启动"新树拍"（暂定名），您最看重以下哪些价值？（请排序：1为最重要，以此类推）
      </label>
      <div className="space-y-4">
        {options.map((text, index) => {
          const selected = value.includes(index.toString())
          const order = selected ? getOrder(index) : 0
          const optionLetter = String.fromCharCode(65 + index) // A, B, C, D, E
          
          return (
            <div
              key={index}
              className={`flex items-start gap-3 p-4 border-2 rounded-lg transition-all hover:bg-gray-50 touch-manipulation ${
                selected
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <Checkbox
                id={`q5-${index}`}
                checked={selected}
                onCheckedChange={() => handleToggle(index)}
                className="mt-1 flex-shrink-0 w-5 h-5"
              />
              <div className="flex-1 min-w-0">
                <Label htmlFor={`q5-${index}`} className="cursor-pointer flex items-baseline gap-2">
                  <span className="font-bold text-gray-700 flex-shrink-0 leading-none">{optionLetter}.</span>
                  <span className="text-gray-800 flex-1 leading-relaxed">{text}</span>
                </Label>
              </div>
              {selected && (
                <div className="flex items-center gap-2 flex-shrink-0">
                  <span className="text-orange-600 font-semibold min-w-[40px] text-center">
                    #{order}
                  </span>
                  <div className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => handleMove(index, 'up')}
                      disabled={order === 1}
                      className="disabled:opacity-30 hover:bg-gray-200 rounded p-1"
                    >
                      <ChevronUp className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMove(index, 'down')}
                      disabled={order === value.length}
                      className="disabled:opacity-30 hover:bg-gray-200 rounded p-1"
                    >
                      <ChevronDown className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}

