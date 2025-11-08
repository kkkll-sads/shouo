import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

const services = [
  {
    title: "制造企业数字化",
    description: "为制造企业提供全方位数字化转型服务",
    image: "/modern-electronics.png",
    href: "/manufacturing",
  },
  {
    title: "实体门店赋能",
    description: "助力实体门店实现线上线下融合发展",
    image: "/fashion-clothing-and-accessories.jpg",
    href: "/empowerment",
  },
  {
    title: "消费者服务",
    description: "为消费者提供优质便捷的购物体验",
    image: "/home-living-products-and-furniture.jpg",
    href: "/consumer",
  },
]

export function Services() {
  return (
    <section id="services" className="py-20 md:py-32 px-4 md:px-8 lg:px-16 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">服务领域</h2>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty leading-relaxed">
            全方位数字化赋能服务，助力商业创新发展
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <Link
              key={index}
              href={service.href}
              className="group relative overflow-hidden rounded-2xl bg-card shadow-lg hover:shadow-xl transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={service.image || "/placeholder.svg"}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6 md:p-8">
                <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{service.description}</p>
                <Button
                  variant="ghost"
                  className="text-primary hover:text-primary hover:bg-primary/10 p-0 h-auto font-semibold group/btn"
                  asChild
                >
                  <span>
                    查看更多
                    <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                  </span>
                </Button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
