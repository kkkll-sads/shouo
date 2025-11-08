import { NextRequest, NextResponse } from 'next/server'

/**
 * 发送验证码API代理
 * 处理跨域问题
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // 构建请求头
    const headers = {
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
      'accept-encoding': 'gzip'
    }

    // 调用后端发送验证码API
    const response = await fetch('https://spyg.shupaiec.com/v2/user/Login/resetPwdsms', {
      method: 'POST',
      headers,
      body: JSON.stringify(body)
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    
    return NextResponse.json(data)
  } catch (error) {
    console.error('发送验证码API错误:', error)
    return NextResponse.json(
      { 
        code: 0, 
        msg: '发送验证码失败，请检查网络连接', 
        data: null 
      },
      { status: 500 }
    )
  }
}
