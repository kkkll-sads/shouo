'use client'

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { ArrowLeft, User, Phone, Mail, Calendar, DollarSign, Star, Shield } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

interface UserInfo {
  id: number
  username: string
  nickname: string
  mobile: string
  avatar: string
  gender: number
  birthday: string | null
  bio: string
  score: number
  agent: number
  createtime: number
  token: string
  jwtToken: string
  user_id: number
  money: string
  credit: string
  cash: string
  level: number
  status: string
  verification: {
    email: number
    mobile: number
  }
}

export default function DashboardPage() {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const loadUserInfo = async () => {
      try {
        // 检查是否有登录信息
        const jwtToken = localStorage.getItem('jwtToken')
        const token = localStorage.getItem('token')
        
        if (!jwtToken || !token) {
          setError('请先登录')
          setLoading(false)
          return
        }

        // 获取用户详细信息
        const response = await fetch('/api/auth/user', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${jwtToken}`,
            'token': token
          }
        })

        const data = await response.json()

        if (data.code === 1 && data.data) {
          setUserInfo(data.data)
        } else {
          setError(data.msg || '获取用户信息失败')
        }
      } catch (err) {
        console.error('获取用户信息错误:', err)
        setError('获取用户信息失败，请检查网络连接')
      } finally {
        setLoading(false)
      }
    }

    loadUserInfo()
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('jwtToken')
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
    window.location.href = '/login'
  }

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString('zh-CN')
  }

  const formatGender = (gender: number) => {
    return gender === 1 ? '男' : gender === 2 ? '女' : '未设置'
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center">
        <div className="text-center text-white">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <p>加载中...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-center text-red-600">⚠️ 错误</CardTitle>
          </CardHeader>
          <CardContent className="text-center">
            <p className="mb-4">{error}</p>
            <div className="flex gap-3 justify-center">
              <Link href="/login">
                <Button>重新登录</Button>
              </Link>
              <Link href="/">
                <Button variant="outline">返回首页</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-secondary to-accent">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/4 w-96 h-96 md:w-[600px] md:h-[600px] bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/4 w-96 h-96 md:w-[600px] md:h-[600px] bg-white/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 p-4">
        {/* 返回按钮 */}
        <div className="mb-6">
          <Link href="/">
            <Button variant="ghost" className="text-white hover:bg-white/10">
              <ArrowLeft className="h-4 w-4 mr-2" />
              返回首页
            </Button>
          </Link>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* 用户信息卡片 */}
          <Card className="bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl mb-6">
            <CardHeader className="text-center">
              <div className="flex items-center justify-center mb-4">
                {userInfo?.avatar ? (
                  <Image
                    src={userInfo.avatar}
                    alt="用户头像"
                    width={80}
                    height={80}
                    className="rounded-full border-4 border-white shadow-lg"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
                    <User className="h-10 w-10 text-gray-400" />
                  </div>
                )}
              </div>
              <CardTitle className="text-2xl font-bold text-gray-900">
                {userInfo?.nickname || '用户'}
              </CardTitle>
              <CardDescription className="text-gray-600">
                欢迎回来，{userInfo?.username}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {/* 基本信息 */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900 mb-3">基本信息</h3>
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">{userInfo?.mobile}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">
                      注册时间: {userInfo?.createtime ? formatDate(userInfo.createtime) : '未知'}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Shield className="h-4 w-4 text-gray-500" />
                    <span className="text-sm text-gray-600">
                      状态: {userInfo?.status === 'normal' ? '正常' : userInfo?.status}
                    </span>
                  </div>
                </div>

                {/* 账户信息 */}
                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900 mb-3">账户信息</h3>
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-gray-600">余额: ¥{userInfo?.money || '0.00'}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <DollarSign className="h-4 w-4 text-blue-500" />
                    <span className="text-sm text-gray-600">积分: {userInfo?.score || 0}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span className="text-sm text-gray-600">等级: {userInfo?.level || 0}</span>
                  </div>
                </div>
              </div>

              {/* 个人简介 */}
              {userInfo?.bio && (
                <div className="mt-6">
                  <h3 className="font-semibold text-gray-900 mb-2">个人简介</h3>
                  <p className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                    {userInfo.bio}
                  </p>
                </div>
              )}

              {/* 操作按钮 */}
              <div className="mt-6 flex gap-3 justify-center">
                <Button onClick={handleLogout} variant="outline" className="text-red-600 border-red-600 hover:bg-red-50">
                  退出登录
                </Button>
                <Link href="/">
                  <Button className="bg-primary hover:bg-primary/90">
                    返回首页
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* 底部链接 */}
          <div className="text-center">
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
    </div>
  )
}
