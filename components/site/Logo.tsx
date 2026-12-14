import Link from 'next/link'
import { siteConfig } from '@/lib/site-config'

/**
 * PLACEHOLDER: logo chữ dựng bằng font serif + màu nâu đồng, dùng tạm trong lúc
 * chờ file logo vector gốc từ Drive (REQUIREMENTS.md Q3). public/images/temp-logo.png
 * hiện là icon quả địa cầu, không phải logo Jolie nên không dùng.
 */
export function Logo({ tone = 'dark', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  const main = tone === 'dark' ? 'text-brown' : 'text-beige'
  const sub = tone === 'dark' ? 'text-muted' : 'text-ivory/70'
  return (
    <Link
      href="#trang-chu"
      aria-label={`${siteConfig.name} – về đầu trang`}
      className={`group inline-flex flex-col items-center leading-none ${className}`}
    >
      <span className={`font-serif text-[1.85rem] font-medium tracking-[0.18em] ${main}`}>JOLIE</span>
      <span className={`mt-1 text-[0.56rem] font-medium tracking-[0.32em] ${sub}`}>ÁO CƯỚI · BẢO LỘC</span>
    </Link>
  )
}
