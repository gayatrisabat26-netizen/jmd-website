import Link from 'next/link'
import { Reveal } from '@/components/shared/reveal'
import { siteButtonVariants } from '@/components/shared/button-styles'

export function ZeroBrokerageHighlight() {
  return (
    <section
      aria-labelledby="zero-brokerage-heading"
      className="border-y border-gold-strong bg-gold-bright py-14 text-charcoal sm:py-16"
    >
      <Reveal className="mx-auto flex max-w-7xl flex-col gap-8 px-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-charcoal">Our Highlight</p>
          <h2 id="zero-brokerage-heading" className="font-serif text-4xl leading-tight text-balance sm:text-5xl">
            Zero Brokerage Fees
          </h2>
          <p className="text-sm leading-relaxed text-charcoal/85 sm:text-base">
            Applies subject to applicable terms. Connect with our team to understand the terms for any specific property
            or transaction.
          </p>
        </div>
        <Link href="/properties" className={siteButtonVariants({ tone: 'primary' })}>
          Explore Properties
        </Link>
      </Reveal>
    </section>
  )
}
