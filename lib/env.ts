/**
 * 环境变量配置和验证
 */

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'https://shop-api.shupaiec.com'
const API_SPYG_URL = process.env.NEXT_PUBLIC_API_SPYG_URL || 'https://spyg.shupaiec.com'

export const env = {
  // API 端点
  API_BASE_URL,
  API_SPYG_URL,
  
  // 阿里云配置
  ALIYUN_ACCESS_KEY_ID: process.env.ALIYUN_ACCESS_KEY_ID || '',
  ALIYUN_ACCESS_KEY_SECRET: process.env.ALIYUN_ACCESS_KEY_SECRET || '',
  NEXT_PUBLIC_ALIYUN_DOMAIN: process.env.NEXT_PUBLIC_ALIYUN_DOMAIN || '',
  NEXT_PUBLIC_ALIYUN_LICENSE_KEY: process.env.NEXT_PUBLIC_ALIYUN_LICENSE_KEY || '',
  
  // 环境
  NODE_ENV: process.env.NODE_ENV || 'development',
  LOG_LEVEL: process.env.LOG_LEVEL || (process.env.NODE_ENV === 'production' ? 'info' : 'debug'),
} as const

/**
 * 验证必需的环境变量
 */
export function validateEnv() {
  const required = [
    'ALIYUN_ACCESS_KEY_ID',
    'ALIYUN_ACCESS_KEY_SECRET',
  ] as const

  const missing: string[] = []
  
  for (const key of required) {
    if (!env[key]) {
      missing.push(key)
    }
  }

  if (missing.length > 0 && env.NODE_ENV === 'production') {
    throw new Error(`缺少必需的环境变量: ${missing.join(', ')}`)
  }
}

// 在生产环境启动时验证
if (env.NODE_ENV === 'production') {
  try {
    validateEnv()
  } catch (error) {
    console.error('环境变量验证失败:', error)
  }
}

