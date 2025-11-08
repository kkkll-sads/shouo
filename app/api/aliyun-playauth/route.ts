import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { ApiError, handleApiError } from '@/lib/api-error'
import { logger } from '@/lib/logger'
import { env } from '@/lib/env'

/**
 * 生成阿里云 API 签名
 */
function generateSignature(
  method: string,
  canonicalizedQueryString: string,
  accessKeySecret: string
): string {
  const stringToSign = `${method}&${encodeURIComponent('/')}&${encodeURIComponent(canonicalizedQueryString)}`
  const key = `${accessKeySecret}&`
  const signature = crypto
    .createHmac('sha1', key)
    .update(stringToSign)
    .digest('base64')
  return signature
}

/**
 * 获取阿里云 VOD PlayAuth
 * 用于播放受保护的视频
 */
export async function POST(request: NextRequest) {
  try {
    const { videoId } = await request.json()

    if (!videoId) {
      throw ApiError.badRequest('缺少 videoId 参数')
    }

    const accessKeyId = env.ALIYUN_ACCESS_KEY_ID
    const accessKeySecret = env.ALIYUN_ACCESS_KEY_SECRET

    if (!accessKeyId || !accessKeySecret) {
      logger.error('缺少阿里云凭证', { 
        hasAccessKeyId: !!accessKeyId, 
        hasAccessKeySecret: !!accessKeySecret 
      })
      throw ApiError.internal(
        '服务器配置错误：缺少阿里云访问凭证。请检查环境变量 ALIYUN_ACCESS_KEY_ID 和 ALIYUN_ACCESS_KEY_SECRET'
      )
    }

    // 构建请求参数
    const timestamp = new Date().toISOString()
    const nonce = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
    const params: Record<string, string> = {
      Action: 'GetVideoPlayAuth',
      VideoId: videoId,
      AccessKeyId: accessKeyId,
      SignatureMethod: 'HMAC-SHA1',
      SignatureVersion: '1.0',
      Timestamp: timestamp,
      SignatureNonce: nonce,
      Format: 'JSON',
      Version: '2017-03-21'
    }

    // 排序参数
    const sortedParams = Object.keys(params)
      .sort()
      .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
      .join('&')

    // 生成签名
    const signature = generateSignature('POST', sortedParams, accessKeySecret)
    const signedParams = `${sortedParams}&Signature=${encodeURIComponent(signature)}`

    // 调用阿里云 API (使用香港地域)
    const response = await fetch('https://vod.ap-southeast-1.aliyuncs.com/', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Shupai-Website/1.0'
      },
      body: signedParams
    })

    if (!response.ok) {
      const errorText = await response.text()
      logger.error('阿里云 API HTTP 错误', { 
        status: response.status, 
        statusText: response.statusText,
        errorText 
      })
      let errorMessage = `阿里云服务错误 (${response.status})`
      try {
        const errorData = JSON.parse(errorText)
        if (errorData.Message) {
          errorMessage = `阿里云服务错误: ${errorData.Message}`
        }
      } catch {
        // 如果无法解析错误响应，使用原始文本
        if (errorText) {
          errorMessage = `阿里云服务错误: ${errorText.substring(0, 200)}`
        }
      }
      throw ApiError.internal(errorMessage)
    }

    const data = await response.json()
    logger.debug('阿里云 API 响应', { videoId })

    if (data.PlayAuth) {
      // PlayAuthExpiration 通常是秒数，确保是数字
      const expiration = parseInt(data.PlayAuthExpiration) || 7200
      logger.info('PlayAuth 获取成功', { videoId, expiration })

      return NextResponse.json({
        success: true,
        playAuth: data.PlayAuth,
        videoId: videoId,
        expiration: expiration
      })
    } else if (data.Code) {
      logger.error('阿里云 API 错误', { code: data.Code, message: data.Message })
      throw ApiError.internal(`获取 PlayAuth 失败: ${data.Message}`)
    } else {
      logger.error('未知错误', { data })
      throw ApiError.internal('获取 PlayAuth 失败')
    }
  } catch (error) {
    if (error instanceof ApiError) {
      logger.error('获取 PlayAuth 错误', { 
        statusCode: error.statusCode,
        message: error.message,
        code: error.code 
      })
    } else {
      logger.error('获取 PlayAuth 异常', { 
        error: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined
      })
    }
    return handleApiError(error)
  }
}

/**
 * GET 请求 - 用于测试
 */
export async function GET(request: NextRequest) {
  const videoId = request.nextUrl.searchParams.get('videoId')

  if (!videoId) {
    throw ApiError.badRequest('缺少 videoId 参数')
  }

  // 转发到 POST 处理
  return POST(
    new NextRequest(request, {
      method: 'POST',
      body: JSON.stringify({ videoId })
    })
  )
}

