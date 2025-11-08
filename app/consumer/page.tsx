'use client'

import { useVisitTracker } from '@/hooks/use-visit-tracker'
import { Footer } from '@/components/footer'

export default function ConsumerPage() {
  // 记录页面访问
  useVisitTracker('consumer')

  return (
    <main className="min-h-screen bg-white">
      {/* 导航栏 */}
      <nav className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-orange-600">🛍️ 消费者服务</h1>
          <a href="/" className="text-gray-600 hover:text-orange-600 transition">
            返回首页
          </a>
        </div>
      </nav>

      {/* 主容器 */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* 标题 */}
        <div className="mb-12 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            🛍️ 消费者服务
          </h2>
          <p className="text-xl text-gray-600">
            为消费者提供优质便捷的购物体验
          </p>
        </div>

        {/* 内容区域 */}
        <div className="space-y-12">
          {/* 第一部分：引言 */}
          <section className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-lg p-8">
            <p className="text-gray-700 leading-relaxed text-lg">
              树拍易购数字店致力于为消费者提供更多的价值回馈和参与机会，让消费者在消费过程中能够享受到更多的实惠和便利。通过创新的消费分润模式和多元化的购物选择，树拍易购正在重新定义消费者的购物体验，让每一次消费都成为一次有价值的投资。
            </p>
          </section>

          {/* 第二部分：核心优势 */}
          <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">⭐</span>
              核心优势
            </h3>
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-6">
                <h4 className="text-xl font-bold text-gray-800 mb-3">💰 消费分润</h4>
                <p className="text-gray-700 leading-relaxed">
                  消费者通过树拍易购APP购物消费，可以获得一定比例的共享分润，每月有固定的结算时间。让消费者在享受购物便利的同时，还能获得额外的经济回报。
                </p>
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
                <h4 className="text-xl font-bold text-gray-800 mb-3">🛒 一站式购物</h4>
                <p className="text-gray-700 leading-relaxed">
                  树拍易购创新地将众多人们日常使用的有价值的APP消费入口贯穿起来，如淘宝、拼多多、京东、美团等。消费者可以在一个平台上享受多个大平台的购物服务。
                </p>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6">
                <h4 className="text-xl font-bold text-gray-800 mb-3">🎁 优质商品</h4>
                <p className="text-gray-700 leading-relaxed">
                  树拍易购生活超市优先上架销售包括"山东手造·产自临沂"核心供应商产品，为消费者提供优质、正品的商品选择，支持本地优质产品。
                </p>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
                <h4 className="text-xl font-bold text-gray-800 mb-3">🚀 便捷体验</h4>
                <p className="text-gray-700 leading-relaxed">
                  通过树拍易购APP，消费者可以轻松访问各大购物平台，享受便捷的支付、配送、售后等服务，让购物变得更加简单高效。
                </p>
              </div>
            </div>
          </section>

          {/* 第三部分：消费模式 */}
          {/* <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">🔄</span>
              创新消费模式
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-orange-600 text-white text-xl font-bold">
                    1
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">下载APP</h4>
                  <p className="text-gray-700">
                    下载树拍易购APP，注册账户，成为树拍易购的消费者会员。
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-orange-600 text-white text-xl font-bold">
                    2
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">选择购物平台</h4>
                  <p className="text-gray-700">
                    在树拍易购APP中选择你喜欢的购物平台（淘宝、拼多多、京东、美团等），进行购物消费。
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-orange-600 text-white text-xl font-bold">
                    3
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">获得分润</h4>
                  <p className="text-gray-700">
                    每次购物消费都会获得一定比例的共享分润，分润金额实时显示在账户中。
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-orange-600 text-white text-xl font-bold">
                    4
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">月度结算</h4>
                  <p className="text-gray-700">
                    每月有固定的结算时间，分润金额会自动结算到你的账户，可随时提现。
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-orange-600 text-white text-xl font-bold">
                    5
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">持续收益</h4>
                  <p className="text-gray-700">
                    继续购物消费，持续获得分润，让消费变成一种有价值的投资方式。
                  </p>
                </div>
              </div>
            </div>
          </section> */}

          {/* 第四部分：购物平台 */}
          {/* <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">🏪</span>
              合作购物平台
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-orange-100 to-yellow-100 rounded-lg p-6 text-center">
                <div className="text-3xl mb-2">🛒</div>
                <p className="font-bold text-gray-800">淘宝</p>
                <p className="text-sm text-gray-600 mt-2">综合购物平台</p>
              </div>
              <div className="bg-gradient-to-br from-red-100 to-pink-100 rounded-lg p-6 text-center">
                <div className="text-3xl mb-2">🎁</div>
                <p className="font-bold text-gray-800">拼多多</p>
                <p className="text-sm text-gray-600 mt-2">社交购物平台</p>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg p-6 text-center">
                <div className="text-3xl mb-2">🏬</div>
                <p className="font-bold text-gray-800">京东</p>
                <p className="text-sm text-gray-600 mt-2">自营购物平台</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-lg p-6 text-center">
                <div className="text-3xl mb-2">🍽️</div>
                <p className="font-bold text-gray-800">美团</p>
                <p className="text-sm text-gray-600 mt-2">本地生活服务</p>
              </div>
            </div>
          </section> */}

          {/* 第五部分：消费者权益 */}
          {/* <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">✨</span>
              消费者权益
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                <strong>🛡️ 正品保障：</strong>所有商品均来自正规渠道，树拍易购与各大平台合作，确保消费者购买的是正品商品。
              </p>
              <p>
                <strong>💳 安全支付：</strong>支持多种支付方式，采用行业领先的安全加密技术，保护消费者的支付信息安全。
              </p>
              <p>
                <strong>📦 快速配送：</strong>与各大物流公司合作，确保商品快速、安全地送达消费者手中。
              </p>
              <p>
                <strong>🔄 售后保障：</strong>提供完善的售后服务，支持退货、换货、维修等服务，让消费者购物无忧。
              </p>
              <p>
                <strong>💰 分润透明：</strong>分润计算透明公开，消费者可随时查看自己的分润明细和账户余额。
              </p>
              <p>
                <strong>👥 客户支持：</strong>提供24小时客户服务支持，解答消费者的各种问题和疑虑。
              </p>
            </div>
          </section> */}

          {/* 第六部分：成功案例 */}
          <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">🏆</span>
              消费者收益
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg p-6">
                <div className="text-3xl font-bold text-green-600 mb-2">100万+</div>
                <p className="text-gray-700 font-semibold">活跃消费者</p>
                <p className="text-gray-600 text-sm mt-2">已有百万级消费者通过树拍易购获得分润收益</p>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-indigo-100 rounded-lg p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">∞</div>
                <p className="text-gray-700 font-semibold">持续收益</p>
                <p className="text-gray-600 text-sm mt-2">消费者可以持续获得分润，实现被动收入</p>
              </div>
              <div className="bg-gradient-to-br from-orange-100 to-yellow-100 rounded-lg p-6">
                <div className="text-3xl font-bold text-orange-600 mb-2">🎯</div>
                <p className="text-gray-700 font-semibold">精准推荐</p>
                <p className="text-gray-600 text-sm mt-2">基于大数据分析，为消费者推荐最适合的商品</p>
              </div>
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg p-6">
                <div className="text-3xl font-bold text-purple-600 mb-2">🌟</div>
                <p className="text-gray-700 font-semibold">会员特权</p>
                <p className="text-gray-600 text-sm mt-2">享受专属会员优惠和特权，购物更划算</p>
              </div>
            </div>
          </section>

          {/* 第七部分：未来展望 */}
          <section className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">🚀</span>
              未来展望
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                树拍易购将不断创新消费模式，拓展更多的购物平台合作，为消费者提供更加丰富的购物选择和更高的分润比例。
              </p>
              <p>
                通过大数据分析和人工智能技术，树拍易购将为消费者提供更加精准的商品推荐和个性化的购物体验。
              </p>
              <p>
                未来，树拍易购将成为消费者信赖的购物平台，让每一次消费都成为一次有价值的投资，实现消费者、商户和平台的共赢发展。
              </p>
            </div>
          </section>

          {/* 行动号召 */}
          <section className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-8 text-center text-white">
            <h3 className="text-3xl font-bold mb-4">🎯 立即加入树拍易购</h3>
            <p className="text-lg mb-6">
              开启消费分润之旅，让购物变成有价值的投资
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/merchant-query"
                className="bg-white text-orange-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition"
              >
                🏪 商户查询
              </a>
              <a
                href="/chatlink.html"
                className="bg-white text-orange-600 font-bold py-3 px-8 rounded-lg hover:bg-gray-100 transition"
              >
                💬 在线客服
              </a>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </main>
  )
}

