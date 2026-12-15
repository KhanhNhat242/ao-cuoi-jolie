import { NAV_ITEMS, SERVICES, siteConfig } from '@/lib/site-config'
import { noOrphan } from '@/lib/typography'
import { Logo } from './Logo'
import { FacebookIcon, MessengerIcon, PhoneIcon, ZaloIcon } from '@/components/ui/icons'

const about =
  'Studio cưới tại Bảo Lộc với chụp ảnh cưới studio và ngoại cảnh, may và thuê váy cưới, makeup cô dâu, quay phim cưới và dịch vụ trọn gói cho ngày vui của hai bạn.'

/** Section 8 — Footer (nền brown-deep). */
export function Footer() {
  return (
    <footer className="bg-brown-deep pt-11 pb-11 text-ivory md:pb-14 lg:pt-14">
      <div className="container-page">
        {/* Mobile: giới thiệu và liên hệ chiếm cả hàng; "Khám phá" + "Dịch vụ" chung một hàng, 2 cột bằng nhau */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-b border-ivory/15 pb-10 md:gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="col-span-2 md:col-span-1 lg:col-span-5">
            <Logo tone="light" className="items-start!" />
            <p className="mt-5 max-w-[26rem] text-[0.9rem] leading-relaxed text-ivory/70">{noOrphan(about)}</p>
            <div className="mt-6 flex gap-2.5">
              {[
                { href: siteConfig.facebookHref, label: 'Facebook', Icon: FacebookIcon },
                { href: siteConfig.messengerHref, label: 'Messenger', Icon: MessengerIcon },
                { href: siteConfig.zaloHref, label: 'Zalo', Icon: ZaloIcon },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex size-11 items-center justify-center rounded-full border border-ivory/25 text-ivory/85 transition-colors hover:border-beige hover:text-beige"
                >
                  <Icon size={label === 'Zalo' ? 22 : 18} />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Liên kết chân trang" className="lg:col-span-2">
            <p className="font-serif text-[1.15rem] text-beige">Khám phá</p>
            <ul className="mt-4 space-y-2.5 text-[0.9rem] text-ivory/75">
              {NAV_ITEMS.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-beige">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <p className="font-serif text-[1.15rem] text-beige">Dịch vụ</p>
            <ul className="mt-4 space-y-2.5 text-[0.9rem] text-ivory/75">
              {SERVICES.map((s) => (
                <li key={s.id}>{noOrphan(s.name)}</li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1 lg:col-span-3">
            <p className="font-serif text-[1.15rem] text-beige">Liên hệ</p>
            <ul className="mt-4 space-y-2.5 text-[0.9rem] text-ivory/75">
              <li>
                {siteConfig.address.street}, {siteConfig.address.locality}
              </li>
              <li>{siteConfig.studioLocation}</li>
              <li>
                <a href={siteConfig.phoneHref} className="inline-flex items-center gap-2 hover:text-beige">
                  <PhoneIcon size={15} /> {siteConfig.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-beige">
                  {siteConfig.email}
                </a>
              </li>
              <li>Mở cửa {siteConfig.hours.label}</li>
            </ul>
          </div>
        </div>

        <p className="pt-6 text-center text-[0.78rem] text-ivory/50" data-avoid-fab>© {siteConfig.name} · Studio cưới tại Bảo Lộc, Lâm Đồng</p>
      </div>
    </footer>
  )
}
