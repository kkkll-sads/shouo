import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono, Ma_Shan_Zheng } from "next/font/google"
import Script from "next/script"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })
const maShanZheng = Ma_Shan_Zheng({ 
  weight: "400",
  subsets: ["latin"],
  variable: "--font-handwriting",
  display: "swap"
})

export const metadata: Metadata = {
  title: "树拍易购 SHUPAI - 智能购物 轻松体验",
  description: "树拍易购为您提供便捷、高效的在线购物平台，让每一次购物都成为愉悦的体验",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="zh-CN">
      <head>
        {/* 阿里云播放器 CSS */}
        <link
          rel="stylesheet"
          href="https://g.alicdn.com/apsara-media-box/imp-web-player/2.25.1/skins/default/aliplayer-min.css"
        />
      </head>
      <body className={`${maShanZheng.variable} font-sans antialiased`} suppressHydrationWarning>
        {children}

        {/* 阿里云播放器 SDK */}
        <Script
          src="https://g.alicdn.com/apsara-media-box/imp-web-player/2.25.1/aliplayer-min.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}
