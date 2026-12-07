import Image from 'next/image'
import Link from 'next/link'
import { Reveal } from '@/components/shared/reveal'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { cn } from '@/lib/utils'

export function AboutPreviewSection() {
  return (
    <section id="about-preview" aria-labelledby="about-preview-heading" className="scroll-mt-16 bg-white py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-12 lg:gap-16 lg:px-8">
        <Reveal className="relative aspect-[4/5] overflow-hidden rounded-3xl bg-ivory lg:col-span-6">
          <Image
            src="/images/mumbai-rental.jpg"
            alt="Bright, furnished living room with a large window overlooking the city"
            fill
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
        </Reveal>

        <Reveal delay={120} className="lg:col-span-6 lg:pl-8">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-charcoal/70">About Jai Mata Di</p>
          <h2
            id="about-preview-heading"
            className="mt-5 font-serif text-4xl leading-[1.1] text-balance sm:text-5xl"
          >
            A Better Way to Discover Property in Mumbai.
          </h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal/75 sm:text-lg">
            Jai Mata Di Real Estate Agency helps customers explore residential and commercial property opportunities,
            including under-construction and ready-to-move-in homes. We focus on transparent communication and on
            helping you connect with property opportunities that suit your requirements.
          </p>
          <Link href="/about" className={cn(siteButtonVariants({ tone: 'outline' }), 'mt-10 px-8 py-3.5')}>
            Know More About Us
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
