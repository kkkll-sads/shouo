import { NextRequest, NextResponse } from 'next/server'
import { readSurveyData } from '@/lib/survey-storage'

/**
 * 获取用户调研和意见征集的统计信息
 */
export async function GET(request: NextRequest) {
  try {
    const allData = await readSurveyData()
    
    const today = new Date().toISOString().split('T')[0] // YYYY-MM-DD格式
    const todayStart = new Date(today + 'T00:00:00.000Z').getTime()
    
    let totalSurveys = 0 // 用户调研总数
    let totalOpinions = 0 // 意见征集总数
    let todaySurveys = 0 // 今日用户调研数
    let todayOpinions = 0 // 今日意见征集数
    
    const surveysByUserType: Record<string, number> = {
      consumer: 0,
      operator: 0
    }
    
    const opinionsByUserType: Record<string, number> = {
      consumer: 0,
      operator: 0
    }
    
    const recentSurveys: Array<{
      surveyId: string
      userType: string
      submittedAt: string
      date: string
      time: string
      ip: string
    }> = []
    
    const recentOpinions: Array<{
      opinionId: string
      userType: string
      submittedAt: string
      date: string
      time: string
      ip: string
      selectedDirectionsCount: number
    }> = []
    
    // 遍历所有数据
    Object.entries(allData).forEach(([id, data]: [string, any]) => {
      const submittedAt = data.submittedAt || data.createdAt
      if (!submittedAt) return
      
      const submitTime = new Date(submittedAt).getTime()
      const isToday = submitTime >= todayStart
      
      const formattedDate = new Date(submittedAt).toLocaleDateString('zh-CN')
      const formattedTime = new Date(submittedAt).toLocaleTimeString('zh-CN', { 
        hour: '2-digit', 
        minute: '2-digit' 
      })
      
      // 用户调研数据
      if (data.surveyId && !data.type) {
        totalSurveys++
        if (isToday) todaySurveys++
        
        const userType = data.userType || 'unknown'
        surveysByUserType[userType] = (surveysByUserType[userType] || 0) + 1
        
        recentSurveys.push({
          surveyId: id,
          userType,
          submittedAt,
          date: formattedDate,
          time: formattedTime,
          ip: data.ip || 'unknown'
        })
      }
      
      // 意见征集数据
      if (data.type === 'opinion-collection' || data.opinionId) {
        totalOpinions++
        if (isToday) todayOpinions++
        
        const userType = data.userType || 'unknown'
        opinionsByUserType[userType] = (opinionsByUserType[userType] || 0) + 1
        
        recentOpinions.push({
          opinionId: id,
          userType,
          submittedAt,
          date: formattedDate,
          time: formattedTime,
          ip: data.ip || 'unknown',
          selectedDirectionsCount: data.selectedDirections?.length || 0
        })
      }
    })
    
    // 按时间排序，取最近10条
    recentSurveys.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    recentOpinions.sort((a, b) => new Date(b.submittedAt).getTime() - new Date(a.submittedAt).getTime())
    
    // 计算趋势数据（最近7天）
    const last7Days: Array<{ date: string; surveys: number; opinions: number }> = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const dayStart = new Date(dateStr + 'T00:00:00.000Z').getTime()
      const dayEnd = dayStart + 24 * 60 * 60 * 1000
      
      let daySurveys = 0
      let dayOpinions = 0
      
      Object.values(allData).forEach((data: any) => {
        const submittedAt = data.submittedAt || data.createdAt
        if (!submittedAt) return
        
        const submitTime = new Date(submittedAt).getTime()
        if (submitTime >= dayStart && submitTime < dayEnd) {
          if (data.surveyId && !data.type) {
            daySurveys++
          } else if (data.type === 'opinion-collection' || data.opinionId) {
            dayOpinions++
          }
        }
      })
      
      last7Days.push({
        date: date.toLocaleDateString('zh-CN', { month: 'short', day: 'numeric' }),
        surveys: daySurveys,
        opinions: dayOpinions
      })
    }
    
    // 计算意见征集方向选择统计
    const directionStats: Record<string, number> = {
      direction1: 0,
      direction2: 0,
      direction3: 0,
      direction4: 0
    }
    
    Object.values(allData).forEach((data: any) => {
      if (data.type === 'opinion-collection' || data.opinionId) {
        const selectedDirections = data.selectedDirections || []
        selectedDirections.forEach((dir: string) => {
          if (dir in directionStats) {
            directionStats[dir]++
          }
        })
      }
    })
    
    return NextResponse.json({
      success: true,
      data: {
        surveys: {
          total: totalSurveys,
          today: todaySurveys,
          byUserType: surveysByUserType,
          recent: recentSurveys.slice(0, 10)
        },
        opinions: {
          total: totalOpinions,
          today: todayOpinions,
          byUserType: opinionsByUserType,
          recent: recentOpinions.slice(0, 10)
        },
        trends: {
          last7Days
        },
        directionStats: {
          direction1: { count: directionStats.direction1, name: '关于旧账与新篇' },
          direction2: { count: directionStats.direction2, name: '关于信任与透明' },
          direction3: { count: directionStats.direction3, name: '关于模式与产品' },
          direction4: { count: directionStats.direction4, name: '关于参与和角色' }
        }
      }
    })
  } catch (error) {
    console.error('获取调研统计失败:', error)
    return NextResponse.json(
      { 
        success: false,
        error: '获取调研统计失败' 
      },
      { status: 500 }
    )
  }
}
