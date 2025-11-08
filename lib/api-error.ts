import { NextResponse } from 'next/server'

/**
 * 统一 API 错误处理类
 */
export class ApiError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public code?: string
  ) {
    super(message)
    this.name = 'ApiError'
    // 在 Node.js 环境中使用 captureStackTrace
    if (typeof Error.captureStackTrace === 'function') {
      Error.captureStackTrace(this, this.constructor)
    }
  }

  toJSON() {
    return {
      success: false,
      code: this.code || 'UNKNOWN_ERROR',
      msg: this.message,
      data: null,
      ...(process.env.NODE_ENV === 'development' && { stack: this.stack })
    }
  }

  static badRequest(message: string, code?: string) {
    return new ApiError(400, message, code || 'BAD_REQUEST')
  }

  static unauthorized(message: string = '未授权') {
    return new ApiError(401, message, 'UNAUTHORIZED')
  }

  static forbidden(message: string = '禁止访问') {
    return new ApiError(403, message, 'FORBIDDEN')
  }

  static notFound(message: string = '资源未找到') {
    return new ApiError(404, message, 'NOT_FOUND')
  }

  static internal(message: string = '服务器内部错误') {
    return new ApiError(500, message, 'INTERNAL_ERROR')
  }
}

/**
 * 统一错误处理函数
 */
export function handleApiError(error: unknown): NextResponse {
  if (error instanceof ApiError) {
    return NextResponse.json(error.toJSON(), { status: error.statusCode })
  }

  // 记录未预期的错误
  console.error('Unexpected error:', error)
  
  return NextResponse.json(
    ApiError.internal('服务器内部错误').toJSON(),
    { status: 500 }
  )
}

