'use client'

import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { Services } from "@/components/services"
import { About } from "@/components/about"
import { Footer } from "@/components/footer"
import { AnnouncementModal } from "@/components/announcement-modal"
import { useVisitTracker } from "@/hooks/use-visit-tracker"

export default function Home() {
  // 记录首页访问
  useVisitTracker('home')

  return (
    <main className="min-h-screen">
      <AnnouncementModal />
      <Hero />
      <Features />
      <Services />
      <About />
      <Footer />
    </main>
  )
}
