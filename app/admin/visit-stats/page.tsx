'use client'

import { useState, useEffect, Suspense, lazy } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'

// 动态导入图表组件以减少初始包大小
const SurveyStatsCharts = lazy(() => 
  import('./survey-stats-charts').then(module => ({ default: module.SurveyStatsCharts }))
)

interface VisitStats {
  totalVisits: number
  todayVisits: number
  pages: Record<string, number>
  lastVisits: Array<{
    timestamp: string
    page: string
    userAgent: string
    ip: string
    date: string
    time: string
  }>
}

interface VideoConfig {
  videoId: string
  title: string
  updatedAt: string
}

interface SurveyStats {
  surveys: {
    total: number
    today: number
    byUserType: Record<string, number>
    recent: Array<{
      surveyId: string
      userType: string
      submittedAt: string
      date: string
      time: string
      ip: string
    }>
  }
  opinions: {
    total: number
    today: number
    byUserType: Record<string, number>
    recent: Array<{
      opinionId: string
      userType: string
      submittedAt: string
      date: string
      time: string
      ip: string
      selectedDirectionsCount: number
    }>
  }
  trends?: {
    last7Days: Array<{
      date: string
      surveys: number
      opinions: number
    }>
  }
  directionStats?: {
    direction1: { count: number; name: string }
    direction2: { count: number; name: string }
    direction3: { count: number; name: string }
    direction4: { count: number; name: string }
  }
}

export default function VisitStatsPage() {
  const [stats, setStats] = useState<VisitStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [autoRefresh, setAutoRefresh] = useState(true)

  // 视频配置状态
  const [videoConfig, setVideoConfig] = useState<VideoConfig | null>(null)
  const [videoConfigLoading, setVideoConfigLoading] = useState(true)
  const [videoConfigError, setVideoConfigError] = useState('')
  const [editingVideoId, setEditingVideoId] = useState('')
  const [editingVideoTitle, setEditingVideoTitle] = useState('')
  const [showVideoForm, setShowVideoForm] = useState(false)

  // 调研统计状态
  const [surveyStats, setSurveyStats] = useState<SurveyStats | null>(null)
  const [surveyStatsLoading, setSurveyStatsLoading] = useState(true)
  const [surveyStatsError, setSurveyStatsError] = useState('')

  // 详情对话框状态
  const [detailDialogOpen, setDetailDialogOpen] = useState(false)
  const [detailData, setDetailData] = useState<any>(null)
  const [detailLoading, setDetailLoading] = useState(false)

  // 获取访问统计
  const fetchStats = async () => {
    try {
      const response = await fetch('/api/track-visit', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      if (data.success && data.data) {
        setStats(data.data)
        setError('')
      } else {
        throw new Error(data.error || '获取统计失败')
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : '获取统计失败'
      setError(`获取统计失败: ${errorMsg}`)
      console.error('❌ 获取访问统计失败:', err)
    } finally {
      setLoading(false)
    }
  }

  // 获取视频配置
  const fetchVideoConfig = async () => {
    try {
      setVideoConfigLoading(true)
      const response = await fetch('/api/video-config')
      if (!response.ok) {
        throw new Error('获取视频配置失败')
      }
      const data = await response.json()
      setVideoConfig(data.data)
      setEditingVideoId(data.data.videoId)
      setEditingVideoTitle(data.data.title)
      setVideoConfigError('')
    } catch (err) {
      setVideoConfigError('获取视频配置失败，请重试')
      console.error(err)
    } finally {
      setVideoConfigLoading(false)
    }
  }

  // 获取调研统计
  const fetchSurveyStats = async () => {
    try {
      setSurveyStatsLoading(true)
      const response = await fetch('/api/survey-stats', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        }
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      if (data.success && data.data) {
        setSurveyStats(data.data)
        setSurveyStatsError('')
      } else {
        throw new Error(data.error || '获取调研统计失败')
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : '获取调研统计失败'
      setSurveyStatsError(`获取调研统计失败: ${errorMsg}`)
      console.error('获取调研统计失败:', err)
    } finally {
      setSurveyStatsLoading(false)
    }
  }

  // 查看详情
  const handleViewDetail = async (id: string) => {
    try {
      setDetailLoading(true)
      const response = await fetch(`/api/survey-stats/${id}`)
      if (!response.ok) {
        throw new Error('获取详情失败')
      }
      const result = await response.json()
      if (result.success && result.data) {
        setDetailData(result.data)
        setDetailDialogOpen(true)
      } else {
        throw new Error(result.error || '获取详情失败')
      }
    } catch (err) {
      console.error('获取详情失败:', err)
      alert('获取详情失败，请重试')
    } finally {
      setDetailLoading(false)
    }
  }

  // 格式化详情数据
  const formatDetailData = (data: any) => {
    if (!data) return null

    if (data.type === 'opinion-collection' || data.opinionId) {
      // 意见征集数据
      return {
        type: 'opinion',
        title: '意见征集详情',
        userType: data.userType === 'consumer' ? '消费者' : '经营者',
        submittedAt: data.submittedAt ? new Date(data.submittedAt).toLocaleString('zh-CN') : '未知',
        ip: data.ip || '未知',
        userAgent: data.userAgent || '未知',
        selectedDirections: data.selectedDirections || [],
        direction1: data.direction1,
        direction2: data.direction2,
        direction3: data.direction3,
        direction4: data.direction4,
        freeText: data.freeText
      }
    } else if (data.surveyId) {
      // 用户调研数据
      return {
        type: 'survey',
        title: '用户调研详情',
        userType: data.userType === 'consumer' ? '消费者' : '经营者',
        submittedAt: data.submittedAt ? new Date(data.submittedAt).toLocaleString('zh-CN') : '未知',
        ip: data.ip || '未知',
        userAgent: data.userAgent || '未知',
        answers: data
      }
    }
    return null
  }

  const formattedDetail = formatDetailData(detailData)

  // 更新视频配置
  const handleUpdateVideoConfig = async () => {
    if (!editingVideoId.trim()) {
      setVideoConfigError('视频 ID 不能为空')
      return
    }

    try {
      setVideoConfigLoading(true)
      const response = await fetch('/api/video-config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          videoId: editingVideoId,
          title: editingVideoTitle
        })
      })
      if (!response.ok) {
        throw new Error('更新视频配置失败')
      }
      const data = await response.json()
      setVideoConfig(data.data)
      setVideoConfigError('')
      setShowVideoForm(false)
      alert('✅ 视频配置已更新成功！')
    } catch (err) {
      setVideoConfigError('更新视频配置失败，请重试')
      console.error(err)
    } finally {
      setVideoConfigLoading(false)
    }
  }

  // 初始加载和自动刷新
  useEffect(() => {
    fetchStats()
    fetchVideoConfig()
    fetchSurveyStats()

    if (!autoRefresh) return

    const interval = setInterval(() => {
      fetchStats()
      fetchSurveyStats()
    }, 5000) // 每 5 秒刷新一次
    return () => clearInterval(interval)
  }, [autoRefresh])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载中...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* 标题 */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📊 访问统计</h1>
          <p className="text-gray-600">实时访问数据分析</p>
        </div>

        {/* 视频配置管理 */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800">🎬 视频配置管理</h2>
            <button
              onClick={() => setShowVideoForm(!showVideoForm)}
              className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition font-medium"
            >
              {showVideoForm ? '❌ 取消' : '✏️ 编辑'}
            </button>
          </div>

          {videoConfigError && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 mb-4">
              <p className="text-red-700 text-sm">❌ {videoConfigError}</p>
            </div>
          )}

          {videoConfig && !showVideoForm && (
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">视频 ID:</span>
                <span className="font-mono text-sm bg-gray-200 px-3 py-1 rounded">{videoConfig.videoId}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">视频标题:</span>
                <span className="font-medium">{videoConfig.title}</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <span className="text-gray-600">更新时间:</span>
                <span className="text-sm text-gray-500">{new Date(videoConfig.updatedAt).toLocaleString('zh-CN')}</span>
              </div>
            </div>
          )}

          {showVideoForm && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">视频 ID</label>
                <input
                  type="text"
                  value={editingVideoId}
                  onChange={(e) => setEditingVideoId(e.target.value)}
                  placeholder="输入视频 ID"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">视频标题</label>
                <input
                  type="text"
                  value={editingVideoTitle}
                  onChange={(e) => setEditingVideoTitle(e.target.value)}
                  placeholder="输入视频标题"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
              <div className="flex gap-3">
                <button
                  onClick={handleUpdateVideoConfig}
                  disabled={videoConfigLoading}
                  className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-medium disabled:opacity-50"
                >
                  {videoConfigLoading ? '保存中...' : '💾 保存'}
                </button>
                <button
                  onClick={() => setShowVideoForm(false)}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition font-medium"
                >
                  取消
                </button>
              </div>
            </div>
          )}
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <p className="text-red-700">❌ {error}</p>
          </div>
        )}

        {/* 统计卡片 */}
        {stats && (
          <>
            {/* 概览卡片 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {/* 总访问量 */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-2">总访问量</p>
                    <p className="text-4xl font-bold text-orange-600">{stats.totalVisits}</p>
                  </div>
                  <div className="text-5xl">📈</div>
                </div>
              </div>

              {/* 今日访问量 */}
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm mb-2">今日访问量</p>
                    <p className="text-4xl font-bold text-blue-600">{stats.todayVisits}</p>
                  </div>
                  <div className="text-5xl">📅</div>
                </div>
              </div>
            </div>

            {/* 页面访问统计 */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">📄 页面访问统计</h2>
              <div className="space-y-3">
                {Object.entries(stats.pages).map(([page, count]) => (
                  <div key={page} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="font-medium text-gray-700">
                      {page === 'home' ? '🏠 首页' : page === 'merchant-query' ? '🏪 商户查询' : page}
                    </span>
                    <span className="text-lg font-bold text-orange-600">{count}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 用户调研和意见征集统计 */}
            {surveyStatsLoading ? (
              <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto mb-2"></div>
                  <p className="text-gray-600 text-sm">加载调研统计中...</p>
                </div>
              </div>
            ) : surveyStatsError ? (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
                <p className="text-red-700">❌ {surveyStatsError}</p>
              </div>
            ) : surveyStats ? (
              <Suspense fallback={
                <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto mb-2"></div>
                    <p className="text-gray-600 text-sm">加载图表中...</p>
                  </div>
                </div>
              }>
                <SurveyStatsCharts surveyStats={surveyStats} onViewDetail={handleViewDetail} />
              </Suspense>
            ) : null}

            {/* 最近访问记录 */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-800">🕐 最近访问记录</h2>
                <div className="flex items-center gap-2">
                  <label className="text-sm text-gray-600">自动刷新:</label>
                  <button
                    onClick={() => setAutoRefresh(!autoRefresh)}
                    className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                      autoRefresh
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}
                  >
                    {autoRefresh ? '✅ 开启' : '❌ 关闭'}
                  </button>
                  <button
                    onClick={fetchStats}
                    className="px-3 py-1 rounded-lg text-sm font-medium bg-orange-100 text-orange-700 hover:bg-orange-200 transition"
                  >
                    🔄 刷新
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b-2 border-gray-200">
                      <th className="text-left py-3 px-4 font-bold text-gray-700">时间</th>
                      <th className="text-left py-3 px-4 font-bold text-gray-700">页面</th>
                      <th className="text-left py-3 px-4 font-bold text-gray-700">IP 地址</th>
                      <th className="text-left py-3 px-4 font-bold text-gray-700">用户代理</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.lastVisits.map((visit, index) => (
                      <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-gray-600">
                          <div className="text-sm">{visit.date}</div>
                          <div className="text-xs text-gray-500">{visit.time}</div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="inline-block px-2 py-1 bg-orange-100 text-orange-700 rounded text-xs font-medium">
                            {visit.page === 'home' ? '🏠 首页' : visit.page === 'merchant-query' ? '🏪 商户查询' : visit.page}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-600 text-xs font-mono">{visit.ip}</td>
                        <td className="py-3 px-4 text-gray-600 text-xs truncate max-w-xs" title={visit.userAgent}>
                          {visit.userAgent.substring(0, 50)}...
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {stats.lastVisits.length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  暂无访问记录
                </div>
              )}
            </div>

            {/* 说明 */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-blue-700 text-sm">
                💡 <strong>说明:</strong> 访问数据存储在服务器的 <code className="bg-blue-100 px-2 py-1 rounded">.data/visits</code> 目录中，
                每条访问记录使用随机命名的 JSON 文件存储，避免被直接访问。
              </p>
            </div>
          </>
        )}

        {/* 详情对话框 */}
        <Dialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen}>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>{formattedDetail?.title || '详情'}</DialogTitle>
              <DialogDescription>查看完整的提交内容</DialogDescription>
            </DialogHeader>
            {detailLoading ? (
              <div className="py-8 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto mb-2"></div>
                <p className="text-gray-600">加载中...</p>
              </div>
            ) : formattedDetail ? (
              <div className="space-y-6 mt-4">
                {/* 基本信息 */}
                <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <span className="text-sm text-gray-600">用户类型:</span>
                    <span className="ml-2 font-medium">{formattedDetail.userType}</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">提交时间:</span>
                    <span className="ml-2 font-medium">{formattedDetail.submittedAt}</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">IP地址:</span>
                    <span className="ml-2 font-mono text-sm">{formattedDetail.ip}</span>
                  </div>
                  <div>
                    <span className="text-sm text-gray-600">用户代理:</span>
                    <span className="ml-2 text-sm truncate" title={formattedDetail.userAgent}>
                      {formattedDetail.userAgent}
                    </span>
                  </div>
                </div>

                {/* 意见征集详情 */}
                {formattedDetail.type === 'opinion' && (
                  <div className="space-y-4">
                    {formattedDetail.selectedDirections && formattedDetail.selectedDirections.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-3">选择的方向:</h3>
                        <div className="space-y-3">
                          {formattedDetail.selectedDirections.includes('direction1') && formattedDetail.direction1 && (
                            <div className="p-4 border border-gray-200 rounded-lg">
                              <h4 className="font-semibold text-gray-700 mb-2">方向一：关于旧账与新篇</h4>
                              <p className="text-gray-600 whitespace-pre-wrap">{formattedDetail.direction1}</p>
                            </div>
                          )}
                          {formattedDetail.selectedDirections.includes('direction2') && formattedDetail.direction2 && (
                            <div className="p-4 border border-gray-200 rounded-lg">
                              <h4 className="font-semibold text-gray-700 mb-2">方向二：关于信任与透明</h4>
                              <p className="text-gray-600 whitespace-pre-wrap">{formattedDetail.direction2}</p>
                            </div>
                          )}
                          {formattedDetail.selectedDirections.includes('direction3') && formattedDetail.direction3 && (
                            <div className="p-4 border border-gray-200 rounded-lg">
                              <h4 className="font-semibold text-gray-700 mb-2">方向三：关于模式与产品</h4>
                              <p className="text-gray-600 whitespace-pre-wrap">{formattedDetail.direction3}</p>
                            </div>
                          )}
                          {formattedDetail.selectedDirections.includes('direction4') && formattedDetail.direction4 && (
                            <div className="p-4 border border-gray-200 rounded-lg">
                              <h4 className="font-semibold text-gray-700 mb-2">方向四：关于参与和角色</h4>
                              <p className="text-gray-600 whitespace-pre-wrap">{formattedDetail.direction4}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                    {formattedDetail.freeText && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-800 mb-3">自由发言:</h3>
                        <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <p className="text-gray-600 whitespace-pre-wrap">{formattedDetail.freeText}</p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 用户调研详情 */}
                {formattedDetail.type === 'survey' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">调研答案:</h3>
                    <div className="space-y-3">
                      {Object.entries(formattedDetail.answers).map(([key, value]: [string, any]) => {
                        // 跳过元数据字段
                        if (['surveyId', 'submittedAt', 'ip', 'userAgent', 'status', 'createdAt', 'updatedAt', 'userType'].includes(key)) {
                          return null
                        }
                        if (!value || (Array.isArray(value) && value.length === 0)) {
                          return null
                        }
                        return (
                          <div key={key} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                            <div className="font-medium text-gray-700 mb-1">{key}:</div>
                            <div className="text-gray-600 text-sm">
                              {Array.isArray(value) ? value.join(', ') : String(value)}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-8 text-center text-gray-500">
                暂无数据
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  )
}

