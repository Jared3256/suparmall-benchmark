'use client'

import { useCallback, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { Overview } from '@/components/workspace/overview'
import { Freelancer } from '@/components/workspace/freelancer'
import { Talent } from '@/components/workspace/talent'
import { Wallet } from '@/components/workspace/wallet'
import { Discover } from '@/components/workspace/discover'
import { MyOpportunities } from '@/components/workspace/my-opportunities'
import { Contracts } from '@/components/workspace/contracts'
import { MyBids } from '@/components/workspace/my-bids'
import { Invites } from '@/components/workspace/invites'
import { DisputeCenter } from '@/components/workspace/disputes'
import { ViewBoundary } from '@/components/workspace/view-boundary'
import { Listings } from '@/components/workspace/listings'
import { PostWizard } from '@/components/workspace/post-wizard'
import { Shop } from '@/components/workspace/shop'
import { Market } from '@/components/market/market'
import { Property } from '@/components/workspace/property'
import { Vendor } from '@/components/vendor/vendor'
import { Landing } from '@/components/landing/landing'
import { cn } from '@/lib/utils'
import { Bell, BadgeCheck, Briefcase, Gavel, Handshake, Home as HomeIcon, LayoutDashboard, Mail, Plus, Search, ShoppingBag, ShoppingCart, Store, Tag, UserSearch, Wallet as WalletIcon } from 'lucide-react'

type Section = 'overview' | 'freelancer' | 'talent' | 'market' | 'vendor' | 'wallet' | 'listings' | 'shop' | 'property' | 'discover' | 'opportunities' | 'contracts' | 'bids' | 'invites' | 'disputes'

const NAV: Array<{ key: Section; label: string; icon: React.ComponentType<{ className?: string }>; group: string }> = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard, group: 'Workspace' },
  { key: 'freelancer', label: 'Freelancer hub', icon: Briefcase, group: 'Workspace' },
  { key: 'market', label: 'Shop marketplace', icon: ShoppingCart, group: 'Workspace' },
  { key: 'wallet', label: 'Wallet', icon: WalletIcon, group: 'Workspace' },
  { key: 'discover', label: 'Discover work', icon: Search, group: 'Workspace' },
  { key: 'listings', label: 'My listings', icon: Tag, group: 'Selling' },
  { key: 'vendor', label: 'Vendor account', icon: BadgeCheck, group: 'Selling' },
  { key: 'shop', label: 'My shop', icon: ShoppingBag, group: 'Selling' },
  { key: 'property', label: 'Property centre', icon: HomeIcon, group: 'Selling' },
  { key: 'opportunities', label: 'My opportunities', icon: Store, group: 'Hiring' },
  { key: 'talent', label: 'Find talent', icon: UserSearch, group: 'Hiring' },
  { key: 'contracts', label: 'Contracts', icon: Handshake, group: 'Hiring' },
  { key: 'bids', label: 'My proposals', icon: Mail, group: 'Working' },
  { key: 'invites', label: 'Invites', icon: Bell, group: 'Working' },
  { key: 'disputes', label: 'Dispute centre', icon: Gavel, group: 'Working' },
]

const GROUPS = ['Workspace', 'Selling', 'Hiring', 'Working']

export default function Home() {
  const [view, setView] = useState<'landing' | 'workspace'>('landing')
  const [section, setSection] = useState<Section>('overview')
  const [wizardOpen, setWizardOpen] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  const bump = useCallback(() => setReloadKey(k => k + 1), [])

  const navigate = useCallback((s: string) => {
    setSection(s as Section)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const enterWorkspace = useCallback((s?: string) => {
    setView('workspace')
    setSection((s as Section) ?? 'overview')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const enterLanding = useCallback(() => {
    setView('landing')
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [])

  const openBriefFromLanding = useCallback(() => {
    setView('workspace')
    setSection('opportunities')
    setWizardOpen(true)
  }, [])

  const groupsWithNav = GROUPS.map(g => ({ group: g, items: NAV.filter(n => n.group === g) }))

  if (view === 'landing') {
    return (
      <>
        <Landing onEnterWorkspace={enterWorkspace} onPostBrief={openBriefFromLanding} />
        <PostWizard open={wizardOpen} onOpenChange={setWizardOpen} onPublished={bump} />
      </>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Top bar — deep-green chrome, like the reference dashboard header */}
      <header className="sticky top-0 z-40 border-b border-leaf-900/60 chrome-grad text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2.5 mr-2">
            <button type="button" onClick={enterLanding} className="flex items-center gap-2.5 rounded-lg" aria-label="Back to marketplace home">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-leaf-400 text-leaf-950 font-bold text-sm">S</span>
              <span className="leading-tight text-left">
                <span className="block text-sm font-semibold text-white">Suparmall Services</span>
                <span className="block text-[11px] text-leaf-200/70">Opportunities, bids &amp; escrow</span>
              </span>
            </button>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Button
              onClick={() => setWizardOpen(true)}
              className="bg-leaf-400 text-leaf-950 font-semibold hover:bg-leaf-300"
              aria-label="Post a new opportunity"
            >
              <Plus className="h-4 w-4" /> <span className="hidden sm:inline">Post an opportunity</span>
            </Button>
            <div className="flex items-center gap-2 rounded-full bg-white/10 ring-1 ring-white/15 pl-1 pr-3 py-1">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-leaf-400 text-xs font-semibold text-leaf-950" aria-hidden>CA</span>
              <div className="hidden sm:block leading-tight">
                <p className="text-xs font-medium text-white">Caroline Awuor</p>
                <p className="text-[10px] text-leaf-200/70">Workspace owner</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto flex w-full max-w-7xl flex-1 gap-6 px-4 py-6 sm:px-6">
        {/* Sidebar */}
        <aside className="hidden lg:block w-56 shrink-0">
          <nav aria-label="Workspace sections" className="sticky top-20 space-y-5">
            {groupsWithNav.map(({ group, items }) => (
              <div key={group}>
                <p className="mb-1.5 px-3 text-[11px] font-semibold uppercase tracking-wider text-leaf-800/45">{group}</p>
                <ul className="space-y-0.5">
                  {items.map(item => (
                    <li key={item.key}>
                      <button
                        type="button"
                        onClick={() => navigate(item.key)}
                        aria-current={section === item.key ? 'page' : undefined}
                        className={cn(
                          'flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-all',
                          section === item.key
                            ? 'bg-leaf-700 text-white shadow-sm'
                            : 'text-stone-600 hover:bg-white hover:text-stone-900 hover:shadow-sm',
                        )}
                      >
                        <item.icon className="h-4 w-4" />
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <Separator />
            <div className="rounded-xl border border-leaf-100 bg-white/70 p-3 text-xs text-stone-500 leading-relaxed shadow-sm">
              <p className="font-medium text-stone-700 text-[13px] mb-1">Flow guardrails</p>
              Budgets can&apos;t go negative · bid windows cap at 90 days · duplicate postings are flagged · live products can&apos;t sit at 0 stock — buyers never see a dead listing · checkout re-validates stock server-side, so a cart can&apos;t oversell the shelf · failed payments release the order automatically, paid cancellations refund the wallet · wallet purchases appear as ledger entries and can never overdraw the balance · cancelled orders return stock to the shelf · awarded contracts resolve via mutual cancellation or dispute — never a dead end — and a cancelled contract refunds funded escrow to the client&apos;s balance · milestones only fund with real wallet money behind them and funded escrow can be unfunded again before delivery · withdrawals can&apos;t exceed the available balance and every fee is shown before you confirm · posting slots are computed live and packages never skip verification · property details rebuild per type (apartment ≠ plot ≠ mover) and rent deposits cap at 3 months, advance rent at 2 · find-talent direct hires open contracts with the interview&apos;s agreed scope already staged as milestones · every order transition writes a tracking event the buyer can replay, shipping auto-assigns the courier + tracking code and the ETA is stamped at placement · return windows are enforced server-side from the category matrix (7 days standard, 14 fashion, 48h perishables), a line can never be returned twice over, the delivery fee refunds at most once per checkout, and seller-side refunds or replacements move real wallet money and real stock.
            </div>
          </nav>
        </aside>

        {/* Mobile nav */}
        <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-leaf-900/60 chrome-grad">
          <nav aria-label="Workspace sections" className="mx-auto flex max-w-7xl overflow-x-auto px-2 py-1.5 gap-1 scrollbar-slim">
            {NAV.map(item => (
              <button
                key={item.key} type="button" onClick={() => navigate(item.key)}
                aria-current={section === item.key ? 'page' : undefined}
                className={cn(
                  'flex shrink-0 flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-[10px] font-medium min-w-16 min-h-11 justify-center transition-colors',
                  section === item.key ? 'bg-leaf-400 text-leaf-950' : 'text-leaf-100/70',
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Main content — every section sits behind an error boundary so a
            render failure shows a retry card, never a blank area */}
        <main className="min-w-0 flex-1 pb-20 lg:pb-0">
          <ViewBoundary key={section} label={NAV.find(n => n.key === section)?.label}>
            {section === 'overview' && <Overview onNavigate={navigate} />}
            {section === 'freelancer' && <Freelancer reloadKey={reloadKey} onChanged={bump} onPostBrief={() => setWizardOpen(true)} onNavigate={navigate} />}
            {section === 'talent' && <Talent onNavigate={navigate} />}
            {section === 'market' && <Market />}
            {section === 'wallet' && <Wallet onNavigate={navigate} />}
            {section === 'listings' && <Listings />}
            {section === 'vendor' && <Vendor onNavigate={navigate} />}
            {section === 'shop' && <Shop />}
            {section === 'property' && <Property />}
            {section === 'discover' && <Discover reloadKey={reloadKey} onBidsChanged={bump} />}
            {section === 'opportunities' && <MyOpportunities reloadKey={reloadKey} onContractAwarded={bump} />}
            {section === 'contracts' && <Contracts reloadKey={reloadKey} onChanged={bump} />}
            {section === 'bids' && <MyBids reloadKey={reloadKey} onNavigate={navigate} onChanged={bump} />}
            {section === 'invites' && <Invites reloadKey={reloadKey} onNavigate={navigate} onChanged={bump} />}
            {section === 'disputes' && <DisputeCenter reloadKey={reloadKey} onChanged={bump} />}
          </ViewBoundary>
        </main>
      </div>

      {/* Sticky footer */}
      <footer className="mt-auto border-t border-leaf-100 bg-white/60">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-6 text-xs text-stone-500">
          <p>Suparmall Services Workspace — redesigned activity flow. A world of possibilities. One Suparmall.</p>
          <div className="flex items-center gap-4">
            <button type="button" onClick={() => navigate('discover')} className="hover:text-leaf-700">Marketplace</button>
            <button type="button" onClick={() => navigate('disputes')} className="hover:text-leaf-700">Escrow policy</button>
            <span>+254 712 377677</span>
          </div>
        </div>
      </footer>

      {/* Mobile FAB */}
      <button
        type="button" onClick={() => setWizardOpen(true)}
        className="lg:hidden fixed bottom-16 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-leaf-600 text-white shadow-lg"
        aria-label="Post an opportunity"
      >
        <Plus className="h-5 w-5" />
      </button>

      <PostWizard open={wizardOpen} onOpenChange={setWizardOpen} onPublished={bump} />
    </div>
  )
}
