import Link from 'next/link'
import { ReelGrid } from '@/components/home/reel-grid'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { SectionHeading } from '@/components/shared/section-heading'
import { instagramReels } from '@/lib/instagram-reels'
import { cn } from '@/lib/utils'

export function FeaturedPropertiesSection() {
  const featuredReels = instagramReels.slice(0, 4)

  return (
    <section aria-labelledby="featured-heading" className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          id="featured-heading"
          eyebrow="Project Videos"
          title="Explore Our Property Collection"
          description="Watch walkthroughs of our latest under-construction and ready-to-move-in projects across Mumbai."
        />

        <div className="mt-16">
          <ReelGrid reels={featuredReels} />
        </div>

        <div className="mt-14 flex justify-center">
          <Link href="/properties" className={cn(siteButtonVariants({ tone: 'outline' }), 'px-8 py-3.5')}>
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  )
}
