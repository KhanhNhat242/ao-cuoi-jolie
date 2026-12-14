import { siteConfig } from '@/lib/site-config'
import { Header } from '@/components/site/Header'
import { Footer } from '@/components/site/Footer'
import { QuickContact } from '@/components/site/QuickContact'
import { RevealObserver } from '@/components/site/RevealObserver'
import { Hero } from '@/components/home/Hero'
import { About } from '@/components/home/About'
import { Services } from '@/components/home/Services'
import { Album } from '@/components/home/Album'
import { Dresses } from '@/components/home/Dresses'
import { Booking } from '@/components/home/Booking'
import { Contact } from '@/components/home/Contact'

/**
 * JSON-LD chỉ dùng dữ liệu ĐÃ XÁC NHẬN (R2): chưa đưa số nhà (803/739) và giờ mở cửa.
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: siteConfig.name,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  image: '/images/hero/hero-studio-hoa-do.jpg',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bảo Lộc',
    addressRegion: 'Lâm Đồng',
    addressCountry: 'VN',
  },
  geo: { '@type': 'GeoCoordinates', latitude: siteConfig.geo.lat, longitude: siteConfig.geo.lng },
  sameAs: [siteConfig.facebookHref],
}

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Album />
        <Dresses />
        <Booking />
        <Contact />
      </main>
      <Footer />
      <QuickContact />
      <RevealObserver />
    </>
  )
}
