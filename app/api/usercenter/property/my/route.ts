import { NextRequest, NextResponse } from 'next/server'
import { ApiError, handleApiError } from '@/lib/api-error'
import { proxyApiRequest } from '@/lib/api-helper'

/**
 * 用户资产API代理
 * POST /usercenter/property/my
 */
export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    const tokenHeader = request.headers.get('token')
    
    if (!authHeader || !tokenHeader) {
      throw ApiError.unauthorized('缺少认证信息')
    }

    // 使用统一的 API 代理函数
    const data = await proxyApiRequest('/usercenter/property/my', request, {
      method: 'POST',
      body: {}
    })
    
    return NextResponse.json(data)
  } catch (error) {
    return handleApiError(error)
  }
}
