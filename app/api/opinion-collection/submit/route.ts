import { NextRequest, NextResponse } from 'next/server'
import { ApiError, handleApiError } from '@/lib/api-error'
import { logger } from '@/lib/logger'
import { saveSurveyData } from '@/lib/survey-storage'

interface OpinionSubmission {
  userType?: 'consumer' | 'operator'
  selectedDirections?: string[] // 选择的方向
  direction1?: string // 关于旧账与新篇
  direction2?: string // 关于信任与透明
  direction3?: string // 关于模式与产品
  direction4?: string // 关于参与和角色
  freeText?: string // 第二部分：无所不谈（可选）
  submittedAt?: string
  ip?: string
  userAgent?: string
}

/**
 * 提交意见征集表单
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const opinionData: OpinionSubmission = body

    // 验证用户类型
    if (!opinionData.userType) {
      throw ApiError.badRequest('请选择用户类型')
    }

    // 验证：必须选择至少1个方向，最多3个
    if (!opinionData.selectedDirections || opinionData.selectedDirections.length === 0) {
      throw ApiError.badRequest('请至少选择一个方向')
    }

    if (opinionData.selectedDirections.length > 3) {
      throw ApiError.badRequest('最多只能选择3个方向')
    }

    // 验证：选择的方向必须有对应的内容
    const validDirections = ['direction1', 'direction2', 'direction3', 'direction4']
    for (const directionId of opinionData.selectedDirections) {
      if (!validDirections.includes(directionId)) {
        throw ApiError.badRequest('无效的方向选择')
      }

      const content = opinionData[directionId as keyof OpinionSubmission] as string
      if (!content || !content.trim()) {
        throw ApiError.badRequest(`请填写方向"${directionId}"的内容`)
      }
    }

    // 获取客户端信息
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown'
    const userAgent = request.headers.get('user-agent') || 'unknown'

    // 生成唯一ID
    const opinionId = `opinion_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`

    // 准备保存的数据
    const dataToSave = {
      opinionId,
      type: 'opinion-collection',
      ...opinionData,
      submittedAt: new Date().toISOString(),
      ip: ip.split(',')[0].trim(),
      userAgent,
      status: 'completed'
    }

    // 保存意见征集数据
    await saveSurveyData(opinionId, dataToSave)

    logger.info('意见征集提交成功', {
      opinionId,
      userType: opinionData.userType,
      selectedDirectionsCount: opinionData.selectedDirections.length,
      hasFreeText: !!opinionData.freeText
    })

    return NextResponse.json({
      success: true,
      message: '意见征集提交成功，感谢您的参与！',
      data: {
        opinionId,
        submittedAt: dataToSave.submittedAt
      }
    })

  } catch (error) {
    logger.error('提交意见征集失败', { error })
    return handleApiError(error)
  }
}

