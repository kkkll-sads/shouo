import { Card, CardContent } from "@/components/ui/card"
import { Calendar, User, Target } from "lucide-react"

export function About() {
  return (
    <section id="about" className="py-20 md:py-32 px-4 md:px-8 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">关于我们</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            树拍易购是由山东数拍电子商务有限公司开发的核心数字化赋能融合平台应用程序
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          <Card className="border-2 hover:border-primary transition-all duration-300">
            <CardContent className="p-6 md:p-8 text-center">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 mx-auto">
                <Calendar className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">上线时间</h3>
              <p className="text-muted-foreground leading-relaxed">2024年3月正式上线运营</p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-all duration-300">
            <CardContent className="p-6 md:p-8 text-center">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 mx-auto">
                <User className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">创始人</h3>
              <p className="text-muted-foreground leading-relaxed">
                王绍庆
                <br />
                山东树拍数字集团董事长
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-primary transition-all duration-300">
            <CardContent className="p-6 md:p-8 text-center">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 mx-auto">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">使命愿景</h3>
              <p className="text-muted-foreground leading-relaxed">搭建创新的数字化商业生态</p>
            </CardContent>
          </Card>
        </div>

        <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-8 md:p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-6 text-center">平台定位</h3>
          <p className="text-lg text-muted-foreground leading-relaxed text-center max-w-4xl mx-auto">
            树拍易购致力于为<span className="text-primary font-semibold">实体制造企业</span>、
            <span className="text-primary font-semibold">实体门店</span>和
            <span className="text-primary font-semibold">消费者</span>
            搭建创新的数字化商业生态，通过数字技术赋能传统商业，推动产业升级，实现多方共赢的可持续发展。
          </p>
        </div>
      </div>
    </section>
  )
}
