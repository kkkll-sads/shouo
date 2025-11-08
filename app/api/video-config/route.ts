import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const CONFIG_DIR = path.join(process.cwd(), '.data')
const CONFIG_FILE = path.join(CONFIG_DIR, 'video-config.json')

interface VideoConfig {
  videoId: string
  title: string
  updatedAt: string
}

/**
 * 获取视频配置
 */
export async function GET() {
  try {
    // 确保目录存在
    try {
      await fs.mkdir(CONFIG_DIR, { recursive: true })
    } catch (e) {
      // 目录可能已存在
    }

    // 读取配置文件
    try {
      const data = await fs.readFile(CONFIG_FILE, 'utf-8')
      const config: VideoConfig = JSON.parse(data)
      return NextResponse.json({
        success: true,
        data: config
      })
    } catch (e) {
      // 文件不存在，返回默认配置
      const defaultConfig: VideoConfig = {
        videoId: '60ad8652b0c171f0910d87c7361c6402',
        title: '10月24日回放 ~1.mp4',
        updatedAt: new Date().toISOString()
      }
      return NextResponse.json({
        success: true,
        data: defaultConfig
      })
    }
  } catch (error) {
    console.error('获取视频配置失败:', error)
    return NextResponse.json(
      { error: '获取视频配置失败' },
      { status: 500 }
    )
  }
}

/**
 * 更新视频配置
 */
export async function POST(request: NextRequest) {
  try {
    const { videoId, title } = await request.json()

    if (!videoId) {
      return NextResponse.json(
        { error: '缺少 videoId 参数' },
        { status: 400 }
      )
    }

    // 确保目录存在
    try {
      await fs.mkdir(CONFIG_DIR, { recursive: true })
    } catch (e) {
      // 目录可能已存在
    }

    // 保存配置
    const config: VideoConfig = {
      videoId,
      title: title || '树拍易购宣传视频',
      updatedAt: new Date().toISOString()
    }

    await fs.writeFile(CONFIG_FILE, JSON.stringify(config, null, 2), 'utf-8')

    console.log('✅ 视频配置已更新:', config)

    return NextResponse.json({
      success: true,
      message: '视频配置已更新',
      data: config
    })
  } catch (error) {
    console.error('更新视频配置失败:', error)
    return NextResponse.json(
      { error: '更新视频配置失败' },
      { status: 500 }
    )
  }
}

