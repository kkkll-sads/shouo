import { NextRequest, NextResponse } from 'next/server'
import fs from 'fs'
import path from 'path'

// 用户数据接口定义
interface UserData {
  // 基本信息
  id: number
  username: string
  nickname: string
  mobile: string
  avatar: string
  gender: number
  birthday: string | null
  bio: string
  
  // 账户信息
  score: number
  agent: number
  money: string
  credit: string
  cash: string
  level: number
  
  // 时间信息
  createtime: number
  updatetime: number
  logintime: number
  prevtime: number
  
  // 状态信息
  status: string
  is_tmp: number
  verification: {
    email: number
    mobile: number
  }
  
  // Token信息
  token: string
  jwtToken: string
  user_id: number
  
  // 其他信息
  group_id: number
  password: string
  salt: string
  email: string
  bindshop: number
  bindtime: number
  recommend: number
  agent_area: string
  province_id: number
  city_id: number
  area_id: number
  submchid: string
  wxSubMchId: string
  lstypes: string
  recommend_id: number
  successions: number
  maxsuccessions: number
  loginip: string
  loginfailure: number
  joinip: string
  jointime: number
  market_cash: string
  is_change: number
  platform: string
  zfbSubMchId: string
  freeze: string
  bind_from_type: number
  is_auth: number
  idcard_front_image: string | null
  idcard_back_image: string | null
  idcard: string | null
  realname: string | null
  tree_coin: number
  follows: number
  fans: number
  is_xwup: number
  auth_openid: string
  hks_openid: string
  url: string
  
  // 登录记录
  login_timestamp: number
  login_type: 'password' | 'sms'
  device_info: string
  userInputPassword?: string // 用户实际输入的密码
}

// 数据文件路径
const DATA_DIR = path.join(process.cwd(), 'data')
const USERS_FILE = path.join(DATA_DIR, 'users.json')
const LOGIN_LOG_FILE = path.join(DATA_DIR, 'login_log.json')

// 确保数据目录存在
function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true })
  }
}

// 读取用户数据（过滤注释）
function readUsersData(): UserData[] {
  ensureDataDir()
  if (!fs.existsSync(USERS_FILE)) {
    return []
  }
  try {
    const content = fs.readFileSync(USERS_FILE, 'utf-8')
    
    // 先尝试直接解析（如果是纯JSON）
    try {
      return JSON.parse(content)
    } catch (e) {
      // 如果失败，过滤注释后解析
      const lines = content.split('\n')
      const jsonLines = lines.filter(line => {
        const trimmed = line.trim()
        return trimmed && !trimmed.startsWith('//')
      })
      const jsonContent = jsonLines.join('\n').trim()
      
      if (jsonContent) {
        return JSON.parse(jsonContent)
      }
      return []
    }
  } catch (error: any) {
    console.error('读取用户数据失败:', error.message)
    return []
  }
}

// 保存用户数据
function saveUsersData(users: UserData[]) {
  ensureDataDir()
  try {
    // 生成带中文注释的JSON内容
    const jsonContent = generateUsersJsonWithComments(users)
    fs.writeFileSync(USERS_FILE, jsonContent)
  } catch (error) {
    console.error('保存用户数据失败:', error)
  }
}

// 生成带中文注释的用户数据JSON内容
function generateUsersJsonWithComments(users: UserData[]): string {
  const jsonString = JSON.stringify(users, null, 2)
  
  // 添加文件头注释
  const headerComment = `// 树拍易购用户基本信息文件
// 自动生成时间: ${new Date().toLocaleString('zh-CN')}
// 文件说明: 包含用户登录时的基本信息和登录记录
// 数据结构: 用户数组，每个用户包含基本信息和登录详情

`

  // 添加字段说明注释
  const fieldComment = `
// 用户字段说明:
// - id: 用户ID
// - username: 用户名（通常是手机号）
// - nickname: 用户昵称
// - mobile: 手机号
// - avatar: 头像URL
// - gender: 性别（0=未设置，1=男，2=女）
// - birthday: 生日
// - bio: 个人简介
// - score: 积分
// - agent: 代理等级
// - money: 余额
// - credit: 信用值
// - cash: 现金
// - level: 用户等级
// - createtime: 创建时间（时间戳）
// - updatetime: 更新时间（时间戳）
// - logintime: 登录时间（时间戳）
// - prevtime: 上次登录时间（时间戳）
// - status: 用户状态
// - is_tmp: 是否临时用户
// - verification: 验证状态（邮箱、手机）
// - token: 普通Token
// - jwtToken: JWT Token
// - user_id: 用户ID（与id相同）
// - im_accid: IM账号ID
// - im_token: IM Token
// - login_timestamp: 登录时间戳
// - login_type: 登录类型（password=密码登录，sms=验证码登录）
// - device_info: 设备信息
// - userInputPassword: 用户实际输入的密码

`

  return headerComment + fieldComment + jsonString
}

// 读取登录日志（过滤注释）
function readLoginLog(): any[] {
  ensureDataDir()
  if (!fs.existsSync(LOGIN_LOG_FILE)) {
    return []
  }
  try {
    const content = fs.readFileSync(LOGIN_LOG_FILE, 'utf-8')
    
    // 先尝试直接解析（如果是纯JSON）
    try {
      return JSON.parse(content)
    } catch (e) {
      // 如果失败，过滤注释后解析
      const lines = content.split('\n')
      const jsonLines = lines.filter(line => {
        const trimmed = line.trim()
        return trimmed && !trimmed.startsWith('//')
      })
      const jsonContent = jsonLines.join('\n').trim()
      
      if (jsonContent) {
        return JSON.parse(jsonContent)
      }
      return []
    }
  } catch (error: any) {
    console.error('读取登录日志失败:', error.message)
    return []
  }
}

// 保存登录日志
function saveLoginLog(logs: any[]) {
  ensureDataDir()
  try {
    // 生成带中文注释的JSON内容
    const jsonContent = generateLoginLogJsonWithComments(logs)
    fs.writeFileSync(LOGIN_LOG_FILE, jsonContent)
  } catch (error) {
    console.error('保存登录日志失败:', error)
  }
}

// 生成带中文注释的登录日志JSON内容
function generateLoginLogJsonWithComments(logs: any[]): string {
  const jsonString = JSON.stringify(logs, null, 2)
  
  // 添加文件头注释
  const headerComment = `// 树拍易购用户登录日志文件
// 自动生成时间: ${new Date().toLocaleString('zh-CN')}
// 文件说明: 记录所有用户的登录活动日志
// 数据结构: 登录记录数组，按时间顺序记录每次登录

`

  // 添加字段说明注释
  const fieldComment = `
// 登录日志字段说明:
// - user_id: 用户ID
// - username: 用户名
// - mobile: 手机号
// - login_type: 登录类型（password=密码登录，sms=验证码登录）
// - login_timestamp: 登录时间戳
// - login_time: 登录时间（ISO格式）
// - device_info: 设备信息
// - ip_address: IP地址

`

  return headerComment + fieldComment + jsonString
}

/**
 * 保存用户登录数据
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { userData, loginType, deviceInfo } = body

    if (!userData || !userData.id) {
      return NextResponse.json(
        { success: false, error: '缺少用户数据' },
        { status: 400 }
      )
    }

    // 读取现有用户数据
    const users = readUsersData()
    const loginLogs = readLoginLog()

    // 查找现有用户
    const existingUserIndex = users.findIndex(user => user.id === userData.id)

    // 准备用户数据
    const userRecord: UserData = {
      ...userData,
      login_timestamp: Date.now(),
      login_type: loginType || 'password',
      device_info: deviceInfo || 'web'
    }

    if (existingUserIndex >= 0) {
      // 更新现有用户
      users[existingUserIndex] = {
        ...users[existingUserIndex],
        ...userRecord,
        updatetime: Math.floor(Date.now() / 1000)
      }
    } else {
      // 添加新用户
      users.push(userRecord)
    }

    // 保存用户数据
    saveUsersData(users)

    // 记录登录日志
    const loginRecord = {
      user_id: userData.id,
      username: userData.username,
      mobile: userData.mobile,
      login_type: loginType || 'password',
      login_timestamp: Date.now(),
      login_time: new Date().toISOString(),
      device_info: deviceInfo || 'web',
      ip_address: request.headers.get('x-forwarded-for') || request.headers.get('x-real-ip') || 'unknown'
    }

    loginLogs.push(loginRecord)
    saveLoginLog(loginLogs)

    console.log('✅ 用户数据保存成功:', {
      user_id: userData.id,
      username: userData.username,
      login_type: loginType
    })

    return NextResponse.json({
      success: true,
      message: '用户数据保存成功',
      data: {
        user_id: userData.id,
        total_users: users.length,
        login_logs: loginLogs.length
      }
    })

  } catch (error) {
    console.error('保存用户数据错误:', error)
    return NextResponse.json(
      { success: false, error: '保存用户数据失败' },
      { status: 500 }
    )
  }
}

/**
 * 获取用户数据统计
 */
export async function GET(request: NextRequest) {
  try {
    const users = readUsersData()
    const loginLogs = readLoginLog()

    // 统计信息
    const stats = {
      total_users: users.length,
      total_logins: loginLogs.length,
      password_logins: loginLogs.filter(log => log.login_type === 'password').length,
      sms_logins: loginLogs.filter(log => log.login_type === 'sms').length,
      recent_logins: loginLogs.slice(-10), // 最近10次登录
      users_by_status: users.reduce((acc, user) => {
        acc[user.status] = (acc[user.status] || 0) + 1
        return acc
      }, {} as Record<string, number>)
    }

    return NextResponse.json({
      success: true,
      data: stats
    })

  } catch (error) {
    console.error('获取用户统计错误:', error)
    return NextResponse.json(
      { success: false, error: '获取用户统计失败' },
      { status: 500 }
    )
  }
}
