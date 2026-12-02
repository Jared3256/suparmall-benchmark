'use client'

import { Fragment, useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowRight, ChevronLeft, ChevronRight, Heart, History, MapPin,
  MessageSquare, Package, Plus, Search, Star, Truck, User, X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { deliveryFeeFor } from '@/lib/types'
import {
  CATEGORIES, CARS, FALLBACK_LISTINGS, RECENT_SEARCHES, STAYS, TRENDING,
  type CuratedCar, type CuratedStay, type Listing, type MegaCategory, type RecentSearch,
} from './data'
import { LandingFooter } from './landing-footer'
import { cn } from '@/lib/utils'

type LandingProps = {
  onEnterWorkspace: (section?: string) => void
  onPostBrief: () => void
}

/** The slice of MarketProductDTO the landing sections need. */
type ProductRow = {
  id: string
  title: string
  price: number
  category: string
  photoUrls: string[]
  shopName: string
  shopCounty: string | null
  shopTown: string | null
  shippingClass: string | null
  trackStock: boolean
  stock: number
}

type FeedKey = 'tv' | 'fashion' | 'home' | 'beauty' | 'computers'
/** null = still fetching; [] = fetched but nothing came back → fallback tiles. */
type Feed = Record<FeedKey, ProductRow[] | null>

const SECTION_SOURCES: Array<{ key: FeedKey; q: string }> = [
  { key: 'tv', q: 'Electronics' },
  { key: 'fashion', q: 'Fashion' },
  { key: 'home', q: 'Home & Kitchen' },
  { key: 'beauty', q: 'Beauty' },
  // Not a section of its own — powers the "Take on new challenges" and
  // "Refurbished computers" trending covers.
  { key: 'computers', q: 'Computers' },
]

const AVATARS = [
  'bg-leaf-500 text-white',
  'bg-brand-400 text-white',
  'bg-leaf-700 text-white',
  'bg-chili-400 text-white',
  'bg-brand-600 text-white',
  'bg-leaf-300 text-leaf-950',
]

const TONE_TILE: Record<Listing['tone'], string> = {
  leaf: 'bg-leaf-100 text-leaf-800',
  stone: 'bg-leaf-200/70 text-leaf-900',
  sand: 'bg-brand-50 text-brand-700',
}

const SEO_LINKS: Array<{ label: string; target: string }> = [
  { label: 'cars', target: 'discover' },
  { label: 'real estate', target: 'property' },
  { label: 'jobs', target: 'opportunities' },
  { label: 'holiday rentals', target: 'property' },
  { label: 'clothes', target: 'market' },
  { label: 'furniture', target: 'market' },
  { label: 'DIY', target: 'discover' },
  { label: 'phones', target: 'market' },
  { label: 'video games', target: 'market' },
  { label: 'groceries', target: 'market' },
]

// Deterministic seller-rating / posting-time derivation — the same listing
// always renders the same numbers, like a real classifieds snapshot.
const hash = (s: string) => {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0
  return Math.abs(h)
}
const ksh = (n: number) => `KSh ${n.toLocaleString('en-US')}`
const ratingFor = (id: string) => (4.3 + (hash(id) % 8) / 10).toFixed(1)
const reviewsFor = (id: string) => 8 + (hash(id) % 120)
const timeFor = (id: string) => {
  const t = 8 * 60 + (hash(id) % 240)
  return `today at ${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}

const stripTarget = (c: MegaCategory) =>
  c.key === 'deals' ? 'market'
    : c.key === 'vehicles' ? 'discover'
      : (c.columns[0]?.links[0]?.target ?? 'discover')

/* ── Card building blocks — the leboncoin ad-card anatomy ────────────────── */

function HeartButton({ saved, onSave }: { saved: boolean; onSave: () => void }) {
  return (
    <button
      type="button"
      onClick={onSave}
      aria-label={saved ? 'Remove from favourites' : 'Save to favourites'}
      aria-pressed={saved}
      className="absolute right-2 top-2 z-10 flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-sm transition-transform hover:scale-105"
    >
      <Heart className={cn('h-3.5 w-3.5', saved ? 'fill-chili-500 text-chili-500' : 'text-stone-600')} aria-hidden />
    </button>
  )
}

function SellerRow({ name, seed }: { name: string; seed: string }) {
  const avatar = AVATARS[hash(seed) % AVATARS.length]
  return (
    <div className="mb-1.5 flex items-center gap-1.5">
      <span aria-hidden className={cn('flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold', avatar)}>
        {name.charAt(0).toUpperCase()}
      </span>
      <span className="max-w-[7.5rem] truncate text-xs text-stone-600">{name}</span>
      <span className="flex shrink-0 items-center gap-0.5 text-[11px] text-stone-500">
        <Star className="h-3 w-3 fill-brand-500 text-brand-500" aria-hidden />
        <span className="font-semibold text-stone-700">{ratingFor(seed)}</span>
        <span className="text-stone-400">({reviewsFor(seed)})</span>
      </span>
    </div>
  )
}

function ProductCard({ p, saved, onSave, onView }: {
  p: ProductRow
  saved: boolean
  onSave: () => void
  onView: () => void
}) {
  return (
    <article role="listitem" className="w-44 shrink-0 snap-start sm:w-48">
      <SellerRow name={p.shopName} seed={p.id} />
      <div className="relative aspect-square overflow-hidden rounded-xl bg-leaf-50">
        <button type="button" onClick={onView} className="absolute inset-0 h-full w-full" aria-label={`View ad: ${p.title}`}>
          {p.photoUrls[0]
            ? <img src={p.photoUrls[0]} alt={p.title} loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
            : <span className="pointer-events-none flex h-full items-center justify-center"><Package className="h-8 w-8 text-leaf-300" aria-hidden /></span>}
        </button>
        <HeartButton saved={saved} onSave={onSave} />
      </div>
      <p className="mt-2 line-clamp-2 min-h-9 text-[13px] leading-snug text-stone-800">{p.title}</p>
      <p className="mt-1 text-sm font-bold text-stone-900">{ksh(p.price)}</p>
      <p className="mt-1 flex items-center gap-1 text-[11px] text-stone-500">
        <Truck className="h-3.5 w-3.5 text-stone-400" aria-hidden />Delivery from {ksh(deliveryFeeFor(p.shopCounty, p.shippingClass))}
      </p>
      <p className="mt-0.5 text-[11px] text-stone-400">{p.shopTown ?? p.shopCounty ?? 'Kenya'} · {timeFor(p.id)}</p>
    </article>
  )
}

function StayCard({ s, saved, onSave, onView }: {
  s: CuratedStay
  saved: boolean
  onSave: () => void
  onView: () => void
}) {
  return (
    <article role="listitem" className="w-44 shrink-0 snap-start sm:w-48">
      <div className="relative aspect-square overflow-hidden rounded-xl bg-leaf-50">
        <button type="button" onClick={onView} className="absolute inset-0 h-full w-full" aria-label={`View stay: ${s.title}`}>
          <img src={s.photo} alt={s.title} loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
        </button>
        <HeartButton saved={saved} onSave={onSave} />
      </div>
      <div className="mt-2 flex items-start justify-between gap-2">
        <p className="line-clamp-2 text-[13px] leading-snug text-stone-800">{s.title}</p>
        <span className="flex shrink-0 items-center gap-0.5 text-[11px]">
          <Star className="h-3 w-3 fill-brand-500 text-brand-500" aria-hidden />
          <span className="font-semibold text-stone-700">{s.rating.toFixed(1)}</span>
        </span>
      </div>
      <p className="mt-1 text-sm font-bold text-stone-900">
        from {ksh(s.pricePerNight)} <span className="text-xs font-medium text-stone-500">/ night</span>
      </p>
      <p className="mt-0.5 text-[11px] text-stone-400">{s.location}</p>
    </article>
  )
}

function CarCard({ c, saved, onSave, onView }: {
  c: CuratedCar
  saved: boolean
  onSave: () => void
  onView: () => void
}) {
  return (
    <article role="listitem" className="w-44 shrink-0 snap-start sm:w-48">
      <SellerRow name={c.seller} seed={c.id} />
      <div className="relative aspect-square overflow-hidden rounded-xl bg-leaf-50">
        <button type="button" onClick={onView} className="absolute inset-0 h-full w-full" aria-label={`View ad: ${c.title}`}>
          <img src={c.photo} alt={c.title} loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
        </button>
        <HeartButton saved={saved} onSave={onSave} />
      </div>
      <p className="mt-2 line-clamp-2 min-h-9 text-[13px] leading-snug text-stone-800">{c.title}</p>
      <p className="mt-1 text-sm font-bold text-leaf-700">{ksh(c.price)}</p>
      <div className="mt-1 flex h-5 items-center">
        {c.pro && <span className="rounded border border-stone-300 px-1.5 py-0.5 text-[10px] font-bold text-stone-700">Pro</span>}
      </div>
      <p className="mt-0.5 text-[11px] text-stone-400">{c.location} · {timeFor(c.id)}</p>
    </article>
  )
}

function FallbackCard({ l }: { l: Listing }) {
  return (
    <article role="listitem" className="w-44 shrink-0 snap-start sm:w-48">
      <div className="relative aspect-square overflow-hidden rounded-xl">
        <span className={cn('flex h-full items-center justify-center', TONE_TILE[l.tone])}>
          <l.icon className="h-9 w-9 opacity-80" aria-hidden />
        </span>
      </div>
      <p className="mt-2 line-clamp-2 min-h-9 text-[13px] leading-snug text-stone-800">{l.title}</p>
      <p className="mt-1 text-sm font-bold text-stone-900">{l.price}</p>
      {l.badge && <p className="mt-0.5 text-[11px] font-medium text-leaf-700">{l.badge}</p>}
      <p className="mt-0.5 text-[11px] text-stone-400">{l.location} · {l.age}</p>
    </article>
  )
}

function SkeletonCard() {
  return (
    <div aria-hidden className="w-44 shrink-0 sm:w-48">
      <div className="mb-1.5 h-6 w-28 animate-pulse rounded-full bg-stone-100" />
      <div className="aspect-square animate-pulse rounded-xl bg-stone-100" />
      <div className="mt-2 h-3.5 w-full animate-pulse rounded bg-stone-100" />
      <div className="mt-2 h-3 w-2/3 animate-pulse rounded bg-stone-100" />
      <div className="mt-2 h-3 w-1/2 animate-pulse rounded bg-stone-100" />
    </div>
  )
}

/** One category rail: heading + "See more ads" + horizontally scrolling cards. */
function AdRow({ title, onMore, children }: {
  title: string
  onMore: () => void
  children: React.ReactNode
}) {
  const rowRef = useRef<HTMLDivElement | null>(null)
  const scroll = (dir: 1 | -1) => rowRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' })

  return (
    <div>
      <div className="flex items-end justify-between gap-4">
        <h3 className="text-lg font-bold text-stone-900">{title}</h3>
        <button
          type="button"
          onClick={onMore}
          className="flex shrink-0 items-center gap-1 text-xs font-medium text-stone-500 transition-colors hover:text-leaf-700 hover:underline"
        >
          See more ads <ArrowRight className="h-3.5 w-3.5" aria-hidden />
        </button>
      </div>
      <div className="relative mt-3">
        <div
          ref={rowRef}
          role="list"
          aria-label={`${title} ads`}
          className="flex snap-x gap-4 overflow-x-auto pb-2 scrollbar-slim"
        >
          {children}
        </div>
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label={`Scroll ${title} back`}
          className="absolute -left-2 top-[38%] hidden h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 shadow-md transition-colors hover:text-leaf-700 sm:flex"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label={`Scroll ${title} forward`}
          className="absolute -right-2 top-[38%] hidden h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 shadow-md transition-colors hover:text-leaf-700 sm:flex"
        >
          <ChevronRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    </div>
  )
}

/* ── The landing page ────────────────────────────────────────────────────────── */

export function Landing({ onEnterWorkspace }: LandingProps) {
  const [feed, setFeed] = useState<Feed>({ tv: null, fashion: null, home: null, beauty: null, computers: null })
  const [saved, setSaved] = useState<Set<string>>(new Set())
  const [recent, setRecent] = useState<RecentSearch[]>(RECENT_SEARCHES)
  const [what, setWhat] = useState('')

  const enter = useCallback(
    (section?: string) => () => onEnterWorkspace(section),
    [onEnterWorkspace],
  )

  // Pull one popular page per section from the live catalog — the rows already
  // carry the Pexels covers, so each rail renders a real shelf of the feed.
  useEffect(() => {
    let alive = true
    for (const { key, q } of SECTION_SOURCES) {
      fetch(`/api/market?sort=popular&q=${encodeURIComponent(q)}`)
        .then(res => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
        .then((json: { data?: { rows?: ProductRow[] } }) => {
          if (!alive) return
          const rows = (json?.data?.rows ?? []).filter(r => !r.trackStock || r.stock > 0)
          setFeed(prev => ({ ...prev, [key]: rows.slice(0, 12) }))
        })
        .catch(() => {
          if (alive) setFeed(prev => ({ ...prev, [key]: [] }))
        })
    }
    return () => { alive = false }
  }, [])

  const toggleSave = useCallback((id: string) => {
    setSaved(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }, [])

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault()
    onEnterWorkspace('discover')
  }

  const removeSearch = (title: string) => setRecent(prev => prev.filter(r => r.title !== title))

  // ── Derived section rows ────────────────────────────────────────────────
  const electronicsRows = feed.tv
  const tvRows = (() => {
    if (!electronicsRows) return null
    const tvOnly = electronicsRows.filter(r => r.category.includes('TV & audio'))
    return (tvOnly.length >= 3 ? tvOnly : electronicsRows).slice(0, 8)
  })()
  const fashionRows = feed.fashion?.slice(0, 8) ?? null
  const homeRows = feed.home?.slice(0, 8) ?? null
  const beautyRows = feed.beauty?.slice(0, 8) ?? null

  // Trending tiles pull their covers straight off the loaded catalog rows.
  const allRows = [feed.tv, feed.fashion, feed.home, feed.beauty, feed.computers].flatMap(f => f ?? [])
  const photoFor = (pick: string, nth: number) => {
    const matches = allRows.filter(r => r.category.includes(pick) && r.photoUrls[0])
    return matches[nth]?.photoUrls[0] ?? matches[0]?.photoUrls[0] ?? null
  }

  const renderRail = (key: FeedKey, rows: ProductRow[] | null, fallback: Listing[], section: string) => {
    if (rows === null) {
      return Array.from({ length: 6 }, (_, i) => <SkeletonCard key={`sk-${key}-${i}`} />)
    }
    if (rows.length === 0) {
      return fallback.map(l => <FallbackCard key={l.title} l={l} />)
    }
    return rows.map(p => (
      <ProductCard
        key={p.id}
        p={p}
        saved={saved.has(`p:${p.id}`)}
        onSave={() => toggleSave(`p:${p.id}`)}
        onView={enter(section)}
      />
    ))
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#landing-main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-3 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-leaf-700 focus:px-3 focus:py-2 focus:text-sm focus:text-white"
      >
        Skip to content
      </a>

      {/* ── Header — leboncoin format: wordmark · post CTA · search pill ·
              quick actions, with the dotted category strip underneath ─────── */}
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex shrink-0 items-center gap-3">
            <button type="button" onClick={enter()} className="rounded-lg" aria-label="Suparmall home">
              <span className="text-[22px] font-extrabold tracking-tight text-leaf-700">
                suparmall<span className="text-brand-500">.</span>
                <span className="hidden text-base font-bold text-stone-400 sm:inline">co.ke</span>
              </span>
            </button>
            <Button
              onClick={enter('listings')}
              className="hidden h-9 rounded-full bg-brand-500 px-4 text-white hover:bg-brand-600 md:inline-flex"
              aria-label="Post a free ad"
            >
              <Plus className="h-4 w-4" aria-hidden /> Post an ad
            </Button>
          </div>

          <form onSubmit={onSearch} className="hidden flex-1 md:flex" role="search" aria-label="Search classifieds">
            <div className="flex flex-1 items-center rounded-full bg-stone-100 pl-4 pr-1.5 ring-1 ring-transparent transition-shadow focus-within:ring-2 focus-within:ring-brand-300">
              <input
                value={what}
                onChange={e => setWhat(e.target.value)}
                placeholder="Search on Suparmall"
                aria-label="Search keyword"
                className="h-10 min-w-0 flex-1 bg-transparent text-sm text-stone-800 outline-none placeholder:text-stone-400"
              />
              <button
                type="submit"
                aria-label="Search"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white transition-colors hover:bg-brand-600"
              >
                <Search className="h-4 w-4" aria-hidden />
              </button>
            </div>
          </form>

          <nav className="ml-auto flex shrink-0 items-center gap-0.5 sm:gap-1" aria-label="Quick actions">
            {[
              { icon: History, label: 'My searches', target: 'discover' },
              { icon: Heart, label: 'Favourites', target: 'discover' },
              { icon: MessageSquare, label: 'Messages', target: 'invites' },
              { icon: User, label: 'Log in', target: 'overview' },
            ].map(a => (
              <button
                key={a.label}
                type="button"
                onClick={enter(a.target)}
                aria-label={a.label}
                title={a.label}
                className="flex flex-col items-center gap-0.5 rounded-lg px-2 py-1 transition-colors hover:bg-leaf-50"
              >
                <a.icon className="h-5 w-5 text-stone-600" aria-hidden />
                <span className="hidden text-[10px] leading-none text-stone-500 lg:block">{a.label}</span>
              </button>
            ))}
          </nav>
        </div>

        {/* Mobile search pill */}
        <form onSubmit={onSearch} role="search" aria-label="Search classifieds" className="px-4 pb-3 md:hidden">
          <div className="flex items-center rounded-full bg-stone-100 pl-4 pr-1.5">
            <input
              value={what}
              onChange={e => setWhat(e.target.value)}
              placeholder="Search on Suparmall"
              aria-label="Search keyword"
              className="h-10 min-w-0 flex-1 bg-transparent text-sm text-stone-800 outline-none placeholder:text-stone-400"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white"
            >
              <Search className="h-4 w-4" aria-hidden />
            </button>
          </div>
        </form>

        {/* Category strip — dotted leboncoin taxonomy with the accent deal link */}
        <nav aria-label="Categories" className="border-t border-stone-100">
          <ul className="mx-auto flex max-w-7xl items-center overflow-x-auto px-4 py-2.5 text-[13px] scrollbar-slim sm:px-6 lg:flex-wrap lg:justify-center lg:overflow-visible">
            {CATEGORIES.map((c, i) => (
              <li key={c.key} className="flex shrink-0 items-center">
                {i > 0 && <span className="mx-2.5 h-1 w-1 rounded-full bg-stone-300" aria-hidden />}
                <button
                  type="button"
                  onClick={enter(stripTarget(c))}
                  className={cn(
                    'whitespace-nowrap font-medium transition-colors hover:text-leaf-700',
                    c.accent ? 'font-bold text-brand-500 hover:text-brand-600' : 'text-stone-600',
                  )}
                >
                  {c.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="landing-main" className="min-w-0 flex-1">
        {/* ── Promo banner — "Now is the time to sell" ─────────────────────── */}
        <section aria-label="Promotion" className="mx-auto w-full max-w-7xl px-4 pt-5 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl bg-brand-50 px-6 py-8 text-center sm:py-10">
            <div className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-64 rotate-12 rounded-[45%] bg-brand-200/60" aria-hidden />
            <div className="pointer-events-none absolute -right-12 -top-16 h-48 w-72 -rotate-6 rounded-[45%] bg-brand-100" aria-hidden />
            <div className="pointer-events-none absolute -right-4 top-10 h-7 w-14 rotate-12 rounded-full bg-leaf-200/80" aria-hidden />
            <h2 className="relative text-xl font-bold text-stone-900 sm:text-2xl">Now is the time to sell</h2>
            <Button
              onClick={enter('listings')}
              className="relative mt-4 h-10 rounded-full bg-brand-500 px-5 text-white hover:bg-brand-600"
            >
              <Plus className="h-4 w-4" aria-hidden /> Post an ad
            </Button>
          </div>
        </section>

        {/* ── Recent searches — removable bordered cards ───────────────────── */}
        {recent.length > 0 && (
          <section aria-labelledby="recent-heading" className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
            <h2 id="recent-heading" className="text-lg font-bold text-stone-900">Recent searches</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {recent.map(r => (
                <div key={r.title} className="flex w-full max-w-sm items-start justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 shadow-sm">
                  <button type="button" onClick={enter('discover')} className="min-w-0 flex-1 rounded text-left">
                    <p className="truncate text-sm font-semibold text-stone-800">{r.title}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-stone-400">
                      <MapPin className="h-3 w-3 shrink-0" aria-hidden />{r.meta}
                    </p>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeSearch(r.title)}
                    aria-label={`Remove search: ${r.title}`}
                    className="rounded p-1 text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-600"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Trending right now — photo tiles with overlay captions ──────── */}
        <section aria-labelledby="trending-heading" className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
          <h2 id="trending-heading" className="text-lg font-bold text-stone-900">Trending right now</h2>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {TRENDING.map(t => {
              const photo = photoFor(t.pick, t.nth)
              const Icon = t.fallbackIcon
              return (
                <button
                  key={t.label}
                  type="button"
                  onClick={enter('discover')}
                  className="group relative aspect-[3/4] overflow-hidden rounded-2xl bg-leaf-100 text-left"
                >
                  {photo
                    ? <img src={photo} alt="" loading="lazy" className="pointer-events-none absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]" />
                    : <span className="pointer-events-none flex h-full items-center justify-center"><Icon className="h-10 w-10 text-leaf-600" aria-hidden /></span>}
                  <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/5 to-transparent" aria-hidden />
                  <span className="pointer-events-none absolute bottom-3 left-3 right-3 text-[15px] font-bold leading-snug text-white">{t.label}</span>
                </button>
              )
            })}
          </div>
        </section>

        {/* ── Currently on Suparmall — category rails in leboncoin order ──── */}
        <section aria-labelledby="current-heading" className="mx-auto max-w-7xl px-4 pb-2 pt-10 sm:px-6">
          <h2 id="current-heading" className="text-xl font-bold text-stone-900">Currently on Suparmall</h2>
          <div className="mt-3 space-y-10">
            <AdRow title="TV, audio & photo" onMore={enter('market')}>
              {renderRail('tv', tvRows, FALLBACK_LISTINGS.tv ?? [], 'market')}
            </AdRow>

            <AdRow title="Seasonal rentals & holiday stays" onMore={enter('property')}>
              {STAYS.map(s => (
                <StayCard key={s.id} s={s} saved={saved.has(`s:${s.id}`)} onSave={() => toggleSave(`s:${s.id}`)} onView={enter('property')} />
              ))}
            </AdRow>

            <AdRow title="Fashion & shoes" onMore={enter('market')}>
              {renderRail('fashion', fashionRows, FALLBACK_LISTINGS.fashion ?? [], 'market')}
            </AdRow>

            <AdRow title="Furniture & home" onMore={enter('market')}>
              {renderRail('home', homeRows, FALLBACK_LISTINGS.home ?? [], 'market')}
            </AdRow>

            <AdRow title="Beauty picks" onMore={enter('market')}>
              {renderRail('beauty', beautyRows, FALLBACK_LISTINGS.beauty ?? [], 'market')}
            </AdRow>

            <AdRow title="Cars & motors" onMore={enter('discover')}>
              {CARS.map(c => (
                <CarCard key={c.id} c={c} saved={saved.has(`c:${c.id}`)} onSave={() => toggleSave(`c:${c.id}`)} onView={enter('discover')} />
              ))}
            </AdRow>
          </div>
        </section>

        {/* ── SEO strip — the leboncoin closing paragraph with inline links ── */}
        <section aria-labelledby="seo-heading" className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
          <h2 id="seo-heading" className="sr-only">About Suparmall classifieds</h2>
          <p className="text-[13px] leading-relaxed text-stone-500">
            With <span className="font-semibold text-stone-700">Suparmall</span>, find the best deals on the leading classifieds
            site for individuals and professionals in Kenya. With millions of listings, find the perfect opportunity in our
            categories:{' '}
            {SEO_LINKS.map((l, i) => (
              <Fragment key={l.label}>
                {i > 0 && ', '}
                <button type="button" onClick={enter(l.target)} className="underline decoration-stone-300 underline-offset-2 transition-colors hover:text-leaf-700">
                  {l.label}
                </button>
              </Fragment>
            ))}
            , and many more. Easily post a free ad to sell, search for, or give away your second-hand items, or to promote your
            services to buyers in all 47 counties. Shop securely with Suparmall Pay escrow, tracked delivery and verified seller
            badges for eligible listings — from Mombasa to Kisumu, Nairobi to Eldoret. A world of possibilities. One Suparmall.
          </p>
        </section>
      </main>

      <LandingFooter onEnterWorkspace={onEnterWorkspace} />
    </div>
  )
}
