'use client'

import { useState, useEffect } from 'react'
import { CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/footer'
import { useVisitTracker } from '@/hooks/use-visit-tracker'
import { Checkbox } from '@/components/ui/checkbox'
import { UserTypeSelector } from '@/components/survey/user-type-selector'

type UserType = 'consumer' | 'operator' | null
type SurveyStep = 'intro' | 'user-type' | 'form' | 'success'

interface OpinionData {
  userType?: UserType
  selectedDirections: string[] // 选择的方向 ['direction1', 'direction2', 'direction3', 'direction4']
  direction1?: string // 关于旧账与新篇
  direction2?: string // 关于信任与透明
  direction3?: string // 关于模式与产品
  direction4?: string // 关于参与和角色
  freeText?: string // 第二部分：无所不谈
}

const directions = [
  {
    id: 'direction1',
    title: '关于旧账与新篇',
    description: '我想谈谈如何处理原平台的权益问题',
    hint: '（例如：我希望如何补偿、我能接受哪种方案、我的底线是什么…）'
  },
  {
    id: 'direction2',
    title: '关于信任与透明',
    description: '我想谈谈如何重建信任',
    hint: '（例如：平台必须做到哪一点我才能放心、我希望如何参与监督…）'
  },
  {
    id: 'direction3',
    title: '关于模式与产品',
    description: '我想谈谈新平台应该做什么生意',
    hint: '（例如：应该卖什么、用什么模式、如何避免重蹈覆辙…）'
  },
  {
    id: 'direction4',
    title: '关于参与和角色',
    description: '我想谈谈我未来希望扮演的角色',
    hint: '（例如：我愿意以什么方式继续参与、我能贡献什么资源…）'
  }
]

export default function OpinionCollectionPage() {
  const [step, setStep] = useState<SurveyStep>('intro')
  const [opinionData, setOpinionData] = useState<OpinionData>({
    selectedDirections: []
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  // 记录页面访问
  useVisitTracker('opinion-collection')

  // 当提交成功后，滚动到页面顶部
  useEffect(() => {
    if (step === 'success') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [step])

  const handleStart = () => {
    setStep('user-type')
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleUserTypeSelect = (userType: 'consumer' | 'operator') => {
    setOpinionData({ ...opinionData, userType, selectedDirections: [] })
    setStep('form')
    // 滚动到顶部
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDirectionToggle = (directionId: string) => {
    setOpinionData(prev => {
      const current = prev.selectedDirections
      const isSelected = current.includes(directionId)
      
      if (isSelected) {
        // 取消选择，同时清除对应的内容
        const newSelected = current.filter(id => id !== directionId)
        return {
          ...prev,
          selectedDirections: newSelected,
          [directionId]: undefined
        }
      } else {
        // 选择，最多3个
        if (current.length >= 3) {
          alert('最多只能选择3个方向')
          return prev
        }
        return {
          ...prev,
          selectedDirections: [...current, directionId]
        }
      }
    })
  }

  const handleDirectionInputChange = (directionId: string, value: string) => {
    setOpinionData(prev => ({
      ...prev,
      [directionId]: value
    }))
  }

  const handleFreeTextChange = (value: string) => {
    setOpinionData(prev => ({
      ...prev,
      freeText: value
    }))
  }

  const canSubmit = (): boolean => {
    // 必须选择用户类型
    if (!opinionData.userType) {
      return false
    }

    // 必须至少选择1个方向
    if (opinionData.selectedDirections.length === 0) {
      return false
    }

    // 如果选择了方向，必须填写对应的内容
    for (const dirId of opinionData.selectedDirections) {
      const content = opinionData[dirId as keyof OpinionData] as string
      if (!content || !content.trim()) {
        return false
      }
    }
    return true
  }

  const handleSubmit = async () => {
    if (isSubmitting || !canSubmit()) return

    setIsSubmitting(true)
    try {
      const response = await fetch('/api/opinion-collection/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(opinionData),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || result.msg || '提交失败，请稍后重试')
      }

      setStep('success')
    } catch (error) {
      console.error('提交失败:', error)
      const errorMessage = error instanceof Error ? error.message : '提交失败，请稍后重试'
      alert(errorMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  // 引导页
  if (step === 'intro') {
    return (
      <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
        <nav className="sticky top-0 z-40 bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-orange-600">意见征集</h1>
            <a href="/" className="text-gray-600 hover:text-orange-600 transition">
              返回首页
            </a>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16 md:py-20">
          <div className="bg-white rounded-lg shadow-lg p-8 sm:p-12 md:p-16">
            <div className="text-center space-y-6 sm:space-y-8">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-4 font-handwriting">
                共绘未来 | 您的声音，决定我们的方向
              </h2>

              <div className="space-y-4 text-gray-700 text-base sm:text-lg leading-relaxed text-left">
                <p>
                  <strong>各位树拍用户们，</strong>
                </p>
                <p>
                  我们正在十字路口。旧路已断，新路待辟。这条路怎么走，不能由我们少数人闭门造车，必须由您——我们最亲密的伙伴——来决定。
                </p>
                <p>
                  为了帮助我们更清晰地理解您的期望，我们准备了一些思考方向（您可以选择性填写）。当然，如果您有更想说的话，我们在最后为您预留了完全自由的发言席。
                </p>
              </div>

              <div className="pt-4 sm:pt-6 md:pt-8">
                <Button
                  onClick={handleStart}
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-lg sm:text-xl md:text-2xl font-bold px-8 sm:px-12 md:px-16 py-4 sm:py-5 md:py-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 min-h-[50px] sm:min-h-[60px] touch-manipulation"
                >
                  开始填写
                </Button>
              </div>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    )
  }

  // 用户类型选择页
  if (step === 'user-type') {
    return (
      <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
        <nav className="sticky top-0 z-40 bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-orange-600">意见征集</h1>
            <a href="/" className="text-gray-600 hover:text-orange-600 transition">
              返回首页
            </a>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
          <UserTypeSelector onSelect={handleUserTypeSelect} />
        </div>

        <Footer />
      </main>
    )
  }

  // 提交成功页
  if (step === 'success') {
    return (
      <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
        <nav className="sticky top-0 z-40 bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-orange-600">意见征集</h1>
            <a href="/" className="text-gray-600 hover:text-orange-600 transition">
              返回首页
            </a>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16 md:py-20">
          <div className="bg-white rounded-lg shadow-lg p-8 sm:p-12 md:p-16 text-center animate-success-fade-in">
            <div className="flex justify-center mb-8">
              <div className="relative">
                <CheckCircle className="w-24 h-24 sm:w-32 sm:h-32 text-green-500 animate-success-scale" />
              </div>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6 font-handwriting animate-success-fade-in-delay-1">
              感谢共创！
            </h2>

            <div className="space-y-6 text-gray-700 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto animate-success-fade-in-delay-2">
              <p>
                您的智慧，是点亮我们前行的灯塔。
              </p>

              <p>
                我们承诺，所有有价值的建议都将被纳入我们的商业计划书中。让我们一起，亲手创造我们想要的未来！
              </p>
            </div>

            <div className="mt-8 space-y-4 animate-success-fade-in-delay-3">
              <Button
                onClick={() => window.location.href = '/'}
                className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white px-8 py-4 sm:py-3 text-lg font-semibold min-h-[44px] min-w-[120px] transition-all duration-200 active:scale-95 touch-manipulation shadow-md hover:shadow-lg"
              >
                返回首页
              </Button>
            </div>
          </div>
        </div>

        <Footer />
      </main>
    )
  }

  // 表单页
  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <nav className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-orange-600">意见征集</h1>
          <a href="/" className="text-gray-600 hover:text-orange-600 transition">
            返回首页
          </a>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <div className="bg-white rounded-lg shadow-lg p-6 sm:p-8 md:p-12 space-y-8">
          {/* 第一部分：我们的核心关切 */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 font-handwriting">
                第一部分：我们的核心关切
              </h2>
              <p className="text-gray-600 text-sm sm:text-base">
                请选择您最关心的1-3个方向留言
              </p>
            </div>

            <div className="space-y-4">
              {directions.map((direction) => {
                const isSelected = opinionData.selectedDirections.includes(direction.id)
                const hasContent = !!opinionData[direction.id as keyof OpinionData] && 
                                  (opinionData[direction.id as keyof OpinionData] as string).trim().length > 0

                return (
                  <div key={direction.id} className="border-2 border-gray-200 rounded-lg p-4 sm:p-6">
                    <div className="flex items-start space-x-3">
                      <Checkbox
                        id={direction.id}
                        checked={isSelected}
                        onCheckedChange={() => handleDirectionToggle(direction.id)}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <label
                          htmlFor={direction.id}
                          className="cursor-pointer block"
                        >
                          <div className="font-semibold text-lg text-gray-800 mb-1">
                            方向{directions.indexOf(direction) + 1}：{direction.title}
                          </div>
                          <div className="text-gray-700 mb-1">
                            · {direction.description}
                          </div>
                          <div className="text-gray-500 text-sm">
                            · {direction.hint}
                          </div>
                        </label>

                        {isSelected && (
                          <div className="mt-4 pt-4 border-t border-gray-200">
                            <textarea
                              value={opinionData[direction.id as keyof OpinionData] as string || ''}
                              onChange={(e) => handleDirectionInputChange(direction.id, e.target.value)}
                              placeholder="请就您勾选的方向，具体谈谈您的想法…"
                              className="w-full min-h-[150px] p-4 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none resize-y text-base"
                              required
                            />
                            {isSelected && !hasContent && (
                              <p className="text-red-500 text-sm mt-2">
                                请填写您对该方向的想法
                              </p>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* 分隔线 */}
          <div className="border-t-2 border-gray-300 my-8"></div>

          {/* 第二部分：无所不谈 */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 font-handwriting">
                第二部分：无所不谈（您的自由发言席）
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                除了以上方向，如果您还有其他任何想说的话——无论是批评、建议、回忆还是鼓励——请在此畅所欲言。我们承诺，这里的每一个字，我们都会认真阅读。
              </p>
            </div>

            <textarea
              value={opinionData.freeText || ''}
              onChange={(e) => handleFreeTextChange(e.target.value)}
              placeholder="请在此畅所欲言…"
              className="w-full min-h-[250px] p-4 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none resize-y text-base"
            />
          </div>

          {/* 提交按钮 */}
          <div className="pt-6 border-t border-gray-200">
            <Button
              onClick={handleSubmit}
              disabled={!canSubmit() || isSubmitting}
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-lg font-bold px-8 py-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? '提交中...' : '提交'}
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  )
}

