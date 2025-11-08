'use client'

import { useVisitTracker } from '@/hooks/use-visit-tracker'
import { Footer } from '@/components/footer'

export default function EmpowermentPage() {
  // 记录页面访问
  useVisitTracker('empowerment')

  return (
    <main className="min-h-screen bg-white">
      {/* 导航栏 */}
      <nav className="sticky top-0 z-40 bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-orange-600">🏪 实体门店赋能</h1>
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
            🌟 实体门店赋能
          </h2>
          <p className="text-xl text-gray-600">
            助力实体门店实现线上线下融合发展
          </p>
        </div>

        {/* 内容区域 */}
        <div className="space-y-12">
          {/* 第一部分：引言 */}
          <section className="bg-gradient-to-r from-orange-50 to-yellow-50 rounded-lg p-8">
            <p className="text-gray-700 leading-relaxed text-lg">
              在当今数字化浪潮席卷全球的时代，数字经济已成为推动经济发展的核心动力。山东树拍数字集团旗下的树拍易购数字店，凭借其卓越的创新模式与强大的运营能力，业务已成功覆盖全国700多个城市，百万级商户，成为生活服务数字化赋能的"隐形冠军"，在推动数字经济发展的道路上熠熠生辉。
            </p>
          </section>

          {/* 第二部分：创新模式 */}
          <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">💡</span>
              创新模式，构建数字经济新生态
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                树拍易购数字店借助"互联网 + 数字经济"的东风，打造了独特的数字化赋能融合平台。其秉持"数实融合，助力千企万店"的核心理念，运用"一手抓流量，一手抓渠道"的战略思维，实现了线上线下的有机融合。通过为中小微企业和实体门店提供一站式数字化解决方案，树拍易购帮助线下门店突破互联网化、数字化、规范化运营的瓶颈，让它们拥有属于自己的数字主权，从而引领千企万店踏上数字化转型之路。
              </p>
              <p>
                树拍易购数字店致力于为实体制造企业、实体门店和消费者搭建创新的数字化商业生态。其推广特色是以平台获得的技术服务费进行长效的分配机制，打造线上线下相融合的数字店。
              </p>
              <p>
                树拍易购数字店通过数字化技术和工具赋能，帮助实体制造企业更精准地对接市场需求，提高订单获取能力，降低生产风险，逐步实现以订单为导向的高效生产模式。为实体门店拓展销售渠道，提升运营效率，探索多元化的盈利途径，在合理的经营策略下努力实现更稳健的进货与盈利循环。同时，为消费者提供更多的价值回馈和参与机会，让消费者在消费过程中能够享受到更多的实惠和便利，共同推动经济的良性发展。
              </p>
            </div>
          </section>

          {/* 第三部分：广泛布局 */}
          <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">🗺️</span>
              广泛布局，激发区域数字经济活力
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                树拍易购数字店的业务版图已在全国700多个城市落地生根，带动超10万家中小微企业实现经营升级，成功构建线上线下融合的商业生态，有力地推动了数字经济产业在当地的集聚与辐射效应。通过与地方产业的深度融合，树拍易购数字店充分挖掘各地特色资源与市场潜力，助力区域内中小微企业和独立经营主体快速进入数字化发展快车道，为各区域经济发展注入强劲数字动力，实现了互利共赢的繁荣局面。
              </p>
              <p>
                同时，集团与国家市场监督管理总局发展研究中心、山东手造、临沂大学、中国国际经济技术合作促进会、人民网·人民数据、法治日报社、中国质量万里行、中国品牌影响力评价办公室、临沂市慈善联合总会等政府部门、高校、媒体及行业机构建立战略合作关系，通过数据要素市场化配置，推动产业链跨区域协同发展，形成具有标杆意义的数字经济产业集群。
              </p>
            </div>
          </section>

          {/* 第四部分：多元服务 */}
          <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">🎯</span>
              多元服务，推动数字经济全面发展
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                树拍易购数字店不仅为中小微企业提供数字化转型服务，还在商品销售与推广、消费模式创新等方面发力。在商品销售上，树拍易购生活超市作为树拍供应链的垂直落地示范，优先上架销售包括"山东手造·产自临沂"核心供应商产品，助力源头厂家拓展销量，提振经济效益。
              </p>
              <p>
                在消费模式上，树拍易购创新地将众多人们日常使用的有价值的APP消费入口贯穿起来，如淘宝、拼多多、京东、美团等。消费者通过树拍易购APP可以在这些大平台上购物、消费，并且还能获得一定比例的共享分润，每月有固定的结算时间。这种创新的消费分润模式，极大地激发了消费者的参与热情，促进了数字消费的增长，有力地推动了数字经济的全面发展。
              </p>
            </div>
          </section>

          {/* 第五部分：展望 */}
          <section className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-8">
            <h3 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
              <span className="text-4xl mr-3">🚀</span>
              未来展望
            </h3>
            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p>
                数字经济的浪潮奔涌向前，永不停歇。树拍易购数字店在全国700多个城市的广泛布局与深度耕耘，已成为推动数字经济发展的重要力量。
              </p>
              <p>
                未来，树拍易购数字店不仅要成为数字经济发展的卓越推动者，更要成为企业数字化转型的坚实伙伴、消费者品质生活的贴心助手。相信在其不懈努力下，必将绘制出数字经济发展的崭新蓝图，书写更多属于中国数字经济时代的辉煌篇章，为经济高质量发展注入源源不断的强劲动力。
              </p>
            </div>
          </section>

          {/* 关键数据 */}
          <section>
            <h3 className="text-3xl font-bold text-gray-800 mb-6 text-center">📊 关键数据</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-orange-50 rounded-lg p-6 text-center">
                <div className="text-4xl font-bold text-orange-600 mb-2">700+</div>
                <p className="text-gray-700">覆盖城市数</p>
              </div>
              <div className="bg-blue-50 rounded-lg p-6 text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">100万+</div>
                <p className="text-gray-700">商户规模</p>
              </div>
              <div className="bg-green-50 rounded-lg p-6 text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">10万+</div>
                <p className="text-gray-700">升级企业数</p>
              </div>
            </div>
          </section>

          {/* 行动号召 */}
          <section className="bg-gradient-to-r from-orange-500 to-red-500 rounded-lg p-8 text-center text-white">
            <h3 className="text-3xl font-bold mb-4">🎯 加入树拍易购</h3>
            <p className="text-lg mb-6">
              让我们一起推动数字经济发展，助力实体门店实现线上线下融合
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

