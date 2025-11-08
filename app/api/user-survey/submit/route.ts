import { NextRequest, NextResponse } from 'next/server'
import { ApiError, handleApiError } from '@/lib/api-error'
import { logger } from '@/lib/logger'
import { saveSurveyData, readSurveyData } from '@/lib/survey-storage'

interface SurveySubmission {
  userType?: 'consumer' | 'operator'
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
  submittedAt?: string
  ip?: string
  userAgent?: string
}

/**
 * 提交用户调研表单
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const surveyData: SurveySubmission = body

    // 验证用户类型
    if (!surveyData.userType) {
      throw ApiError.badRequest('请选择用户类型')
    }

    // 验证必要字段（通用问题）
    if (!surveyData.q1 || !surveyData.q2 || !surveyData.q3 || !surveyData.q4) {
      throw ApiError.badRequest('请完成所有必填问题')
    }

    if (!surveyData.q5 || !surveyData.q6 || !surveyData.q7 || !surveyData.q8) {
      throw ApiError.badRequest('请完成所有必填问题')
    }

    if (!surveyData.q9) {
      throw ApiError.badRequest('请填写所在城市')
    }

    // 经营者专属问题验证
    if (surveyData.userType === 'operator') {
      if (!surveyData.q11 || !surveyData.q12 || !surveyData.q13 || surveyData.q13.length === 0) {
        throw ApiError.badRequest('请完成所有经营者专属问题')
      }
    }

    // 获取客户端信息
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown'
    const userAgent = request.headers.get('user-agent') || 'unknown'

    // 生成唯一ID（使用时间戳 + 随机数）
    const surveyId = `survey_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`

    // 准备保存的数据
    const dataToSave = {
      surveyId,
      ...surveyData,
      submittedAt: new Date().toISOString(),
      ip: ip.split(',')[0].trim(), // 取第一个IP（如果有多个）
      userAgent,
      status: 'completed'
    }

    // 保存调研数据
    await saveSurveyData(surveyId, dataToSave)

    logger.info('用户调研提交成功', {
      surveyId,
      hasQ10: !!surveyData.q10,
      city: surveyData.q9
    })

    return NextResponse.json({
      success: true,
      message: '调研提交成功，感谢您的参与！',
      data: {
        surveyId,
        submittedAt: dataToSave.submittedAt
      }
    })

  } catch (error) {
    logger.error('提交用户调研失败', { error })
    return handleApiError(error)
  }
}

/**
 * 获取调研统计数据（可选，用于管理后台）
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const pageSize = parseInt(searchParams.get('pageSize') || '10')

    const surveys = await readSurveyData()
    const allSurveys = Object.values(surveys) as any[]
    
    // 分页
    const start = (page - 1) * pageSize
    const end = start + pageSize
    const paginatedSurveys = allSurveys.slice(start, end)

    return NextResponse.json({
      success: true,
      data: {
        surveys: paginatedSurveys,
        total: allSurveys.length,
        page,
        pageSize,
        totalPages: Math.ceil(allSurveys.length / pageSize)
      }
    })

  } catch (error) {
    logger.error('获取调研数据失败', { error })
    return handleApiError(error)
  }
}

