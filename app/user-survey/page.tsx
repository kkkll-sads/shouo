'use client'

import { useState } from 'react'
import { MessageCircle, Handshake, Heart, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Footer } from '@/components/footer'
import { useVisitTracker } from '@/hooks/use-visit-tracker'
import { QuestionCard } from '@/components/survey/question-card'
import { UserTypeSelector } from '@/components/survey/user-type-selector'
import { Q1 } from '@/components/survey/questions/q1'
import { Q2 } from '@/components/survey/questions/q2'
import { Q3 } from '@/components/survey/questions/q3'
import { Q3Operator } from '@/components/survey/questions/q3-operator'
import { Q4 } from '@/components/survey/questions/q4'
import { Q5 } from '@/components/survey/questions/q5'
import { Q6 } from '@/components/survey/questions/q6'
import { Q6Operator } from '@/components/survey/questions/q6-operator'
import { Q7 } from '@/components/survey/questions/q7'
import { Q7Operator } from '@/components/survey/questions/q7-operator'
import { Q8 } from '@/components/survey/questions/q8'
import { Q9 } from '@/components/survey/questions/q9'
import { Q9Operator } from '@/components/survey/questions/q9-operator'
import { Q10 } from '@/components/survey/questions/q10'
import { Q11 } from '@/components/survey/questions/q11'
import { Q12 } from '@/components/survey/questions/q12'
import { Q13 } from '@/components/survey/questions/q13'

type UserType = 'consumer' | 'operator' | null
type SurveyStep = 'intro' | 'user-type' | 'q1' | 'q2' | 'q3' | 'q4' | 'q5' | 'q6' | 'q7' | 'q8' | 'q9' | 'q10' | 'q11' | 'q12' | 'q13' | 'success'

interface SurveyData {
  userType?: UserType
  q1?: string
  q1Other?: string
  q2?: string
  q3?: string[]
  q3Other?: string
  q4?: string
  q5?: string[]
  q6?: string
  q7?: string[]
  q8?: string
  q9?: string
  q10?: string
  q11?: string
  q12?: string
  q13?: string[]
}

// 通用版问题配置
const consumerQuestionConfig = [
  { step: 'q1', icon: '📖', title: '您最初是因为什么与树拍结缘的？', part: '第一部分：我们的故事' },
  { step: 'q2', icon: '💭', title: '最让您难忘的一个瞬间或感受', part: '第一部分：我们的故事' },
  { step: 'q3', icon: '🤝', title: '您为树拍的发声或付出', part: '第一部分：我们的故事' },
  { step: 'q4', icon: '❤️', title: '那份难忘的温度', part: '第一部分：我们的故事' },
  { step: 'q5', icon: '✨', title: '您最看重的价值', part: '第二部分：对未来的期待' },
  { step: 'q6', icon: '💼', title: '权益解决思路', part: '第二部分：对未来的期待' },
  { step: 'q7', icon: '🚀', title: '参与新事业的方式', part: '第二部分：对未来的期待' },
  { step: 'q8', icon: '🎯', title: '请为我们指明方向', part: '第二部分：对未来的期待' },
  { step: 'q9', icon: '📍', title: '您的所在城市', part: '第三部分：关于您' },
  { step: 'q10', icon: '📞', title: '联系方式', part: '第三部分：关于您' }
]

// 经营者专属版问题配置
const operatorQuestionConfig = [
  { step: 'q1', icon: '📖', title: '您最初是因为什么与树拍结缘的？', part: '第一部分：我们的故事' },
  { step: 'q2', icon: '💭', title: '最让您难忘的一个瞬间或感受', part: '第一部分：我们的故事' },
  { step: 'q3', icon: '🤝', title: '您为树拍的发声或付出', part: '第一部分：我们的故事' },
  { step: 'q4', icon: '❤️', title: '那份难忘的温度', part: '第一部分：我们的故事' },
  { step: 'q5', icon: '✨', title: '您最看重的价值', part: '第二部分：对未来的期待' },
  { step: 'q6', icon: '💼', title: '权益解决思路', part: '第二部分：对未来的期待' },
  { step: 'q7', icon: '🚀', title: '参与新事业的方式', part: '第二部分：对未来的期待' },
  { step: 'q8', icon: '🎯', title: '请为我们指明方向', part: '第二部分：对未来的期待' },
  { step: 'q9', icon: '📍', title: '您的数字店所在城市', part: '第三部分：关于您' },
  { step: 'q10', icon: '📞', title: '联系方式', part: '第三部分：关于您' },
  { step: 'q11', icon: '💡', title: '数字店模式的问题', part: '第四部分：您的经营智慧与资源' },
  { step: 'q12', icon: '🎨', title: '新门店合作模式', part: '第四部分：您的经营智慧与资源' },
  { step: 'q13', icon: '🏆', title: '您的独特资源', part: '第四部分：您的经营智慧与资源' }
]

export default function UserSurveyPage() {
  const [step, setStep] = useState<SurveyStep>('intro')
  const [surveyData, setSurveyData] = useState<SurveyData>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // 记录页面访问
  useVisitTracker('user-survey')

  const getCurrentQuestionIndex = () => {
    const steps = getQuestionSteps()
    return steps.indexOf(step) + 1
  }

  const handleStart = () => {
    setStep('user-type')
  }

  const handleUserTypeSelect = (userType: 'consumer' | 'operator') => {
    setSurveyData({ ...surveyData, userType })
    setStep('q1')
  }

  const getQuestionSteps = (): SurveyStep[] => {
    if (surveyData.userType === 'operator') {
      return ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10', 'q11', 'q12', 'q13']
    }
    return ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10']
  }

  const getTotalQuestions = (): number => {
    return surveyData.userType === 'operator' ? 13 : 10
  }

  const handleNext = () => {
    const steps = getQuestionSteps()
    const currentIndex = steps.indexOf(step)
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1])
    } else {
      handleSubmit()
    }
  }

  const handlePrev = () => {
    const steps = getQuestionSteps()
    const currentIndex = steps.indexOf(step)
    if (currentIndex > 0) {
      setStep(steps[currentIndex - 1])
    } else if (currentIndex === 0) {
      setStep('user-type')
    }
  }

  const handleSubmit = async () => {
    if (isSubmitting) return // 防止重复提交
    
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/user-survey/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(surveyData),
      })

      const result = await response.json()

      if (!response.ok || !result.success) {
        throw new Error(result.message || result.msg || '提交失败，请稍后重试')
      }

      // 提交成功
      setStep('success')
    } catch (error) {
      console.error('提交失败:', error)
      const errorMessage = error instanceof Error ? error.message : '提交失败，请稍后重试'
      alert(errorMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  const canProceed = (): boolean => {
    switch (step) {
      case 'q1':
        return !!surveyData.q1 && (surveyData.q1 !== 'E' || !!surveyData.q1Other)
      case 'q2':
        return !!surveyData.q2 && surveyData.q2.trim().length > 0
      case 'q3':
        return !!surveyData.q3 && surveyData.q3.length > 0 && (!surveyData.q3.includes('F') || !!surveyData.q3Other)
      case 'q4':
        return !!surveyData.q4 && surveyData.q4.trim().length > 0
      case 'q5':
        return !!surveyData.q5 && surveyData.q5.length > 0
      case 'q6':
        return !!surveyData.q6
      case 'q7':
        return !!surveyData.q7 && surveyData.q7.length > 0
      case 'q8':
        return !!surveyData.q8 && surveyData.q8.trim().length > 0
      case 'q9':
        return !!surveyData.q9 && surveyData.q9.trim().length > 0
      case 'q10':
        return true // 选填
      case 'q11':
        return !!surveyData.q11 && surveyData.q11.trim().length > 0
      case 'q12':
        return !!surveyData.q12 && surveyData.q12.trim().length > 0
      case 'q13':
        return !!surveyData.q13 && surveyData.q13.length > 0
      default:
        return false
    }
  }

  const getQuestionConfig = () => {
    const config = surveyData.userType === 'operator' ? operatorQuestionConfig : consumerQuestionConfig
    const steps = getQuestionSteps()
    const index = steps.indexOf(step)
    return config[index]
  }

  // 介绍页
  if (step === 'intro') {
    return (
      <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
        <nav className="sticky top-0 z-40 bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-orange-600">用户调研</h1>
            <a href="/" className="text-gray-600 hover:text-orange-600 transition">
              返回首页
            </a>
          </div>
        </nav>

        <div className="max-w-4xl mx-auto px-4 py-12 sm:py-16 md:py-20">
          <div className="bg-white rounded-lg shadow-lg p-8 sm:p-12 md:p-16">
            <div className="flex justify-center mb-8 sm:mb-12">
              <div className="relative">
                <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-full p-6 sm:p-8 md:p-10 shadow-lg">
                  <MessageCircle className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-white" />
                </div>
                <div className="absolute -top-2 -right-2 bg-orange-200 rounded-full p-2 sm:p-3">
                  <Handshake className="w-4 h-4 sm:w-6 sm:h-6 text-orange-600" />
                </div>
                <div className="absolute -bottom-2 -left-2 bg-pink-200 rounded-full p-2 sm:p-3">
                  <Heart className="w-4 h-4 sm:w-6 sm:h-6 text-pink-600" />
                </div>
              </div>
            </div>

            <div className="text-center space-y-6 sm:space-y-8">
              <div className="space-y-4 sm:space-y-6">
                <p className="text-lg sm:text-xl md:text-2xl text-gray-800 font-medium">
                  亲爱的用户，
                </p>
                
                <div className="space-y-4 text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed">
                  <p>
                    这段风雨同舟的经历，让我们彼此之间的连接远超普通的商业关系。您不仅是用户，更是我们梦想的见证者和共建者。
                  </p>
                  
                  <p>
                    为了共同打造一个真正属于我们的新未来，我们恳请您花几分钟时间，与我们聊聊。您的每一个字，都将被我们珍视。
                  </p>
                </div>
              </div>

              <div className="pt-4 sm:pt-6 md:pt-8">
                <Button
                  onClick={handleStart}
                  size="lg"
                  className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-lg sm:text-xl md:text-2xl font-bold px-8 sm:px-12 md:px-16 py-4 sm:py-5 md:py-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 active:scale-95 min-h-[50px] sm:min-h-[60px] touch-manipulation"
                >
                  我准备好了
                </Button>
              </div>
            </div>
          </div>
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
            <h1 className="text-2xl font-bold text-orange-600">用户调研</h1>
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
              提交成功！
            </h2>

            <div className="space-y-6 text-gray-700 text-lg sm:text-xl leading-relaxed max-w-2xl mx-auto animate-success-fade-in-delay-2">
              <p>
                感谢您倾注真心的分享。这份信任，我们必将珍重以待。
              </p>
              
              <p>
                我们将在近期通过您留下的联系方式，或在此平台公布我们的下一步计划。
              </p>
              
              <p className="text-orange-600 font-semibold font-handwriting">
                涅槃之路，感恩有您同行！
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

  // 用户类型选择页
  if (step === 'user-type') {
    return (
      <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
        <nav className="sticky top-0 z-40 bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold text-orange-600">用户调研</h1>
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

  // 问题卡片
  const config = getQuestionConfig()
  const currentIndex = getCurrentQuestionIndex()
  const totalQuestions = getTotalQuestions()
  const steps = getQuestionSteps()
  const isLastQuestion = currentIndex === totalQuestions

  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      <nav className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-orange-600">用户调研</h1>
          <a href="/" className="text-gray-600 hover:text-orange-600 transition">
            返回首页
          </a>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
        <QuestionCard
          icon={config.icon}
          title={config.title}
          currentStep={currentIndex}
          totalSteps={totalQuestions}
          onNext={isLastQuestion ? handleSubmit : handleNext}
          onPrev={currentIndex > 1 ? handlePrev : (currentIndex === 1 ? () => setStep('user-type') : undefined)}
          showPrev={true}
          prevText={currentIndex === 1 ? '返回' : '上一页'}
          nextDisabled={!canProceed() || isSubmitting}
          nextText={isLastQuestion ? (isSubmitting ? '提交中...' : '提交') : '下一页'}
        >
          {config.part && (
            <div className="text-sm text-orange-600 font-medium mb-4">{config.part}</div>
          )}
          
          {step === 'q1' && (
            <Q1
              value={surveyData.q1}
              otherValue={surveyData.q1Other}
              onChange={(value, otherValue) => setSurveyData({ ...surveyData, q1: value, q1Other: otherValue })}
            />
          )}
          
          {step === 'q2' && (
            <Q2
              value={surveyData.q2}
              onChange={(value) => setSurveyData({ ...surveyData, q2: value })}
            />
          )}
          
          {step === 'q3' && (
            surveyData.userType === 'operator' ? (
              <Q3Operator
                value={surveyData.q3}
                otherValue={surveyData.q3Other}
                onChange={(value, otherValue) => setSurveyData({ ...surveyData, q3: value, q3Other: otherValue })}
              />
            ) : (
              <Q3
                value={surveyData.q3}
                otherValue={surveyData.q3Other}
                onChange={(value, otherValue) => setSurveyData({ ...surveyData, q3: value, q3Other: otherValue })}
              />
            )
          )}
          
          {step === 'q4' && (
            <Q4
              value={surveyData.q4}
              onChange={(value) => setSurveyData({ ...surveyData, q4: value })}
            />
          )}
          
          {step === 'q5' && (
            <Q5
              value={surveyData.q5}
              onChange={(value) => setSurveyData({ ...surveyData, q5: value })}
            />
          )}
          
          {step === 'q6' && (
            surveyData.userType === 'operator' ? (
              <Q6Operator
                value={surveyData.q6}
                onChange={(value) => setSurveyData({ ...surveyData, q6: value })}
              />
            ) : (
              <Q6
                value={surveyData.q6}
                onChange={(value) => setSurveyData({ ...surveyData, q6: value })}
              />
            )
          )}
          
          {step === 'q7' && (
            surveyData.userType === 'operator' ? (
              <Q7Operator
                value={surveyData.q7}
                onChange={(value) => setSurveyData({ ...surveyData, q7: value })}
              />
            ) : (
              <Q7
                value={surveyData.q7}
                onChange={(value) => setSurveyData({ ...surveyData, q7: value })}
              />
            )
          )}
          
          {step === 'q8' && (
            <Q8
              value={surveyData.q8}
              onChange={(value) => setSurveyData({ ...surveyData, q8: value })}
            />
          )}
          
          {step === 'q9' && (
            surveyData.userType === 'operator' ? (
              <Q9Operator
                value={surveyData.q9}
                onChange={(value) => setSurveyData({ ...surveyData, q9: value })}
              />
            ) : (
              <Q9
                value={surveyData.q9}
                onChange={(value) => setSurveyData({ ...surveyData, q9: value })}
              />
            )
          )}
          
          {step === 'q10' && (
            <Q10
              value={surveyData.q10}
              onChange={(value) => setSurveyData({ ...surveyData, q10: value })}
            />
          )}

          {/* 经营者专属问题 */}
          {step === 'q11' && surveyData.userType === 'operator' && (
            <Q11
              value={surveyData.q11}
              onChange={(value) => setSurveyData({ ...surveyData, q11: value })}
            />
          )}

          {step === 'q12' && surveyData.userType === 'operator' && (
            <Q12
              value={surveyData.q12}
              onChange={(value) => setSurveyData({ ...surveyData, q12: value })}
            />
          )}

          {step === 'q13' && surveyData.userType === 'operator' && (
            <Q13
              value={surveyData.q13}
              onChange={(value) => setSurveyData({ ...surveyData, q13: value })}
            />
          )}
        </QuestionCard>
      </div>

      <Footer />
    </main>
  )
}
