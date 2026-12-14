import type { Metadata, Viewport } from 'next'
import { Be_Vietnam_Pro, Cormorant_Garamond } from 'next/font/google'
import { Suspense } from 'react'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import { siteConfig } from '@/lib/site-config'
import './globals.css'

const cormorant = Cormorant_Garamond({
  variable: '--font-cormorant',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const beVietnam = Be_Vietnam_Pro({
  variable: '--font-be-vietnam',
  subsets: ['latin', 'vietnamese'],
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} – Studio cưới tại Bảo Lộc`,
    template: `%s | ${siteConfig.name} – Bảo Lộc`,
  },
  description:
    'Áo cưới Jolie – studio cưới tại Bảo Lộc: chụp ảnh cưới studio & ngoại cảnh, may và thuê váy cưới, makeup cô dâu, quay phim cưới, dịch vụ cưới trọn gói. Đặt lịch tư vấn miễn phí.',
  openGraph: {
    type: 'website',
    locale: 'vi_VN',
    siteName: siteConfig.name,
    images: [{ url: '/images/hero/hero-studio-hoa-do.jpg', width: 1366, height: 2048 }],
  },
}

export const viewport: Viewport = {
  themeColor: '#fffcf7',
}

export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="vi" className={`${cormorant.variable} ${beVietnam.variable} antialiased`}>
      <body className="min-h-svh">
        <Suspense fallback={null}>
          <AntdRegistry>{children}</AntdRegistry>
        </Suspense>
      </body>
    </html>
  )
}
