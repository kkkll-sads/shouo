import { NextRequest } from 'next/server'
import { env } from './env'
import { logger } from './logger'
import { ApiError } from './api-error'

/**
 * 通用的 API 代理请求函数
 */
export async function proxyApiRequest(
  endpoint: string,
  request: NextRequest,
  options: {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE'
    body?: any
    baseUrl?: string
    additionalHeaders?: Record<string, string>
  } = {}
) {
  const {
    method = 'POST',
    body,
    baseUrl = env.API_BASE_URL,
    additionalHeaders = {}
  } = options

  // 构建请求头
  const headers: Record<string, string> = {
    'Content-Type': 'application/json; charset=utf-8',
    'platform': 'android',
    'platformversion': '12',
    'modeltype': 'web',
    'modelversion': '1.0',
    'appname': 'shupaiyigou',
    'deviceid': 'web-' + Math.random().toString(36).substring(2, 15),
    'appversion': '2.6.7',
    'appversioncode': '267',
    'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'accept-encoding': 'gzip',
    ...additionalHeaders
  }

  // 获取认证信息
  const authHeader = request.headers.get('authorization')
  const tokenHeader = request.headers.get('token')
  
  if (authHeader) headers['authorization'] = authHeader
  if (tokenHeader) headers['token'] = tokenHeader

  // 构建 URL
  const url = endpoint.startsWith('http') 
    ? endpoint 
    : `${baseUrl}${endpoint}`

  // 处理查询参数（GET 请求）
  let finalUrl = url
  if (method === 'GET') {
    const { searchParams } = new URL(request.url)
    const queryString = searchParams.toString()
    if (queryString) {
      finalUrl += `${finalUrl.includes('?') ? '&' : '?'}${queryString}`
    }
  }

  try {
    const response = await fetch(finalUrl, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined
    })

    if (!response.ok) {
      logger.error('API 调用失败', {
        url: finalUrl,
        status: response.status,
        method
      })
      throw ApiError.internal('API 服务暂时不可用')
    }

    const data = await response.json()
    logger.debug('API 调用成功', { url: finalUrl, method })
    
    return data
  } catch (error) {
    logger.error('API 请求错误', { url: finalUrl, error, method })
    throw error
  }
}

