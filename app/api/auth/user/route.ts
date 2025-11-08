import { NextRequest, NextResponse } from 'next/server'
import { ApiError, handleApiError } from '@/lib/api-error'
import { proxyApiRequest } from '@/lib/api-helper'

/**
 * 获取用户信息API代理
 * 处理跨域问题
 */
export async function POST(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    const tokenHeader = request.headers.get('token')
    
    if (!authHeader || !tokenHeader) {
      throw ApiError.unauthorized('缺少认证信息')
    }

    // 使用统一的 API 代理函数
    const data = await proxyApiRequest('/user/getUser', request, {
      method: 'POST',
      body: {}
    })
    
    return NextResponse.json(data)
  } catch (error) {
    return handleApiError(error)
  }
}
