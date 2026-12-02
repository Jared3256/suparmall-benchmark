'use client'

import { Facebook, Globe, Instagram, Linkedin, Twitter, Youtube } from 'lucide-react'
import { BRAND_FAMILY, CATEGORIES, COUNTIES } from './data'

type FooterProps = {
  onEnterWorkspace: (section?: string) => void
}

const SOCIALS = [
  { label: 'LinkedIn', icon: Linkedin },
  { label: 'X (Twitter)', icon: Twitter },
  { label: 'Instagram', icon: Instagram },
  { label: 'Facebook', icon: Facebook },
  { label: 'YouTube', icon: Youtube },
]

const POPULAR_LOCATIONS = Array.from(new Set(COUNTIES.flatMap(g => g.items)))

/**
 * Footer — leboncoin format: light band of stacked category link groups with
 * uppercase headings and underlined links, then the slim legal bottom bar.
 */
export function LandingFooter({ onEnterWorkspace }: FooterProps) {
  const go = (target?: string) => () => onEnterWorkspace(target)

  return (
    <footer className="mt-auto bg-leaf-50" aria-label="Site footer">
      <div className="mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6">
        {/* Category sitemap — stacked leboncoin-style link groups */}
        <div className="columns-2 gap-x-8 sm:columns-3 lg:columns-5">
          {CATEGORIES.map(c => (
            <div key={c.key} className="mb-7 break-inside-avoid">
              <h3 className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">{c.label}</h3>
              <ul className="mt-2.5 space-y-1.5">
                {c.columns.flatMap(col => col.links.map(l => (
                  <li key={`${col.heading}-${l.label}`}>
                    <button
                      type="button"
                      onClick={go(l.target)}
                      className="text-left text-[13px] text-stone-600 underline decoration-stone-300 underline-offset-2 transition-colors hover:text-leaf-700"
                    >
                      {l.label}
                    </button>
                  </li>
                )))}
              </ul>
            </div>
          ))}
        </div>

        {/* Popular locations strip */}
        <div className="border-t border-leaf-100 pt-6">
          <h3 className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">Popular locations</h3>
          <p className="mt-2.5 text-[13px] leading-relaxed text-stone-500">
            {POPULAR_LOCATIONS.map((loc, i) => (
              <span key={loc}>
                {i > 0 && <span className="mx-1.5 text-stone-300" aria-hidden>·</span>}
                <button type="button" onClick={go('discover')} className="text-stone-600 transition-colors hover:text-leaf-700 hover:underline">
                  {loc}
                </button>
              </span>
            ))}
          </p>
        </div>

        {/* Brand family + legal bottom bar */}
        <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-leaf-100 pt-6">
          <p className="text-[13px] font-semibold text-stone-600">The Suparmall family:</p>
          {BRAND_FAMILY.map(brand => (
            <button key={brand} type="button" onClick={go()} className="text-[13px] text-stone-500 transition-colors hover:text-leaf-700 hover:underline">
              {brand}
            </button>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            {SOCIALS.map(s => (
              <a
                key={s.label}
                href="#"
                aria-label={`Suparmall on ${s.label}`}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-500 transition-colors hover:border-leaf-300 hover:text-leaf-700"
                onClick={e => e.preventDefault()}
              >
                <s.icon className="h-4 w-4" aria-hidden />
              </a>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1.5">
              <Globe className="h-3.5 w-3.5" aria-hidden /> English / Kiswahili
            </span>
            <span className="rounded-full border border-stone-200 bg-white px-3 py-1.5">Currency: KSh</span>
            <span className="rounded-full border border-stone-200 bg-white px-3 py-1.5">Accessibility: partially compliant</span>
          </div>
        </div>

        <p className="mt-6 text-xs text-stone-400">Suparmall 2019 – 2026 · A world of possibilities. One Suparmall.</p>
      </div>
    </footer>
  )
}
