import { NextRequest, NextResponse } from 'next/server'
import { ApiError, handleApiError } from '@/lib/api-error'
import { logger } from '@/lib/logger'
import { env } from '@/lib/env'

/**
 * 登录API代理
 * 处理跨域问题
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // 构建请求头
    const headers = {
      'Content-Type': 'application/json; charset=utf-8',
      'platform': 'web',
      'platformversion': '1.0',
      'modeltype': 'web',
      'modelversion': '1.0',
      'appname': 'shupaiyigou',
      'deviceid': 'web-' + Math.random().toString(36).substring(2, 15),
      'appversion': '1.0.0',
      'appversioncode': '100',
      'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'accept-encoding': 'gzip'
    }

    // 使用环境变量配置的API端点
    const response = await fetch(`${env.API_BASE_URL}/user/login/login`, {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    })

    if (!response.ok) {
      logger.error('登录API调用失败', { status: response.status })
      throw ApiError.internal('登录服务暂时不可用')
    }

    const data = await response.json()
    
    logger.info('用户登录请求成功')
    
    return NextResponse.json(data)
  } catch (error) {
    logger.error('登录API错误', { error })
    return handleApiError(error)
  }
}
