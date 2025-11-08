import { NextRequest, NextResponse } from 'next/server'
import { readSurveyData } from '@/lib/survey-storage'

/**
 * 获取单个调研或意见征集的详情
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> | { id: string } }
) {
  try {
    const { id } = await Promise.resolve(params)
    const allData = await readSurveyData()
    
    const data = allData[id]
    
    if (!data) {
      return NextResponse.json(
        { 
          success: false,
          error: '未找到该记录' 
        },
        { status: 404 }
      )
    }
    
    return NextResponse.json({
      success: true,
      data
    })
  } catch (error) {
    console.error('获取详情失败:', error)
    return NextResponse.json(
      { 
        success: false,
        error: '获取详情失败' 
      },
      { status: 500 }
    )
  }
}
