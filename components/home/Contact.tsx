import type { ReactNode } from 'react'
import { siteConfig } from '@/lib/site-config'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ArrowRightIcon, MapPinIcon, PhoneIcon } from '@/components/ui/icons'

/** Section 7 — Liên hệ & bản đồ. Thông tin chưa chốt hiển thị kèm nhãn lưu ý (R2). */
export function Contact() {
  return (
    <section id="lien-he" aria-labelledby="contact-title" className="bg-ivory py-15 md:py-18 lg:py-24">
      <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-20">
        <div className="lg:col-span-5">
          <SectionHeading
            id="contact-title"
            layout="left"
            title="Ghé thăm Jolie tại Bảo Lộc"
            className="mb-7 md:mb-9"
          />

          <ul className="divide-y divide-line border-y border-line" data-reveal="up">
            <InfoRow label="Cửa hàng">
              <p>
                {siteConfig.address.street}, {siteConfig.address.locality}
              </p>
              <p className="mt-1 text-[0.82rem] text-brown">
                {siteConfig.address.note}
              </p>
            </InfoRow>
            <InfoRow label="Phim trường">
              <p>{siteConfig.studioLocation}</p>
            </InfoRow>
            <InfoRow label="Điện thoại / Zalo">
              <a href={siteConfig.phoneHref} className="hover:text-brown">
                {siteConfig.phoneDisplay}
              </a>
            </InfoRow>
            <InfoRow label="Email">
              <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-brown">
                {siteConfig.email}
              </a>
            </InfoRow>
            <InfoRow label="Giờ mở cửa">
              <p>{siteConfig.hours.label}</p>
              <p className="mt-0.5 text-[0.8rem] text-muted">{siteConfig.hours.note}</p>
            </InfoRow>
            <InfoRow label="Facebook">
              <a href={siteConfig.facebookHref} target="_blank" rel="noopener noreferrer" className="hover:text-brown">
                facebook.com/aocuoijolie
              </a>
            </InfoRow>
          </ul>

          <div className="mt-7 flex flex-wrap gap-3">
            <a href={siteConfig.mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-primary flex-1 sm:flex-none">
              Chỉ đường <ArrowRightIcon size={16} />
            </a>
            <a href={siteConfig.phoneHref} className="btn btn-ghost flex-1 sm:flex-none">
              <PhoneIcon size={16} /> Gọi ngay
            </a>
          </div>
        </div>

        <div className="lg:col-span-7" data-reveal="up">
          <div className="relative h-[22rem] overflow-hidden rounded-(--radius-card) border border-line bg-cream md:h-[28rem] lg:h-full lg:min-h-[34rem]">
            {/* Hiện khi bản đồ chưa tải / bị chặn */}
            <a
              href={siteConfig.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-center text-brown-deep"
            >
              <span className="flex size-14 items-center justify-center rounded-full bg-ivory text-brown">
                <MapPinIcon size={24} />
              </span>
              <span className="font-serif text-2xl">Mở bản đồ Google Maps</span>
            </a>
            <iframe
              title={`Bản đồ ${siteConfig.name} trên Google Maps`}
              src={siteConfig.mapsEmbedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 size-full border-0 grayscale-[35%] sepia-[18%]"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <li className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6">
      <p className="text-[0.85rem] text-muted sm:pt-0.5">{label}</p>
      <div className="min-w-0 text-[0.98rem] text-ink">{children}</div>
    </li>
  )
}
