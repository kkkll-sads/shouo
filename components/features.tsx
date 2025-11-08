import { Building2, Store, Users, Workflow } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const features = [
  {
    icon: Building2,
    title: "赋能制造企业",
    description: "为实体制造企业提供数字化转型解决方案，提升生产效率",
  },
  {
    icon: Store,
    title: "助力实体门店",
    description: "帮助实体门店实现线上线下融合，拓展销售渠道",
  },
  {
    icon: Users,
    title: "服务消费者",
    description: "为消费者提供便捷优质的购物体验和服务保障",
  },
  {
    icon: Workflow,
    title: "生态融合",
    description: "打造创新的数字化商业生态，实现多方共赢",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 md:py-32 px-4 md:px-8 lg:px-16 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">平台核心优势</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            致力于为实体企业和消费者搭建创新的数字化商业生态
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="border-2 hover:border-primary transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-6 md:p-8">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
