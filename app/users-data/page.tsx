'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { ArrowLeft, Users, LogIn, TrendingUp, RefreshCw } from 'lucide-react'
import Link from 'next/link'

interface UserStats {
  total_users: number
  total_logins: number
  password_logins: number
  sms_logins: number
  recent_logins: Array<{
    user_id: number
    username: string
    mobile: string
    login_type: string
    login_timestamp: number
    login_time: string
    device_info: string
    ip_address: string
  }>
  users_by_status: Record<string, number>
}

export default function UsersDataPage() {
  const [stats, setStats] = useState<UserStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const loadStats = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/users/save')
      const data = await response.json()

      if (data.success) {
        setStats(data.data)
        setError('')
      } else {
        setError(data.error || '获取数据失败')
      }
    } catch (err) {
      console.error('获取用户统计错误:', err)
      setError('获取数据失败，请检查网络连接')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadStats()
  }, [])

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleString('zh-CN')
  }

  const getLoginTypeBadge = (type: string) => {
    return type === 'password' ? (
      <Badge variant="secondary">密码登录</Badge>
    ) : (
      <Badge variant="outline">验证码登录</Badge>
    )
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
              <Button onClick={loadStats}>
                <RefreshCw className="h-4 w-4 mr-2" />
                重试
              </Button>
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

        <div className="max-w-6xl mx-auto">
          {/* 标题 */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-white mb-2">用户数据管理</h1>
            <p className="text-white/80">树拍易购用户登录数据统计</p>
          </div>

          {/* 统计卡片 */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <Card className="bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">总用户数</CardTitle>
                <Users className="h-4 w-4 text-blue-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{stats?.total_users || 0}</div>
                <p className="text-xs text-gray-500">注册用户总数</p>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">总登录次数</CardTitle>
                <LogIn className="h-4 w-4 text-green-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-green-600">{stats?.total_logins || 0}</div>
                <p className="text-xs text-gray-500">累计登录次数</p>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">密码登录</CardTitle>
                <TrendingUp className="h-4 w-4 text-purple-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{stats?.password_logins || 0}</div>
                <p className="text-xs text-gray-500">传统密码登录</p>
              </CardContent>
            </Card>

            <Card className="bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">验证码登录</CardTitle>
                <TrendingUp className="h-4 w-4 text-orange-600" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{stats?.sms_logins || 0}</div>
                <p className="text-xs text-gray-500">短信验证码登录</p>
              </CardContent>
            </Card>
          </div>

          {/* 用户状态统计 */}
          {stats?.users_by_status && Object.keys(stats.users_by_status).length > 0 && (
            <Card className="bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl mb-8">
              <CardHeader>
                <CardTitle className="text-lg font-semibold text-gray-900">用户状态分布</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {Object.entries(stats.users_by_status).map(([status, count]) => (
                    <div key={status} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm font-medium text-gray-700">
                        {status === 'normal' ? '正常' : status}
                      </span>
                      <Badge variant="secondary">{count}</Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* 最近登录记录 */}
          <Card className="bg-white/95 backdrop-blur-sm border-white/20 shadow-2xl">
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-gray-900">最近登录记录</CardTitle>
              <CardDescription>显示最近10次用户登录记录</CardDescription>
            </CardHeader>
            <CardContent>
              {stats?.recent_logins && stats.recent_logins.length > 0 ? (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>用户ID</TableHead>
                        <TableHead>用户名</TableHead>
                        <TableHead>手机号</TableHead>
                        <TableHead>登录方式</TableHead>
                        <TableHead>登录时间</TableHead>
                        <TableHead>设备信息</TableHead>
                        <TableHead>IP地址</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {stats.recent_logins.map((log, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{log.user_id}</TableCell>
                          <TableCell>{log.username}</TableCell>
                          <TableCell>{log.mobile}</TableCell>
                          <TableCell>{getLoginTypeBadge(log.login_type)}</TableCell>
                          <TableCell>{formatTime(log.login_timestamp)}</TableCell>
                          <TableCell>{log.device_info}</TableCell>
                          <TableCell>{log.ip_address}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <LogIn className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p>暂无登录记录</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* 刷新按钮 */}
          <div className="mt-8 text-center">
            <Button onClick={loadStats} className="bg-white text-primary hover:bg-white/90">
              <RefreshCw className="h-4 w-4 mr-2" />
              刷新数据
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
