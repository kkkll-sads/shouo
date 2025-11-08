import { NextRequest, NextResponse } from 'next/server'
import { ApiError, handleApiError } from '@/lib/api-error'
import { logger } from '@/lib/logger'
import { saveUserData, readUserData } from '@/lib/user-data-storage'

// 注意：已使用 lib/user-data-storage.ts 中的 readUserData 和 saveUserData
// 以下函数保留用于兼容，但推荐使用 lib 中的版本
function readUserDataLegacy(): any {
  const fs = require('fs')
  const path = require('path')
  const DATA_DIR = path.join(process.cwd(), 'data')
  const USER_DATA_FILE = path.join(DATA_DIR, 'user_data.json')
  
  // 确保数据目录存在
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
  if (!fs.existsSync(USER_DATA_FILE)) {
    // 如果文件不存在，创建一个空的JSON文件
    console.log('📝 user_data.json 文件不存在，正在创建...')
    const emptyData = {}
    const jsonString = JSON.stringify(emptyData, null, 2)
    fs.writeFileSync(USER_DATA_FILE, jsonString, 'utf-8')
    console.log('✅ 已创建空的 user_data.json 文件')
    return {}
  }
  try {
    const content = fs.readFileSync(USER_DATA_FILE, 'utf-8')
    console.log('📖 读取文件内容，长度:', content.length)
    
    // 先尝试直接解析（如果是纯JSON）
    try {
      const parsed = JSON.parse(content)
      console.log('✅ 直接解析成功，用户数:', Object.keys(parsed).length)
      return parsed
    } catch (e) {
      console.log('⚠️ 直接解析失败，尝试过滤注释...')
    }
    
    // 移除所有注释行（以 // 开头的行）
    const lines = content.split('\n')
    const jsonLines = lines.filter((line: string) => {
      const trimmed = line.trim()
      return trimmed && !trimmed.startsWith('//')
    })
    const jsonContent = jsonLines.join('\n').trim()
    
    if (jsonContent) {
      const parsed = JSON.parse(jsonContent)
      console.log('✅ 过滤注释后解析成功，用户数:', Object.keys(parsed).length)
      return parsed
    }
    
    console.log('⚠️ 过滤后内容为空')
    return {}
  } catch (error: any) {
    console.error('❌ 读取用户数据失败:', {
      error: error.message,
      fileExists: fs.existsSync(USER_DATA_FILE)
    })
    
    // 如果解析失败，尝试直接解析（可能是标准JSON）
    try {
      const content = fs.readFileSync(USER_DATA_FILE, 'utf-8')
      const parsed = JSON.parse(content)
      console.log('✅ 第二次尝试解析成功')
      return parsed
    } catch (e: any) {
      console.error('❌ 再次解析失败:', e.message)
      // 如果文件损坏，备份并创建新文件
      const backupPath = USER_DATA_FILE + '.backup.' + Date.now()
      try {
        fs.copyFileSync(USER_DATA_FILE, backupPath)
        console.log('💾 已备份损坏的文件到:', backupPath)
      } catch (backupError) {
        console.error('备份文件失败:', backupError)
      }
      // 创建新的空文件
      const emptyData = {}
      const jsonString = JSON.stringify(emptyData, null, 2)
      fs.writeFileSync(USER_DATA_FILE, jsonString, 'utf-8')
      console.log('📝 已创建新的空文件')
      return {}
    }
  }
}

// 保存用户数据为JSON格式（带中文注释）
// 注意：saveUserData 函数已从 @/lib/user-data-storage 导入，不再在此处定义
// 这样可以避免重复定义的错误

// 生成带中文注释的JSON内容（已废弃，不再使用）
function generateJsonWithComments(data: any): string {
  const jsonString = JSON.stringify(data, null, 2)
  
  // 添加文件头注释
  const headerComment = `// 树拍易购用户数据文件
// 自动生成时间: ${new Date().toLocaleString('zh-CN')}
// 文件说明: 包含用户登录后的所有API数据收集结果
// 数据结构: 按用户ID组织，每个用户包含多个API的返回数据

`

  // 添加数据说明注释
  const dataComment = `
// 数据字段说明:
// - property_my: 用户资产信息
// - property_detail: 资产详情统计
// - pay_log_share: 分享支付记录
// - pay_log_agent: 代理支付记录
// - cash_order: 提现订单记录
// - live_order: 直播订单记录
// - recommend_shop: 推荐店铺列表
// - live_user_auth: 直播用户认证信息
// - user_detail: 用户详细信息（包含密码）
// - results: API调用成功的结果
// - errors: API调用失败的错误信息
// - collected_at: 数据收集时间
// - total_apis: 总API数量
// - success_count: 成功API数量
// - error_count: 失败API数量
// - loginHistory: 登录历史记录数组（每次登录都会添加一条记录）
// - totalLogins: 总登录次数
// - firstLogin: 首次登录时间
// - lastUpdated: 最后更新时间

`

  return headerComment + dataComment + jsonString
}

/**
 * 保存用户API数据
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userId, apiType, data } = body

    if (!userId || !apiType || !data) {
      throw ApiError.badRequest('缺少必要参数')
    }

    // 使用带文件锁的保存函数
    await saveUserData(userId, {
      [apiType]: data
    })

    logger.info('用户数据保存成功', { userId, apiType })

    return NextResponse.json({
      success: true,
      message: `${apiType} 数据保存成功`,
      data: {
        userId,
        apiType,
        timestamp: new Date().toISOString()
      }
    })

  } catch (error) {
    logger.error('保存API数据错误', { error })
    return handleApiError(error)
  }
}

/**
 * 获取用户数据
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    const userData = await readUserData()

    if (userId) {
      return NextResponse.json({
        success: true,
        data: userData[userId] || null
      })
    } else {
      return NextResponse.json({
        success: true,
        data: userData
      })
    }

  } catch (error) {
    logger.error('获取用户数据错误', { error })
    return handleApiError(error)
  }
}
