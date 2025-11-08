'use client'

import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'

interface SurveyResult {
  id: string
  type: 'survey' | 'opinion' | 'unknown'
  userType: string
  submittedAt: string
  date: string
  time: string
  ip: string
  city?: string
  hasQ10?: boolean
  selectedDirections?: string[]
  selectedDirectionsCount?: number
  hasFreeText?: boolean
}

interface Pagination {
  page: number
  pageSize: number
  total: number
  totalPages: number
}

interface Stats {
  total: number
  surveys: number
  opinions: number
  consumers: number
  operators: number
}

export default function SurveyResultsPage() {
  const [results, setResults] = useState<SurveyResult[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    pageSize: 20,
    total: 0,
    totalPages: 0
  })
  const [stats, setStats] = useState<Stats | null>(null)
  
  // 筛选和搜索状态
  const [typeFilter, setTypeFilter] = useState<string>('all')
  const [userTypeFilter, setUserTypeFilter] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchInput, setSearchInput] = useState('')
  
  // 详情对话框状态
  const [detailDialogOpen, setDetailDialogOpen] = useState(false)
  const [detailData, setDetailData] = useState<any>(null)
  const [detailLoading, setDetailLoading] = useState(false)

  // 获取数据
  const fetchResults = async (page: number = 1) => {
    try {
      setLoading(true)
      setError('')
      
      const params = new URLSearchParams({
        page: page.toString(),
        pageSize: '20' // 固定每页20条
      })
      
      if (typeFilter !== 'all') {
        params.append('type', typeFilter)
      }
      
      if (userTypeFilter !== 'all') {
        params.append('userType', userTypeFilter)
      }
      
      if (searchQuery.trim()) {
        params.append('search', searchQuery.trim())
      }
      
      const response = await fetch(`/api/survey-results?${params.toString()}`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      
      const data = await response.json()
      if (data.success && data.data) {
        setResults(data.data.items)
        setPagination(data.data.pagination)
        setStats(data.data.stats)
      } else {
        throw new Error(data.error || '获取数据失败')
      }
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : '获取数据失败'
      setError(`获取数据失败: ${errorMsg}`)
      console.error('获取调研结果失败:', err)
    } finally {
      setLoading(false)
    }
  }

  // 搜索处理
  const handleSearch = () => {
    setSearchQuery(searchInput)
    setPagination(prev => ({ ...prev, page: 1 }))
  }

  // 重置筛选
  const handleResetFilters = () => {
    setTypeFilter('all')
    setUserTypeFilter('all')
    setSearchInput('')
    setSearchQuery('')
    setPagination(prev => ({ ...prev, page: 1 }))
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

  // 初始加载和筛选条件变化时重新获取
  useEffect(() => {
    fetchResults(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typeFilter, userTypeFilter, searchQuery])

  // 分页处理
  const handlePageChange = (newPage: number) => {
    fetchResults(newPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* 标题 */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">📋 调研和意见结果</h1>
          <p className="text-gray-600">查看所有用户调研和意见征集结果</p>
        </div>

        {/* 统计卡片 */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-gray-600 text-sm mb-1">总数</p>
              <p className="text-2xl font-bold text-orange-600">{stats.total}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-gray-600 text-sm mb-1">用户调研</p>
              <p className="text-2xl font-bold text-blue-600">{stats.surveys}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-gray-600 text-sm mb-1">意见征集</p>
              <p className="text-2xl font-bold text-green-600">{stats.opinions}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-gray-600 text-sm mb-1">消费者</p>
              <p className="text-2xl font-bold text-purple-600">{stats.consumers}</p>
            </div>
            <div className="bg-white rounded-lg shadow p-4">
              <p className="text-gray-600 text-sm mb-1">经营者</p>
              <p className="text-2xl font-bold text-indigo-600">{stats.operators}</p>
            </div>
          </div>
        )}

        {/* 筛选和搜索 */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">类型</label>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="选择类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部</SelectItem>
                  <SelectItem value="survey">用户调研</SelectItem>
                  <SelectItem value="opinion">意见征集</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">用户类型</label>
              <Select value={userTypeFilter} onValueChange={setUserTypeFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="选择用户类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部</SelectItem>
                  <SelectItem value="consumer">消费者</SelectItem>
                  <SelectItem value="operator">经营者</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">搜索</label>
              <div className="flex gap-2">
                <Input
                  placeholder="搜索ID、IP、城市、内容..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                />
                <Button onClick={handleSearch}>搜索</Button>
              </div>
            </div>
            <div className="flex items-end">
              <Button variant="outline" onClick={handleResetFilters} className="w-full">
                重置筛选
              </Button>
            </div>
          </div>
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-700">❌ {error}</p>
          </div>
        )}

        {/* 数据表格 */}
        {loading ? (
          <div className="bg-white rounded-lg shadow-lg p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-600 mx-auto mb-4"></div>
            <p className="text-gray-600">加载中...</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b-2 border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 font-bold text-gray-700">ID</th>
                    <th className="text-left py-3 px-4 font-bold text-gray-700">类型</th>
                    <th className="text-left py-3 px-4 font-bold text-gray-700">用户类型</th>
                    <th className="text-left py-3 px-4 font-bold text-gray-700">提交时间</th>
                    <th className="text-left py-3 px-4 font-bold text-gray-700">IP地址</th>
                    <th className="text-left py-3 px-4 font-bold text-gray-700">其他信息</th>
                    <th className="text-left py-3 px-4 font-bold text-gray-700">操作</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((result) => (
                    <tr key={result.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <span className="font-mono text-xs text-gray-600">{result.id.substring(0, 20)}...</span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                          result.type === 'survey' 
                            ? 'bg-blue-100 text-blue-700' 
                            : result.type === 'opinion'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {result.type === 'survey' ? '📋 调研' : result.type === 'opinion' ? '💬 意见' : '❓ 未知'}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                          result.userType === 'consumer'
                            ? 'bg-purple-100 text-purple-700'
                            : 'bg-indigo-100 text-indigo-700'
                        }`}>
                          {result.userType === 'consumer' ? '👤 消费者' : result.userType === 'operator' ? '🏪 经营者' : '❓ 未知'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600">
                        <div className="text-sm">{result.date}</div>
                        <div className="text-xs text-gray-500">{result.time}</div>
                      </td>
                      <td className="py-3 px-4">
                        <span className="font-mono text-xs text-gray-600">{result.ip}</span>
                      </td>
                      <td className="py-3 px-4 text-xs text-gray-600">
                        {result.type === 'survey' && (
                          <div>
                            {result.city && <div>📍 {result.city}</div>}
                            {result.hasQ10 && <div>📞 有联系方式</div>}
                          </div>
                        )}
                        {result.type === 'opinion' && (
                          <div>
                            <div>📝 {result.selectedDirectionsCount || 0} 个方向</div>
                            {result.hasFreeText && <div>💬 有自由发言</div>}
                          </div>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleViewDetail(result.id)}
                        >
                          查看详情
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {results.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                暂无数据
              </div>
            )}

            {/* 分页 */}
            {pagination.totalPages > 1 && (
              <div className="border-t border-gray-200 px-4 py-4 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  共 {pagination.total} 条记录，第 {pagination.page} / {pagination.totalPages} 页
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(pagination.page - 1)}
                    disabled={pagination.page === 1}
                  >
                    上一页
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handlePageChange(pagination.page + 1)}
                    disabled={pagination.page === pagination.totalPages}
                  >
                    下一页
                  </Button>
                </div>
              </div>
            )}
          </div>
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

