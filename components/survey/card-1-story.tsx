'use client'

import React, { useState } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'

interface Card1StoryProps {
  data: {
    q1?: string
    q1Other?: string
    q2?: string
    q3?: string[]
    q3Other?: string
    q4?: string
  }
  onChange: (data: any) => void
}

export function Card1Story({ data, onChange }: Card1StoryProps) {
  const handleChange = (field: string, value: string | string[]) => {
    onChange({ ...data, [field]: value })
  }

  return (
    <div className="space-y-8">
      {/* 问题1 */}
      <div>
        <label className="block text-lg font-semibold text-gray-800 mb-4">
          1. 您最初是因为什么与树拍结缘的？
        </label>
        <RadioGroup
          value={data.q1 || ''}
          onValueChange={(value: string) => handleChange('q1', value)}
          className="space-y-3"
        >
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="A" id="q1-a" />
            <Label htmlFor="q1-a" className="cursor-pointer flex-1">
              A. 朋友热情推荐
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="B" id="q1-b" />
            <Label htmlFor="q1-b" className="cursor-pointer flex-1">
              B. 被创新的商业模式吸引
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="C" id="q1-c" />
            <Label htmlFor="q1-c" className="cursor-pointer flex-1">
              C. 看好数字店/供应链的未来
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="D" id="q1-d" />
            <Label htmlFor="q1-d" className="cursor-pointer flex-1">
              D. 被创始团队的情怀打动
            </Label>
          </div>
          <div className="flex items-center space-x-2">
            <RadioGroupItem value="E" id="q1-e" />
            <Label htmlFor="q1-e" className="cursor-pointer flex-1">
              E. 其他：
            </Label>
            {data.q1 === 'E' && (
              <input
                type="text"
                value={data.q1Other || ''}
                onChange={(e) => handleChange('q1Other', e.target.value)}
                placeholder="请填写"
                className="flex-1 ml-2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            )}
          </div>
        </RadioGroup>
      </div>

      {/* 问题2 */}
      <div>
        <label className="block text-lg font-semibold text-gray-800 mb-4">
          2. 在树拍的旅程中，最让您难忘的一个瞬间或感受是什么？
        </label>
        <p className="text-sm text-gray-600 mb-3">
          （例如：第一次成功提现的喜悦、在一次活动中认识的新朋友、某个觉得产品特别好的时刻等）
        </p>
        <Textarea
          value={data.q2 || ''}
          onChange={(e) => handleChange('q2', e.target.value)}
          placeholder="请分享您的难忘瞬间..."
          className="min-h-[120px]"
        />
      </div>

      {/* 问题3 */}
      <div>
        <label className="block text-lg font-semibold text-gray-800 mb-4">
          3. 在过去几个月，您为树拍的发声或付出，主要是在哪些方面？（可多选）
        </label>
        <div className="space-y-3">
          {['A', 'B', 'C', 'D', 'E', 'F'].map((option) => {
            const labels: Record<string, string> = {
              A: '线上社群（微信/QQ群）内稳定军心，积极沟通',
              B: '线下与其他用户联动，收集意见，传递信息',
              C: '通过社交媒体（微博、抖音等）发布正面信息',
              D: '主动研究模式，为平台转型提供思路',
              E: '保留了实体门店/门头，等待重启',
              F: '其他：'
            }
            return (
              <div key={option} className="flex items-center space-x-2">
                <Checkbox
                  id={`q3-${option}`}
                  checked={data.q3?.includes(option) || false}
                  onCheckedChange={(checked) => {
                    const current = data.q3 || []
                    const updated = checked
                      ? [...current, option]
                      : current.filter((v) => v !== option)
                    handleChange('q3', updated)
                  }}
                />
                <Label htmlFor={`q3-${option}`} className="cursor-pointer flex-1">
                  {option}. {labels[option]}
                </Label>
                {option === 'F' && data.q3?.includes('F') && (
                  <input
                    type="text"
                    value={data.q3Other || ''}
                    onChange={(e) => handleChange('q3Other', e.target.value)}
                    placeholder="请填写"
                    className="flex-1 ml-2 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* 问题4 - 重点突出 */}
      <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6">
        <h3 className="text-xl font-bold text-orange-900 mb-3">那份难忘的温度</h3>
        <p className="text-gray-700 mb-4">
          除了董事长，在树拍的员工中（例如：客服、市场经理、运营人员等），有没有谁曾给您留下过深刻的印象？可以是因为TA的专业、耐心、热情，或是在困难时期仍与您并肩沟通。请写下TA的姓氏或岗位，并简单说说原因。
        </p>
        <p className="text-sm text-gray-600 mb-4">
          （例如："王客服，在最混乱的时候还能耐心接我电话"、"市场部的小李，每次活动都特别用心"）
        </p>
        <Textarea
          value={data.q4 || ''}
          onChange={(e) => handleChange('q4', e.target.value)}
          placeholder="请写下TA的姓氏或岗位，并简单说说原因..."
          className="min-h-[120px] bg-white"
        />
      </div>
    </div>
  )
}

