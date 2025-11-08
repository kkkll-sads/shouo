'use client'

import { useVisitTracker } from '@/hooks/use-visit-tracker'
import { Footer } from '@/components/footer'

export default function ManufacturingPage() {
  // 记录页面访问
  useVisitTracker('manufacturing')

  return (
    <main className="min-h-screen bg-white">
      {/* 导航栏 */}
      <nav className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-orange-600">🏭 制造企业数字化</h1>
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
            🏭 制造企业数字化转型
          </h2>
          <p className="text-xl text-gray-600">
            为制造企业提供全方位数字化转型服务
          </p>
        </div>

        {/* 内容区域 */}
        <div className="space-y-12">
          {/* 第一部分：引言 */}
          <section className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg p-8">
            <p className="text-gray-700 leading-relaxed text-lg">
              在数字经济浪潮的推动下，制造企业面临着前所未有的转型机遇与挑战。树拍易购数字店凭借卓越的创新模式与强大的运营能力，为制造企业提供全方位的数字化转型解决方案，帮助企业精准对接市场需求，提高订单获取能力，降低生产风险，实现以订单为导向的高效生产模式。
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
                <h4 className="text-xl font-bold text-gray-800 mb-3">📊 精准市场对接</h4>
                <p className="text-gray-700 leading-relaxed">
                  通过大数据分析技术，帮助制造企业精准锁定目标客群，实现精准营销，提高订单转化率，降低市场风险。
                </p>
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-6">
                <h4 className="text-xl font-bold text-gray-800 mb-3">🎯 订单驱动生产</h4>
                <p className="text-gray-700 leading-relaxed">
                  建立以订单为导向的高效生产模式，减少库存积压，提高资金周转效率，实现按需生产，降低生产成本。
                </p>
              </div>
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6">
                <h4 className="text-xl font-bold text-gray-800 mb-3">🔗 线上线下融合</h4>
                <p className="text-gray-700 leading-relaxed">
                  打造线上线下相融合的数字店，拓展销售渠道，提升运营效率，探索多元化的盈利途径，实现稳健的进货与盈利循环。
                </p>
              </div>
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg p-6">
                <h4 className="text-xl font-bold text-gray-800 mb-3">💡 技术赋能创新</h4>
                <p className="text-gray-700 leading-relaxed">
                  运用先进的数字化技术和工具，帮助企业实现生产流程优化、质量管理提升、成本控制降低，推动企业创新发展。
                </p>
              </div>
            </div>
          </section>

          {/* 第三部分：转型路径 */}
          <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">🛣️</span>
              数字化转型路径
            </h3>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-md bg-orange-600 text-white text-xl font-bold">
                    1
                  </div>
                </div>
                <div>
                  <h4 className="text-xl font-bold text-gray-800 mb-2">诊断评估</h4>
                  <p className="text-gray-700">
                    深入了解企业现状，评估数字化成熟度，识别转型瓶颈，制定个性化转型方案。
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
                  <h4 className="text-xl font-bold text-gray-800 mb-2">平台赋能</h4>
                  <p className="text-gray-700">
                    接入树拍易购数字店平台，获得流量支持、渠道拓展、数据分析等全方位赋能。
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
                  <h4 className="text-xl font-bold text-gray-800 mb-2">流程优化</h4>
                  <p className="text-gray-700">
                    优化生产流程、销售流程、服务流程，实现数字化管理，提高运营效率。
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
                  <h4 className="text-xl font-bold text-gray-800 mb-2">数据驱动</h4>
                  <p className="text-gray-700">
                    建立数据分析体系，挖掘数据价值，实现数据驱动决策，持续优化业务。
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
                  <h4 className="text-xl font-bold text-gray-800 mb-2">持续创新</h4>
                  <p className="text-gray-700">
                    不断创新商业模式，拓展新业态，实现可持续发展，在数字经济时代保持竞争力。
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 第四部分：成功案例 */}
          <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">🏆</span>
              转型成果
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-orange-100 to-yellow-100 rounded-lg p-6">
                <div className="text-3xl font-bold text-orange-600 mb-2">700+</div>
                <p className="text-gray-700 font-semibold">覆盖城市</p>
                <p className="text-gray-600 text-sm mt-2">业务已成功覆盖全国700多个城市</p>
              </div>
              <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg p-6">
                <div className="text-3xl font-bold text-blue-600 mb-2">100万+</div>
                <p className="text-gray-700 font-semibold">商户规模</p>
                <p className="text-gray-600 text-sm mt-2">百万级商户，成为生活服务数字化赋能的隐形冠军</p>
              </div>
              <div className="bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg p-6">
                <div className="text-3xl font-bold text-green-600 mb-2">10万+</div>
                <p className="text-gray-700 font-semibold">升级企业</p>
                <p className="text-gray-600 text-sm mt-2">带动超10万家中小微企业实现经营升级</p>
              </div>
              <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-lg p-6">
                <div className="text-3xl font-bold text-purple-600 mb-2">∞</div>
                <p className="text-gray-700 font-semibold">无限潜力</p>
                <p className="text-gray-600 text-sm mt-2">数字化转型为企业带来的巨大商机和美好前景</p>
              </div>
            </div>
          </section>

          {/* 第五部分：服务内容 */}
          <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">🎁</span>
              服务内容
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                <strong>📈 市场拓展服务：</strong>帮助制造企业拓展销售渠道，通过树拍易购平台获得流量支持，精准对接目标客群，提高订单获取能力。
              </p>
              <p>
                <strong>💼 运营管理服务：</strong>提供数字化运营管理工具，优化生产流程、销售流程、服务流程，提升运营效率，降低运营成本。
              </p>
              <p>
                <strong>📊 数据分析服务：</strong>建立数据分析体系，挖掘数据价值，为企业提供数据驱动的决策支持，实现精准营销。
              </p>
              <p>
                <strong>🔧 技术支持服务：</strong>提供先进的数字化技术支持，帮助企业实现系统集成、流程自动化、质量管理等方面的创新。
              </p>
              <p>
                <strong>👥 人才培养服务：</strong>为企业培养数字化人才，提升员工数字素养，建立数字化团队，推动企业数字化转型。
              </p>
            </div>
          </section>

          {/* 第六部分：未来展望 */}
          <section className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg p-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">🚀</span>
              未来展望
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                树拍易购数字店将持续加大在技术研发方面的投入，以区县代理服务中心为依托，深入挖掘数据价值，逐步拓展市场版图，实现资源的最优配置。
              </p>
              <p>
                未来，我们将为制造企业创造更多的经济效益和社会效益，助力更多中小微企业在数字时代的浪潮中乘风破浪，实现可持续发展。
              </p>
              <p>
                通过数实融合，让线上数字赋能线下实体，让数据归实体商家所有，为制造企业在数字化浪潮中的转型发展提供新的思路与方向。
              </p>
            </div>
          </section>

          {/* 行动号召 */}
          <section className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-8 text-center text-white">
            <h3 className="text-3xl font-bold mb-4">🎯 开启数字化转型之旅</h3>
            <p className="text-lg mb-6">
              让我们一起推动制造企业数字化转型，实现高质量发展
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

