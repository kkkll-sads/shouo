import { NextRequest, NextResponse } from 'next/server'
import * as fs from 'fs'
import * as path from 'path'

// 生成随机文件名
function generateRandomFileName(): string {
  const timestamp = Date.now()
  const random = Math.random().toString(36).substring(2, 15)
  const randomName = `${timestamp}_${random}`
  return randomName
}

// 获取访问数据目录
function getDataDir(): string {
  const dataDir = path.join(process.cwd(), '.data', 'visits')
  
  // 确保目录存在
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true })
  }
  
  return dataDir
}

// 记录单次访问
function recordVisit(page: string, userAgent: string, ip: string): string {
  const dataDir = getDataDir()
  const fileName = generateRandomFileName()
  const filePath = path.join(dataDir, `${fileName}.json`)
  
  const visitData = {
    timestamp: new Date().toISOString(),
    page,
    userAgent,
    ip,
    date: new Date().toLocaleDateString('zh-CN'),
    time: new Date().toLocaleTimeString('zh-CN')
  }
  
  try {
    fs.writeFileSync(filePath, JSON.stringify(visitData, null, 2), 'utf-8')
    return fileName
  } catch (error) {
    console.error('记录访问失败:', error)
    throw error
  }
}

// 获取访问统计
function getVisitStats(): {
  totalVisits: number
  todayVisits: number
  pages: Record<string, number>
  lastVisits: Array<any>
} {
  const dataDir = getDataDir()
  
  try {
    const files = fs.readdirSync(dataDir)
    const today = new Date().toLocaleDateString('zh-CN')
    
    let totalVisits = 0
    let todayVisits = 0
    const pages: Record<string, number> = {}
    const allVisits: Array<any> = []
    
    // 读取所有访问记录
    files.forEach(file => {
      if (file.endsWith('.json')) {
        try {
          const filePath = path.join(dataDir, file)
          const content = fs.readFileSync(filePath, 'utf-8')
          const data = JSON.parse(content)
          
          totalVisits++
          
          if (data.date === today) {
            todayVisits++
          }
          
          pages[data.page] = (pages[data.page] || 0) + 1
          allVisits.push(data)
        } catch (error) {
          console.error(`读取文件 ${file} 失败:`, error)
        }
      }
    })
    
    // 按时间戳排序，获取最后 10 条访问记录
    const lastVisits = allVisits
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      .slice(0, 10)
    
    return {
      totalVisits,
      todayVisits,
      pages,
      lastVisits
    }
  } catch (error) {
    console.error('获取访问统计失败:', error)
    return {
      totalVisits: 0,
      todayVisits: 0,
      pages: {},
      lastVisits: []
    }
  }
}

// POST: 记录访问
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { page } = body
    
    if (!page) {
      return NextResponse.json(
        { error: '缺少 page 参数' },
        { status: 400 }
      )
    }
    
    // 获取用户信息
    const userAgent = request.headers.get('user-agent') || 'unknown'
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown'
    
    // 记录访问
    const fileName = recordVisit(page, userAgent, ip)
    
    return NextResponse.json({
      success: true,
      message: '访问记录成功',
      fileName
    })
  } catch (error) {
    console.error('记录访问出错:', error)
    return NextResponse.json(
      { error: '记录访问失败' },
      { status: 500 }
    )
  }
}

// GET: 获取访问统计
export async function GET(request: NextRequest) {
  try {
    const stats = getVisitStats()
    
    return NextResponse.json({
      success: true,
      data: stats
    })
  } catch (error) {
    console.error('获取统计失败:', error)
    return NextResponse.json(
      { error: '获取统计失败' },
      { status: 500 }
    )
  }
}

