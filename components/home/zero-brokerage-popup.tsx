'use client'

import Link from 'next/link'
import { X } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { siteButtonVariants } from '@/components/shared/button-styles'
import { cn } from '@/lib/utils'

// Short delay so the hero paints before the offer appears over it.
const SHOW_DELAY_MS = 1200

export function ZeroBrokeragePopup() {
  const titleId = useId()
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsOpen(true), SHOW_DELAY_MS)
    return () => window.clearTimeout(timer)
  }, [])

  // Keep the native dialog in sync with state so Escape and backdrop clicks also work.
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (isOpen && !dialog.open) dialog.showModal()
    else if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  function dismiss() {
    setIsOpen(false)
  }

  return (
    <dialog
      ref={dialogRef}
      onClose={dismiss}
      aria-labelledby={titleId}
      className="animate-popup-in m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-gold-strong bg-gold-bright p-0 text-charcoal shadow-2xl backdrop:bg-charcoal/50"
    >
      <div className="p-8 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-charcoal">Our Highlight</p>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close zero brokerage offer"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-charcoal/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-charcoal"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        <h2 id={titleId} className="mt-5 font-serif text-4xl leading-tight sm:text-5xl">
          Zero Brokerage Fees
        </h2>
        <p className="mt-6 text-sm leading-relaxed text-charcoal/85">
          Applies subject to applicable terms. Connect with our team to understand the terms for any specific property
          or transaction.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/properties"
            onClick={dismiss}
            className={cn(siteButtonVariants({ tone: 'primary' }), 'flex-1')}
          >
            Explore Properties
          </Link>
          <button type="button" onClick={dismiss} className={cn(siteButtonVariants({ tone: 'outline' }), 'flex-1')}>
            Maybe Later
          </button>
        </div>
      </div>
    </dialog>
  )
}
