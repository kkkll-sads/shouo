import { NextRequest, NextResponse } from 'next/server'

/**
 * 推荐店铺API代理
 * GET /api/agent/turnover/getRecommendShopList
 */
export async function GET(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization')
    const tokenHeader = request.headers.get('token')
    
    if (!authHeader || !tokenHeader) {
      return NextResponse.json(
        { 
          code: 0, 
          msg: '缺少认证信息', 
          data: null 
        },
        { status: 401 }
      )
    }

    // 获取查询参数
    const { searchParams } = new URL(request.url)
    const queryString = searchParams.toString()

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
      'authorization': authHeader,
      'token': tokenHeader,
      'accept-encoding': 'gzip'
    }

    // 调用后端推荐店铺API
    const response = await fetch(`https://spyg.shupaiec.com/api/agent/turnover/getRecommendShopList?${queryString}`, {
      method: 'GET',
      headers
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    
    return NextResponse.json(data)
  } catch (error) {
    console.error('获取推荐店铺API错误:', error)
    return NextResponse.json(
      { 
        code: 0, 
        msg: '获取推荐店铺失败', 
        data: null 
      },
      { status: 500 }
    )
  }
}
