'use client'

import React from 'react'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { ChevronUp, ChevronDown } from 'lucide-react'

interface Q1ConsumerProps {
  value?: string[]
  onChange: (value: string[]) => void
}

const options = [
  '生鲜果蔬（产地直发，新鲜便宜）',
  '家居百货（工厂直供，高性价比）',
  '地方特产（各地特色，源头好物）',
  '数码家电（品牌授权，价格优势）',
  '服装鞋帽（设计独特，品质过关）'
]

export function Q1Consumer({ value = [], onChange }: Q1ConsumerProps) {
  const handleToggle = (index: number) => {
    const key = index.toString()
    const newValue = value.includes(key)
      ? value.filter(v => v !== key)
      : [...value, key]
    
    // 限制最多选择3个
    if (newValue.length > 3) {
      const removed = value[0]
      onChange([...newValue.filter(v => v !== removed)])
    } else {
      onChange(newValue)
    }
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
        您最希望在新平台上买到哪一类商品？（请排序您最期待的前3类）
      </label>
      <div className="space-y-4">
        {options.map((text, index) => {
          const selected = value.includes(index.toString())
          const order = selected ? getOrder(index) : 0
          const optionLetter = String.fromCharCode(65 + index)
          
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
                id={`q1-con-${index}`}
                checked={selected}
                onCheckedChange={() => handleToggle(index)}
                disabled={!selected && value.length >= 3}
                className="mt-1 flex-shrink-0 w-5 h-5"
              />
              <div className="flex-1 min-w-0">
                <Label htmlFor={`q1-con-${index}`} className="cursor-pointer flex items-baseline gap-2">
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
      {value.length > 0 && (
        <p className="text-sm text-gray-500 mt-3">
          已选择 {value.length}/3 项，请使用上下箭头调整排序
        </p>
      )}
    </div>
  )
}

