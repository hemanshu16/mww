import { useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  UserRound,
  LogOut,
  Menu,
  X,
  ChevronDown,
  Wallet,
  WalletCards,
} from 'lucide-react'
import { useAuth } from '@/hooks/useAuth'
import { useWallet } from '@/hooks/useWallet'
import { formatINR } from '@/lib/format'
import { cn } from '@/lib/utils'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

const NAV_SECTIONS = [
  {
    label: 'Menu',
    items: [
      { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, end: true },
      { to: '/dashboard/bookings', label: 'Bookings', icon: Package, end: false },
      { to: '/dashboard/bookings/new', label: 'New Booking', icon: PlusCircle, end: false },
      { to: '/dashboard/payments', label: 'Payments', icon: WalletCards, end: false },
      { to: '/dashboard/profile', label: 'Profile', icon: UserRound, end: false },
    ],
  },
]

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <nav className="flex flex-col gap-6 px-3">
      {NAV_SECTIONS.map((section) => (
        <div key={section.label} className="flex flex-col gap-1">
          <p className="micro-label px-3 pb-2 pt-1">
            {section.label}
          </p>
          <NavList items={section.items} onNavigate={onNavigate} />
        </div>
      ))}
    </nav>
  )
}

function NavList({
  items,
  onNavigate,
}: {
  items: (typeof NAV_SECTIONS)[number]['items']
  onNavigate?: () => void
}) {
  return (
    <>
      {items.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          onClick={onNavigate}
          className={({ isActive }) =>
            cn(
              'relative flex h-11 items-center gap-3 rounded-[10px] px-3 text-sm font-medium transition-colors duration-150',
              isActive
                ? 'bg-blue-100 text-blue-700'
                : 'text-muted-foreground hover:bg-blue-50 hover:text-blue-700',
            )
          }
        >
          {({ isActive }) => (
            <>
              {isActive && (
                <span
                  className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-blue-600"
                  aria-hidden
                />
              )}
              <Icon className="size-[18px] shrink-0" />
              {label}
            </>
          )}
        </NavLink>
      ))}
    </>
  )
}

function SidebarBrand() {
  return (
    <div
      className="flex h-[88px] items-center justify-center gap-2.5 px-4"
      aria-label="Monarch Worldwide Express"
    >
      {/* multiply blends away the JPEG's off-white backdrop against the sidebar */}
      <img src="/logo.jpeg" alt="" className="h-10 w-auto shrink-0 mix-blend-multiply" />
      <div className="flex flex-col leading-none">
        <span className="text-[22px] font-extrabold tracking-[0.14em] text-[#10335A]">MONARCH</span>
        <span className="mt-1 text-[9.5px] font-semibold tracking-[0.06em] text-[#E8690F]">
          WORLDWIDE EXPRESS
        </span>
      </div>
    </div>
  )
}

export function DashboardLayout() {
  const { profile, signOut } = useAuth()
  const wallet = useWallet()
  const navigate = useNavigate()
  const location = useLocation()
  const [drawerOpen, setDrawerOpen] = useState(false)

  useEffect(() => setDrawerOpen(false), [location.pathname])

  const initials =
    `${profile?.firstName?.[0] ?? ''}${profile?.lastName?.[0] ?? ''}`.toUpperCase() || 'U'

  const handleSignOut = async () => {
    await signOut()
    navigate('/login', { replace: true })
  }

  return (
    <div className="monarch-app min-h-dvh bg-background">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-56 flex-col border-r border-border bg-sidebar lg:flex">
        <SidebarBrand />
        <div className="flex-1 overflow-y-auto pb-6">
          <NavItems />
        </div>
        <div className="border-t border-border px-5 py-4 text-[11px] text-subtle">
          © {new Date().getFullYear()} Monarch Worldwide Express
        </div>
      </aside>

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Close menu"
            className="absolute inset-0 bg-[rgba(15,23,42,0.35)]"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 flex w-64 max-w-[80%] flex-col bg-card shadow-dropdown">
            <div className="flex items-center justify-between pr-3">
              <SidebarBrand />
              <Button variant="ghost" size="icon" onClick={() => setDrawerOpen(false)}>
                <X className="size-5" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto">
              <NavItems onNavigate={() => setDrawerOpen(false)} />
            </div>
          </div>
        </div>
      )}

      <div className="lg:pl-56">
        {/* Top header */}
        <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-card px-4 sm:px-6">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="size-5" />
          </Button>

          <div className="ml-auto flex items-center gap-3">
            {wallet.data && (
              <NavLink
                to="/dashboard/payments"
                title="Available to book"
                className={cn(
                  'hidden items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold tabular-nums transition-colors md:inline-flex',
                  wallet.data.availableBalance > 0
                    ? 'border-success/30 bg-success-soft text-success-ink hover:bg-success/15'
                    : 'border-danger/30 bg-danger-soft text-danger-ink hover:bg-danger/15',
                )}
              >
                <Wallet className="size-3.5" />
                {formatINR(wallet.data.availableBalance)}
              </NavLink>
            )}
            {profile?.isGstBilling && (
              <Badge variant="info" className="hidden sm:inline-flex">
                GST billing
              </Badge>
            )}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  <Avatar className="size-9">
                    <AvatarFallback>{initials}</AvatarFallback>
                  </Avatar>
                  <div className="hidden text-left leading-tight sm:block">
                    <div className="max-w-[140px] truncate text-sm font-semibold text-foreground">
                      {profile?.companyName ?? 'Account'}
                    </div>
                    <div className="max-w-[140px] truncate text-xs text-muted-foreground">
                      {profile ? `${profile.firstName} ${profile.lastName}` : ''}
                    </div>
                  </div>
                  <ChevronDown className="size-4 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel className="max-w-[220px] truncate font-normal">
                  <span className="block font-semibold">
                    {profile?.firstName} {profile?.lastName}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {profile?.email}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate('/dashboard/profile')}>
                  <UserRound className="size-4" />
                  Profile
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={handleSignOut}
                  className="text-destructive focus:text-destructive"
                >
                  <LogOut className="size-4" />
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 lg:px-10 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
