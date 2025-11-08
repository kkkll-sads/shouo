/**
 * 统一日志系统
 * 自动过滤敏感信息，支持日志级别控制
 */

type LogLevel = 'error' | 'warn' | 'info' | 'debug'

class Logger {
  private logLevel: LogLevel

  constructor() {
    this.logLevel = (process.env.LOG_LEVEL as LogLevel) || 
                    (process.env.NODE_ENV === 'production' ? 'info' : 'debug')
  }

  private shouldLog(level: LogLevel): boolean {
    const levels: LogLevel[] = ['error', 'warn', 'info', 'debug']
    return levels.indexOf(level) <= levels.indexOf(this.logLevel)
  }

  private sanitize(data: any): any {
    if (typeof data !== 'object' || data === null) {
      return data
    }

    if (Array.isArray(data)) {
      return data.map(item => this.sanitize(item))
    }

    const sanitized = { ...data }
    const sensitiveKeys = [
      'password', 'salt', 'token', 'jwtToken', 
      'accessKey', 'secret', 'authorization',
      'access_key', 'secret_key', 'api_key'
    ]
    
    for (const key of sensitiveKeys) {
      if (key in sanitized) {
        sanitized[key] = '[REDACTED]'
      }
      // 也检查嵌套对象
      if (sanitized[key] && typeof sanitized[key] === 'object') {
        sanitized[key] = this.sanitize(sanitized[key])
      }
    }

    return sanitized
  }

  error(message: string, data?: any) {
    if (this.shouldLog('error')) {
      console.error(`[ERROR] ${message}`, data ? this.sanitize(data) : '')
    }
  }

  warn(message: string, data?: any) {
    if (this.shouldLog('warn')) {
      console.warn(`[WARN] ${message}`, data ? this.sanitize(data) : '')
    }
  }

  info(message: string, data?: any) {
    if (this.shouldLog('info')) {
      console.info(`[INFO] ${message}`, data ? this.sanitize(data) : '')
    }
  }

  debug(message: string, data?: any) {
    if (this.shouldLog('debug')) {
      console.debug(`[DEBUG] ${message}`, data ? this.sanitize(data) : '')
    }
  }
}

export const logger = new Logger()

