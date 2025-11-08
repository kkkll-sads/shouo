'use client'

import React from 'react'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { ChevronUp, ChevronDown } from 'lucide-react'

interface Card2FutureProps {
  data: {
    q5?: string[]
    q6?: string
    q7?: string[]
    q8?: string
  }
  onChange: (data: any) => void
}

const q5Options = [
  '绝对透明：财务、运营数据对核心伙伴部分公开',
  '长期稳定：不追求暴利，但求稳健可持续发展',
  '共同治理：核心伙伴能对重大决策提出建议并监督',
  '极致性价比：能获得真正实惠优质的产品/服务',
  '事业归属：有机会成为股东、合伙人，共享成长红利'
]

export function Card2Future({ data, onChange }: Card2FutureProps) {
  const handleChange = (field: string, value: string | string[]) => {
    onChange({ ...data, [field]: value })
  }

  const handleToggleQ5 = (index: number) => {
    const items = data.q5 || []
    const option = index.toString()
    if (items.includes(option)) {
      // 如果已选中，移除
      handleChange('q5', items.filter((i) => i !== option))
    } else {
      // 如果未选中，添加到末尾（按选择顺序排序）
      handleChange('q5', [...items, option])
    }
  }

  const handleMoveQ5 = (index: number, direction: 'up' | 'down') => {
    const items = data.q5 || []
    const currentIndex = items.indexOf(index.toString())
    if (currentIndex === -1) return

    const newItems = [...items]
    if (direction === 'up' && currentIndex > 0) {
      [newItems[currentIndex - 1], newItems[currentIndex]] = [newItems[currentIndex], newItems[currentIndex - 1]]
    } else if (direction === 'down' && currentIndex < newItems.length - 1) {
      [newItems[currentIndex], newItems[currentIndex + 1]] = [newItems[currentIndex + 1], newItems[currentIndex]]
    }
    handleChange('q5', newItems)
  }

  const getQ5Order = () => {
    const items = data.q5 || []
    return q5Options.map((_, index) => ({
      text: q5Options[index],
      index: index,
      selected: items.includes(index.toString()),
      order: items.indexOf(index.toString()) + 1
    }))
  }

  return (
    <div className="space-y-8">
      {/* 问题5 - 排序题 */}
      <div>
        <label className="block text-lg font-semibold text-gray-800 mb-4">
          5. 如果启动"新树拍"（暂定名），您最看重以下哪些价值？（请排序：1为最重要，以此类推）
        </label>
        <div className="space-y-3">
          {getQ5Order().map((item) => (
            <div
              key={item.index}
              className={`flex items-center gap-3 p-4 border-2 rounded-lg transition-all ${
                item.selected
                  ? 'border-orange-500 bg-orange-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <Checkbox
                id={`q5-${item.index}`}
                checked={item.selected}
                onCheckedChange={() => handleToggleQ5(item.index)}
              />
              <Label htmlFor={`q5-${item.index}`} className="cursor-pointer flex-1">
                {item.text}
              </Label>
              {item.selected && (
                <div className="flex items-center gap-2">
                  <span className="text-orange-600 font-semibold min-w-[40px]">
                    #{item.order}
                  </span>
                  <div className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => handleMoveQ5(item.index, 'up')}
                      disabled={item.order === 1}
                      className="disabled:opacity-30"
                    >
                      <ChevronUp className="w-4 h-4 text-gray-600" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleMoveQ5(item.index, 'down')}
                      disabled={item.order === data.q5?.length}
                      className="disabled:opacity-30"
                    >
                      <ChevronDown className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 问题6 */}
      <div>
        <label className="block text-lg font-semibold text-gray-800 mb-4">
          6. 对于您在原平台的权益，您更倾向于哪种未来的解决思路？
        </label>
        <RadioGroup
          value={data.q6 || ''}
          onValueChange={(value: string) => handleChange('q6', value)}
          className="space-y-3"
        >
          {[
            { value: 'A', text: '优先现金回馈：希望新业务盈利后，优先以现金形式分期返还。' },
            { value: 'B', text: '权益转换：愿意将大部分债权转换为新公司的股权或高级会员身份，着眼于长期回报。' },
            { value: 'C', text: '消费抵扣：在新业务中，通过消费券、折扣等形式逐步抵扣。' },
            { value: 'D', text: '听由平台设计公平方案，我愿意配合。' }
          ].map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <RadioGroupItem value={option.value} id={`q6-${option.value}`} />
              <Label htmlFor={`q6-${option.value}`} className="cursor-pointer flex-1">
                {option.value}. {option.text}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* 问题7 */}
      <div>
        <label className="block text-lg font-semibold text-gray-800 mb-4">
          7. 您是否愿意在未来以某种形式，继续参与到新事业中？（可多选）
        </label>
        <div className="space-y-3">
          {[
            { value: 'A', text: '作为积极用户：积极使用产品，提供反馈。' },
            { value: 'B', text: '作为推荐官：愿意向身边的人分享我们的新故事。' },
            { value: 'C', text: '作为区域联络人：负责本地用户的沟通与活动组织。' },
            { value: 'D', text: '作为产品顾问：凭借您的经验，为选品或模式建言献策。' },
            { value: 'E', text: '作为投资人/股东：在有合适方案时，愿意投入资金或资源。' },
            { value: 'F', text: '暂时观望，不做承诺。' }
          ].map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <Checkbox
                id={`q7-${option.value}`}
                checked={data.q7?.includes(option.value) || false}
                onCheckedChange={(checked) => {
                  const current = data.q7 || []
                  const updated = checked
                    ? [...current, option.value]
                    : current.filter((v) => v !== option.value)
                  handleChange('q7', updated)
                }}
              />
              <Label htmlFor={`q7-${option.value}`} className="cursor-pointer flex-1">
                {option.value}. {option.text}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* 问题8 - 重点突出 */}
      <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6">
        <h3 className="text-xl font-bold text-orange-900 mb-3">请为我们指明方向</h3>
        <p className="text-gray-700 mb-4">
          您认为，新团队最应该继承和发扬老树拍团队身上的哪一种精神或特质？
        </p>
        <Textarea
          value={data.q8 || ''}
          onChange={(e) => handleChange('q8', e.target.value)}
          placeholder="请分享您的想法..."
          className="min-h-[150px] bg-white"
        />
      </div>
    </div>
  )
}

