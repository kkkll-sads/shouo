'use client'

import { useState, useEffect } from 'react'
import { shopData, findShopByName, searchShops, type ShopData } from '@/lib/shopData'
import { Footer } from '@/components/footer'
import { useVisitTracker } from '@/hooks/use-visit-tracker'

interface QueryResult {
  code: number
  data?: ShopData
  msg: string
}

// 计算两点间距离（公里）
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // 地球半径（公里）
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

// 获取商店详情
function getShopDetails(shopName: string, lng: number, lat: number): Promise<QueryResult> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const shop = findShopByName(shopName)
      if (shop) {
        const shopCopy = { ...shop }
        // 距离以公里为单位（仅当商店有坐标时计算）
        if (shop.lat !== null && shop.lng !== null) {
          shopCopy.distance = Math.round(calculateDistance(lat, lng, shop.lat, shop.lng) * 100) / 100
        }
        resolve({
          code: 200,
          data: shopCopy,
          msg: 'success'
        })
      } else {
        resolve({
          code: 404,
          msg: '未找到指定商店'
        })
      }
    }, 500)
  })
}

export default function MerchantQuery() {
  // 记录商户查询页面访问
  useVisitTracker('merchant-query')

  const [shopName, setShopName] = useState('')
  const [lng, setLng] = useState('')
  const [lat, setLat] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<QueryResult | null>(null)
  const [error, setError] = useState('')
  const [showQualification, setShowQualification] = useState(false)
  const [locationObtained, setLocationObtained] = useState(false)
  const [searchSuggestions, setSearchSuggestions] = useState<ShopData[]>([])

  // 获取用户定位
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLng(position.coords.longitude.toString())
          setLat(position.coords.latitude.toString())
          setLocationObtained(true)
        },
        () => {
          // 定位失败，使用默认位置（北京市中心）
          console.log('定位失败，使用默认位置')
          setLng('116.4074')
          setLat('39.9042')
          setLocationObtained(false)
        }
      )
    } else {
      // 浏览器不支持地理定位，使用默认位置（北京市中心）
      setLng('116.4074')
      setLat('39.9042')
      setLocationObtained(false)
    }
  }, [])

  const handleQuery = async () => {
    if (!shopName.trim()) {
      setError('请输入商店名称')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)
    setShowQualification(false)

    try {
      // 使用当前位置或默认位置（北京市中心）
      const lngNum = parseFloat(lng || '116.4074')
      const latNum = parseFloat(lat || '39.9042')

      if (isNaN(lngNum) || isNaN(latNum)) {
        setError('坐标格式错误')
        setLoading(false)
        return
      }

      const queryResult = await getShopDetails(shopName, lngNum, latNum)
      setResult(queryResult)

      if (queryResult.code !== 200) {
        setError(queryResult.msg)
      }
    } catch (err) {
      setError('查询失败，请重试')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* 导航栏 */}
      <nav className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-orange-600">🏪 商户查询</h1>
          <a href="/" className="text-gray-600 hover:text-orange-600 transition">
            返回首页
          </a>
        </div>
      </nav>

      {/* 主容器 */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* 查询表单 */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">📋 查询商店信息</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            {/* 商店名称输入 */}
            <div className="md:col-span-2 relative">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                商店名称
              </label>
              <input
                type="text"
                value={shopName}
                onChange={(e) => {
                  setShopName(e.target.value)
                  setSearchSuggestions(searchShops(e.target.value))
                }}
                placeholder="输入商店名称（支持模糊搜索）"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />

              {/* 搜索建议下拉框 */}
              {searchSuggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-300 rounded-lg shadow-lg z-10">
                  {searchSuggestions.map((shop) => (
                    <div
                      key={shop.shop_id}
                      onClick={() => {
                        setShopName(shop.shop_name)
                        setSearchSuggestions([])
                      }}
                      className="px-4 py-2 hover:bg-orange-50 cursor-pointer border-b last:border-b-0"
                    >
                      <div className="font-medium text-gray-800">{shop.shop_name}</div>
                      
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 位置状态提示 */}
          <div className="mb-6 p-4 rounded-lg bg-blue-50 border border-blue-200">
            {locationObtained ? (
              <p className="text-blue-700">✅ 已获取您的位置信息</p>
            ) : (
              <p className="text-blue-700">ℹ️ 未获取位置信息，将使用默认位置（北京市）计算距离</p>
            )}
          </div>

          {/* 查询按钮 */}
          <button
            type="button"
            onClick={handleQuery}
            disabled={loading}
            className="w-full bg-orange-600 hover:bg-orange-700 disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded-lg transition duration-200"
          >
            {loading ? '查询中...' : '🔍 查询商店详情'}
          </button>
        </div>

        {/* 错误提示 */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <p className="text-red-700">❌ {error}</p>
          </div>
        )}

        {/* 查询结果 */}
        {result && result.code === 200 && result.data && (
          <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
              {/* 左侧：图片 */}
              <div>
                {/* 商店头像 */}
                <div className="mb-4">
                  <h4 className="font-bold text-gray-800 mb-2">🏪 商店头像</h4>
                  <img
                    src={result.data.avatar}
                    alt={result.data.shop_name}
                    className="w-full h-64 object-cover rounded-lg"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/400x300?text=No+Image'
                    }}
                  />
                </div>

                {/* 环境图片 */}
                <div className="mb-4">
                  <h4 className="font-bold text-gray-800 mb-2">🏢 环境图片</h4>
                  <img
                    src={result.data.environment_images}
                    alt="环境图片"
                    className="w-full h-64 object-cover rounded-lg"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/400x300?text=No+Image'
                    }}
                  />
                </div>

                {/* 商家资质按钮 */}
                <button
                  type="button"
                  onClick={() => setShowQualification(!showQualification)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg transition duration-200 mb-4"
                >
                  {showQualification ? '隐藏商家资质' : '查看商家资质'}
                </button>

                {/* 营业执照 */}
                {showQualification && (
                  <div className="mt-4">
                    <h4 className="font-bold text-gray-800 mb-2">📋 营业执照</h4>
                    <img
                      src={result.data.yingye_merge_image}
                      alt="营业执照"
                      className="w-full h-64 object-cover rounded-lg"
                      onError={(e) => {
                        e.currentTarget.src = 'https://via.placeholder.com/400x300?text=No+Image'
                      }}
                    />
                  </div>
                )}
              </div>

              {/* 右侧：信息 */}
              <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-4">{result.data.shop_name}</h3>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-2">⭐</span>
                    <span className="text-gray-700">
                      评分: <strong>{result.data.score}</strong> ({result.data.comment_count} 条评价)
                    </span>
                  </div>

                  <div className="flex items-center">
                    <span className="text-blue-500 mr-2">📍</span>
                    <span className="text-gray-700">
                      距离: <strong>
                        {result.data.distance! < 1
                          ? `${Math.round(result.data.distance! * 1000)}米`
                          : `${result.data.distance}公里`
                        }
                      </strong>
                    </span>
                  </div>

                  <div className="flex items-center">
                    <span className="text-green-500 mr-2">📞</span>
                    <span className="text-gray-700">
                      电话: <strong>{result.data.mobile}</strong>
                    </span>
                  </div>

                  <div className="flex items-center">
                    <span className="text-purple-500 mr-2">🕐</span>
                    <span className="text-gray-700">
                      营业时间: <strong>{result.data.operating_time}</strong>
                    </span>
                  </div>

                  <div className="flex items-center">
                    <span className="text-red-500 mr-2">💰</span>
                    <span className="text-gray-700">
                      {result.data.cashorderrate_name}: <strong>{result.data.cashorderrate_value}</strong>
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="font-bold text-gray-800 mb-2">📍 详细地址</h4>
                  <p className="text-gray-700">{result.data.address}</p>
                </div>
              </div>
            </div>
          </div>
        )}


      </div>

      {/* 页脚 */}
      <Footer />
    </main>
  )
}

