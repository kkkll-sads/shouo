import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-primary via-secondary to-accent text-white py-12 md:py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Snipaste_2025-10-19_11-13-21-v6jm28ufULmhxuNFazbamTATcgjswU.png"
                alt="树拍易购 Logo"
                width={40}
                height={40}
                className="rounded-lg"
              />
              <span className="font-bold text-xl">树拍易购</span>
            </div>
            <p className="text-white/80 leading-relaxed">山东数拍电子商务有限公司旗下核心数字化赋能融合平台</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <a href="#features" className="text-white/80 hover:text-white transition-colors">
                  产品特色
                </a>
              </li>
              <li>
                <a href="#services" className="text-white/80 hover:text-white transition-colors">
                  服务项目
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-white/80">
          <p>&copy; 2025 山东数拍电子商务有限公司 树拍易购 SHUPAI. 保留所有权利。ICP备案信息:鲁ICP备2024090586号-5A</p>
        </div>
      </div>
    </footer>
  )
}
