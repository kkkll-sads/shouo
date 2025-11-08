'use client'

import React from 'react'

/**
 * 消费者版导语
 */
export function ConsumerIntro() {
  return (
    <div className="text-center space-y-6">
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 font-handwriting">
        共绘蓝图 | 新平台用户体验共创营
      </h2>
      <div className="bg-orange-50 border-2 border-orange-200 rounded-lg p-6 text-left">
        <p className="text-lg text-gray-700 leading-relaxed">
          <strong>亲爱的用户，</strong>
        </p>
        <p className="text-base text-gray-700 leading-relaxed mt-4">
          新平台的灵魂，在于极致的用户体验。而您，作为我们最资深的用户，您的感受和建议至关重要。请担任我们的"首席体验官"，告诉我们，您梦想中的新平台，应该是什么样子？
        </p>
      </div>
    </div>
  )
}

