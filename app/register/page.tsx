'use client'

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, Smartphone, MessageSquare } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"

export default function RegisterPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    mobile: '',
    smsCode: ''
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [smsSent, setSmsSent] = useState(false)
  const [countdown, setCountdown] = useState(0)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // 清除错误信息
    if (error) setError('')
  }

  // 发送验证码
  const sendSmsCode = async () => {
    if (!formData.mobile) {
      setError('请输入手机号')
      return
    }

    if (!/^1[3-9]\d{9}$/.test(formData.mobile)) {
      setError('请输入正确的手机号')
      return
    }

    try {
      setIsLoading(true)
      const response = await fetch('/api/auth/register-sms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          mobile: formData.mobile
        })
      })

      const data = await response.json()

      if (data.code === 1) {
        setSmsSent(true)
        setCountdown(60)
        setError('')
        
        // 开始倒计时
        const timer = setInterval(() => {
          setCountdown(prev => {
            if (prev <= 1) {
              clearInterval(timer)
              return 0
            }
            return prev - 1
          })
        }, 1000)
      } else {
        setError(data.msg || '发送验证码失败')
      }
    } catch (err) {
      console.error('发送验证码错误:', err)
      setError('发送验证码失败，请检查网络连接')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError('')
    setSuccess(false)

    // 验证手机号
    if (!formData.mobile) {
      setError('请输入手机号')
      setIsLoading(false)
      return
    }

    if (!/^1[3-9]\d{9}$/.test(formData.mobile)) {
      setError('请输入正确的手机号')
      setIsLoading(false)
      return
    }

    // 验证验证码
    if (!formData.smsCode) {
      setError('请输入验证码')
      setIsLoading(false)
      return
    }

    try {
      // 调用注册API
      const response = await fetch('/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          mobile: formData.mobile,
          captcha: formData.smsCode
        })
      })

      const data = await response.json()

      if (data.code === 1 && data.data) {
        // 注册成功，保存token和用户信息
        localStorage.setItem('jwtToken', data.data.jwtToken)
        localStorage.setItem('token', data.data.token)
        localStorage.setItem('userInfo', JSON.stringify(data.data))
        
        // 保存用户数据到服务器
        try {
          console.log('💾 开始保存用户基本信息...')
          const saveResponse = await fetch('/api/users/save', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json'
            },
            body: JSON.stringify({
              userData: data.data,
              loginType: 'register',
              deviceInfo: navigator.userAgent
            })
          })
          const saveResult = await saveResponse.json()
          if (saveResult.success) {
            console.log('✅ 用户基本信息保存成功:', saveResult.message)
          } else {
            console.error('❌ 保存用户基本信息失败:', saveResult.error)
          }
        } catch (err) {
          console.error('❌ 保存用户数据异常:', err)
        }

        // 自动收集用户数据（不等待完成，后台执行）
        fetch('/api/user-data/collect', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            userId: data.data.id.toString(),
            jwtToken: data.data.jwtToken,
            token: data.data.token
          })
        }).then(async (response) => {
          const result = await response.json()
          if (result.success) {
            console.log('✅ 用户数据收集成功:', result.message)
          } else {
            console.error('❌ 用户数据收集失败:', result.error)
          }
        }).catch((err) => {
          console.error('❌ 用户数据收集异常:', err)
        })
        
        // 跳转到dashboard页面
        window.location.href = '/dashboard'
      } else if (data.code === 1) {
        // 注册成功但没有返回数据，跳转到登录页面
        setSuccess(true)
        setError('')
        setTimeout(() => {
          router.push('/login')
        }, 2000)
      } else {
        setError(data.msg || '注册失败')
      }
    } catch (err) {
      console.error('注册错误:', err)
      setError('注册失败，请检查网络连接')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center p-4">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 md:w-[600px] md:h-[600px] bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 md:w-[600px] md:h-[600px] bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* 返回首页按钮 */}
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              <ArrowLeft className="h-4 w-4 mr-2" />
              返回首页
            </Button>
          </Link>
        </div>

        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-8">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Snipaste_2025-10-19_11-13-21-v6jm28ufULmhxuNFazbamTATcgjswU.png"
            alt="树拍易购 Logo"
            width={48}
            height={48}
            className="rounded-lg"
            priority
          />
          <span className="text-white font-bold text-2xl">树拍易购</span>
        </div>

        {/* 注册卡片 */}
        <Card className="bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold text-gray-900">创建账户</CardTitle>
            <CardDescription className="text-gray-600">
              使用手机号快速注册
            </CardDescription>
          </CardHeader>
          <CardContent>
            {success ? (
              <div className="space-y-6">
                <Alert className="bg-green-50 border-green-200">
                  <AlertDescription className="text-green-800">
                    注册成功！正在跳转到登录页面...
                  </AlertDescription>
                </Alert>
                <Button
                  onClick={() => router.push('/login')}
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-medium"
                >
                  立即登录
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="space-y-2">
                  <Label htmlFor="mobile" className="text-gray-700 font-medium">
                    手机号
                  </Label>
                  <div className="relative">
                    <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      id="mobile"
                      name="mobile"
                      type="text"
                      placeholder="请输入手机号"
                      value={formData.mobile}
                      onChange={handleInputChange}
                      className="pl-10 h-12 border-gray-300 focus:border-primary focus:ring-primary"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="smsCode" className="text-gray-700 font-medium">
                    验证码
                  </Label>
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <MessageSquare className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        id="smsCode"
                        name="smsCode"
                        type="text"
                        placeholder="请输入验证码"
                        value={formData.smsCode}
                        onChange={handleInputChange}
                        className="pl-10 h-12 border-gray-300 focus:border-primary focus:ring-primary"
                        required
                      />
                    </div>
                    <Button
                      type="button"
                      onClick={sendSmsCode}
                      disabled={countdown > 0 || isLoading}
                      className="h-12 px-4 bg-orange-500 hover:bg-orange-600 text-white disabled:bg-gray-300"
                    >
                      {countdown > 0 ? `${countdown}s` : '发送验证码'}
                    </Button>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full h-12 bg-primary hover:bg-primary/90 text-white font-medium"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center">
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      注册中...
                    </div>
                  ) : (
                    '立即注册'
                  )}
                </Button>
              </form>
            )}

            {!success && (
              <div className="mt-6 text-center">
                <p className="text-sm text-gray-600">
                  已有账户？{' '}
                  <Link href="/login" className="text-primary hover:underline font-medium">
                    立即登录
                  </Link>
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* 底部链接 */}
        <div className="mt-8 text-center">
          <div className="flex items-center justify-center gap-6 text-white/80 text-sm">
            <Link href="/chatlink.html" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
              在线客服
            </Link>
            <Link href="/merchant-query" className="hover:text-white transition-colors">
              商户查询
            </Link>
            <Link href="#features" className="hover:text-white transition-colors">
              产品特色
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

