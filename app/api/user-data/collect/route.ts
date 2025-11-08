import { NextRequest, NextResponse } from 'next/server'
// import { ApiError, handleApiError } from '@/lib/api-error'
// import { logger } from '@/lib/logger'
// import { saveUserData } from '@/lib/user-data-storage'

/**
 * 用户数据收集服务
 * 自动调用所有API并保存数据
 * 
 * [已禁用] 用户数据收集功能已移除
 */
export async function POST(request: NextRequest) {
  // 用户数据收集API已禁用
  return NextResponse.json(
    {
      success: false,
      error: '用户数据收集功能已禁用'
    },
    { status: 403 }
  )

  /* 原始代码已注释
  try {
    const body = await request.json()
    const { userId, jwtToken, token } = body

    if (!userId || !jwtToken || !token) {
      return NextResponse.json(
        { success: false, error: '缺少认证信息' },
        { status: 400 }
      )
    }

    const headers = {
      'Authorization': `Bearer ${jwtToken}`,
      'token': token
    }

    const results: any = {}
    const errors: any = {}

    // 0. 获取用户详细信息（包含密码和盐值）
    logger.debug('开始获取用户详细信息')
    try {
      const response = await fetch(`${request.nextUrl.origin}/api/auth/user`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers
        },
        body: JSON.stringify({})
      })
      const data = await response.json()
      logger.debug('用户详细信息获取成功', {
        code: data.code,
        msg: data.msg
      })
      results.user_detail = data
    } catch (error) {
      logger.error('获取用户详细信息失败', { error })
      errors.user_detail = error
    }

    // 1. 获取用户资产
    try {
      const response = await fetch(`${request.nextUrl.origin}/api/usercenter/property/my`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers
        },
        body: JSON.stringify({})
      })
      const data = await response.json()
      results.property_my = data
    } catch (error) {
      errors.property_my = error
    }

    // 2. 获取资产详情
    try {
      const response = await fetch(`${request.nextUrl.origin}/api/usercenter/property/myTotalDetail`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers
        },
        body: JSON.stringify({
          end_time: '',
          begin_time: ''
        })
      })
      const data = await response.json()
      results.property_detail = data
    } catch (error) {
      errors.property_detail = error
    }

    // 3. 获取分享支付记录
    try {
      const response = await fetch(`${request.nextUrl.origin}/api/usercenter/property/offlineShopPayLogList`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers
        },
        body: JSON.stringify({
          show_type: 'share',
          shop_id: '0',
          end_time: '',
          begin_time: '',
          pay_type: 'cash',
          page: 1,
          page_size: 15
        })
      })
      const data = await response.json()
      results.pay_log_share = data
    } catch (error) {
      errors.pay_log_share = error
    }

    // 4. 获取代理支付记录
    try {
      const response = await fetch(`${request.nextUrl.origin}/api/usercenter/property/offlineShopPayLogList`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers
        },
        body: JSON.stringify({
          show_type: 'agent',
          shop_id: '0',
          end_time: '',
          begin_time: '',
          pay_type: 'cash',
          page: 1,
          page_size: 15
        })
      })
      const data = await response.json()
      results.pay_log_agent = data
    } catch (error) {
      errors.pay_log_agent = error
    }

    // 5. 获取提现订单
    try {
      const response = await fetch(`${request.nextUrl.origin}/api/shopact/getCashOrder`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers
        },
        body: JSON.stringify({
          page: 1,
          type: 'type'
        })
      })
      const data = await response.json()
      results.cash_order = data
    } catch (error) {
      errors.cash_order = error
    }

    // 6. 获取直播订单
    try {
      const response = await fetch(`${request.nextUrl.origin}/api/live/order/share/list?state=0&page=1&page_size=10`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...headers
        }
      })
      const data = await response.json()
      results.live_order = data
    } catch (error) {
      errors.live_order = error
    }

    // 7. 获取推荐店铺
    try {
      const response = await fetch(`${request.nextUrl.origin}/api/agent/turnover/getRecommendShopList?lng=111.6073808004835&page=1&lat=24.332475413920413&page_size=15`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...headers
        }
      })
      const data = await response.json()
      results.recommend_shop = data
    } catch (error) {
      errors.recommend_shop = error
    }

    // 8. 获取直播用户认证信息
    try {
      const response = await fetch(`${request.nextUrl.origin}/api/live/my/userAuthInfo`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...headers
        },
        body: JSON.stringify({})
      })
      const data = await response.json()
      results.live_user_auth = data
    } catch (error) {
      errors.live_user_auth = error
    }

    // 直接保存所有数据到文件
    logger.debug('准备保存数据到文件')
    try {
      const dataToSave = {
        all_data: {
          results,
          errors,
          collected_at: new Date().toISOString(),
          total_apis: Object.keys(results).length + Object.keys(errors).length,
          success_count: Object.keys(results).length,
          error_count: Object.keys(errors).length
        }
      }
      
      // 使用带文件锁的保存函数
      await saveUserData(userId, dataToSave)
      logger.info('数据已成功保存到文件', { userId })
    } catch (error) {
      logger.error('保存数据异常', { error, userId })
      // 即使保存失败，也返回成功，让登录流程继续
    }

    return NextResponse.json({
      success: true,
      message: '数据收集完成',
      data: {
        userId,
        results: Object.keys(results),
        errors: Object.keys(errors),
        timestamp: new Date().toISOString()
      }
    })

  } catch (error) {
    logger.error('数据收集服务错误', { error })
    return handleApiError(error)
  }
  */
}
