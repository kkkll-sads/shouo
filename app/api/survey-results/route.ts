import { NextRequest, NextResponse } from 'next/server'
import { readSurveyData } from '@/lib/survey-storage'

/**
 * 获取所有调研和意见征集结果（支持分页、筛选、搜索）
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const pageSize = parseInt(searchParams.get('pageSize') || '20')
    const type = searchParams.get('type') // 'survey' | 'opinion' | null (全部)
    const userType = searchParams.get('userType') // 'consumer' | 'operator' | null
    const search = searchParams.get('search') // 搜索关键词
    
    const allData = await readSurveyData()
    
    // 转换为数组并添加ID
    let allItems: Array<{ id: string; data: any }> = Object.entries(allData).map(([id, data]) => ({
      id,
      data
    }))
    
    // 筛选类型
    if (type === 'survey') {
      allItems = allItems.filter(item => item.data.surveyId && !item.data.type)
    } else if (type === 'opinion') {
      allItems = allItems.filter(item => item.data.type === 'opinion-collection' || item.data.opinionId)
    }
    
    // 筛选用户类型
    if (userType) {
      allItems = allItems.filter(item => item.data.userType === userType)
    }
    
    // 搜索
    if (search && search.trim()) {
      const searchLower = search.toLowerCase()
      allItems = allItems.filter(item => {
        const data = item.data
        // 搜索ID
        if (item.id.toLowerCase().includes(searchLower)) return true
        // 搜索IP
        if (data.ip && data.ip.toLowerCase().includes(searchLower)) return true
        // 搜索城市（调研）
        if (data.q9 && data.q9.toLowerCase().includes(searchLower)) return true
        // 搜索方向内容（意见征集）
        if (data.direction1 && data.direction1.toLowerCase().includes(searchLower)) return true
        if (data.direction2 && data.direction2.toLowerCase().includes(searchLower)) return true
        if (data.direction3 && data.direction3.toLowerCase().includes(searchLower)) return true
        if (data.direction4 && data.direction4.toLowerCase().includes(searchLower)) return true
        // 搜索自由文本
        if (data.freeText && data.freeText.toLowerCase().includes(searchLower)) return true
        // 搜索其他问题答案
        if (data.q10 && data.q10.toLowerCase().includes(searchLower)) return true
        return false
      })
    }
    
    // 按时间排序（最新的在前）
    allItems.sort((a, b) => {
      const timeA = new Date(a.data.submittedAt || a.data.createdAt || 0).getTime()
      const timeB = new Date(b.data.submittedAt || b.data.createdAt || 0).getTime()
      return timeB - timeA
    })
    
    // 分页
    const total = allItems.length
    const totalPages = Math.ceil(total / pageSize)
    const start = (page - 1) * pageSize
    const end = start + pageSize
    const paginatedItems = allItems.slice(start, end)
    
    // 格式化数据
    const formattedItems = paginatedItems.map(item => {
      const data = item.data
      const submittedAt = data.submittedAt || data.createdAt
      const isSurvey = data.surveyId && !data.type
      const isOpinion = data.type === 'opinion-collection' || data.opinionId
      
      return {
        id: item.id,
        type: isSurvey ? 'survey' : isOpinion ? 'opinion' : 'unknown',
        userType: data.userType || 'unknown',
        submittedAt: submittedAt || '',
        date: submittedAt ? new Date(submittedAt).toLocaleDateString('zh-CN') : '',
        time: submittedAt ? new Date(submittedAt).toLocaleTimeString('zh-CN', { 
          hour: '2-digit', 
          minute: '2-digit',
          second: '2-digit'
        }) : '',
        ip: data.ip || 'unknown',
        // 调研特有字段
        ...(isSurvey && {
          city: data.q9 || '',
          hasQ10: !!data.q10
        }),
        // 意见征集特有字段
        ...(isOpinion && {
          selectedDirections: data.selectedDirections || [],
          selectedDirectionsCount: data.selectedDirections?.length || 0,
          hasFreeText: !!data.freeText
        })
      }
    })
    
    // 统计信息
    const stats = {
      total: allItems.length,
      surveys: allItems.filter(item => item.data.surveyId && !item.data.type).length,
      opinions: allItems.filter(item => item.data.type === 'opinion-collection' || item.data.opinionId).length,
      consumers: allItems.filter(item => item.data.userType === 'consumer').length,
      operators: allItems.filter(item => item.data.userType === 'operator').length
    }
    
    return NextResponse.json({
      success: true,
      data: {
        items: formattedItems,
        pagination: {
          page,
          pageSize,
          total,
          totalPages
        },
        stats
      }
    })
  } catch (error) {
    console.error('获取调研结果失败:', error)
    return NextResponse.json(
      { 
        success: false,
        error: '获取调研结果失败' 
      },
      { status: 500 }
    )
  }
}

