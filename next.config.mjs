/** @type {import('next').NextConfig} */
const nextConfig = {
  // 移除 ignoreBuildErrors，修复类型错误而不是忽略
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: false, // 启用图片优化
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'hebbkx1anhila5yf.public.blob.vercel-storage.com',
      },
      {
        protocol: 'https',
        hostname: '*.public.blob.vercel-storage.com',
      },
      {
        protocol: 'https',
        hostname: 'file.sdskpm.net',
      },
    ],
  },
  // Tailwind CSS v4 配置和包导入优化
  experimental: {
    optimizePackageImports: [
      '@radix-ui/react-*',
      'recharts',
      'date-fns',
      'lucide-react',
    ],
  },
  // 生产环境优化
  ...(process.env.NODE_ENV === 'production' && {
    compress: true,
    poweredByHeader: false,
  }),
}

export default nextConfig
