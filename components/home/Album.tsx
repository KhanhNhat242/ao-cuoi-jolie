import { albumItems } from '@/data/home'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { AlbumGallery } from './AlbumGallery'

/** Section 4 — Album nổi bật theo concept & địa điểm (F2). */
export function Album() {
  return (
    <section id="album" aria-labelledby="album-title" className="bg-cream py-18 md:py-20 lg:py-30">
      <div className="container-page">
        <SectionHeading
          id="album-title"
          title="Album theo concept và địa điểm"
          layout="center"
          className="mb-7 md:mb-9 lg:mb-11"
        />
        <AlbumGallery items={albumItems} />
      </div>
    </section>
  )
}
