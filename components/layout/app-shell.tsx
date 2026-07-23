"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BellRing,
  ChevronLeft,
  ChevronRight,
  CloudSun,
  Compass,
  FileText,
  LayoutDashboard,
  Menu,
  Moon,
  Search,
  Settings,
  ShieldCheck,
  SunMedium,
  UploadCloud,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getCurrentUser, logout } from "@/lib/auth";
import { useRouter } from "next/navigation";

const authRoutes = ['/login', '/register'];

type BreadcrumbItem = {
  label: string;
  href?: string;
};

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

type AppShellProps = {
  children: ReactNode;
  breadcrumbItems?: BreadcrumbItem[];
};

const navItems: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Explore Data", href: "/explore-data", icon: Compass },
  { label: "Visualizations", href: "/visualizations", icon: BarChart3 },
  { label: "Forecasting", href: "/forecasting", icon: CloudSun },
  { label: "Reports", href: "/reports", icon: FileText },
  { label: "Data Upload", href: "/data-upload", icon: UploadCloud },
  { label: "Alerts & Insights", href: "/alerts-and-insights", icon: BellRing },
  { label: "Admin Panel", href: "/admin", icon: ShieldCheck },
  { label: "Settings", href: "/settings", icon: Settings },
];

const pageTitles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/explore-data": "Explore Data",
  "/visualizations": "Visualizations",
  "/forecasting": "Forecasting",
  "/reports": "Reports",
  "/data-upload": "Data Upload",
  "/alerts-and-insights": "Alerts & Insights",
  "/admin": "Admin Panel",
  "/settings": "Settings",
};

function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    return () => setIsVisible(false);
  }, [pathname]);

  return <div key={pathname} className={cn("h-full w-full transition-opacity duration-200 ease-out", isVisible ? "opacity-100" : "opacity-0")}>{children}</div>;
}

export function AppShell({ children, breadcrumbItems }: AppShellProps) {
  const pathname = usePathname();
  const isAuthRoute = authRoutes.includes(pathname);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof document === "undefined") return false;
    return document.documentElement.classList.contains("dark");
  });
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<{ name?: string; username?: string } | null>(null);

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldUseDark = storedTheme ? storedTheme === "dark" : prefersDark;
    setIsDarkMode(shouldUseDark);
  }, []);

  useEffect(() => {
    try {
      const u = getCurrentUser();
      setCurrentUser(u ? { name: u.name, username: u.username } : null);
    } catch {
      setCurrentUser(null);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    window.localStorage.setItem("theme", isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  const resolvedBreadcrumbItems = useMemo(() => {
    if (breadcrumbItems && breadcrumbItems.length > 0) {
      return breadcrumbItems;
    }

    if (pathname === "/") {
      return [{ label: "Dashboard" }];
    }

    const currentTitle = pageTitles[pathname] ?? pathname.split("/").filter(Boolean).pop()?.replace(/-/g, " ") ?? "Dashboard";

    return [{ label: "Dashboard", href: "/" }, { label: currentTitle }];
  }, [breadcrumbItems, pathname]);

  const isActive = (href: string) => pathname === href || (pathname.startsWith(href) && href !== "/");

  const sidebarContent = (
    <>
      <div className="flex items-center gap-3 border-b border-border/70 px-4 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/15 text-sm font-semibold text-accent">
          IMD
        </div>
        {!isCollapsed && (
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-foreground">IMD Weather</p>
            <p className="truncate text-xs text-muted-foreground">Analytics Suite</p>
          </div>
        )}
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "border-l-4 border-accent bg-accent/10 text-accent"
                  : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-foreground",
                isCollapsed && "justify-center px-2"
              )}
            >
              <Icon className={cn("h-4 w-4 shrink-0", active ? "text-accent" : "text-muted-foreground")} />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-border/70 p-3">
        <button
          type="button"
          onClick={() => setIsCollapsed((value) => !value)}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground",
            isCollapsed && "justify-center px-2"
          )}
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          {!isCollapsed && <span>Collapse</span>}
        </button>
      </div>
    </>
  );

  if (isAuthRoute) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        <aside className={cn("hidden border-r border-border/70 bg-sidebar text-sidebar-foreground transition-all duration-200 md:flex md:flex-col", isCollapsed ? "w-20" : "w-72")}>{sidebarContent}</aside>

        {isMobileOpen && (
          <button
            type="button"
            className="fixed inset-0 z-40 bg-slate-950/50 md:hidden"
            aria-label="Close navigation"
            onClick={() => setIsMobileOpen(false)}
          />
        )}

        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border/70 bg-sidebar text-sidebar-foreground shadow-xl transition-transform duration-200 md:hidden",
            isMobileOpen ? "translate-x-0" : "-translate-x-full"
          )}
        >
          {sidebarContent}
        </aside>

        <div className="flex min-h-screen flex-1 flex-col">
          <header className="sticky top-0 z-30 h-16 border-b border-border/70 bg-background/80 backdrop-blur">
            <div className="flex h-16 items-center gap-3 px-4 sm:px-6">
              <button
                type="button"
                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground md:hidden"
                onClick={() => setIsMobileOpen(true)}
                aria-label="Toggle navigation"
              >
                <Menu className="h-5 w-5" />
              </button>

              <div className="relative min-w-0 flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="search"
                  placeholder="Search weather data"
                  className="h-10 w-full rounded-xl border border-border/70 bg-muted/40 pl-9 pr-10 text-sm outline-none ring-0 placeholder:text-muted-foreground sm:pr-12"
                />
                <span className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 rounded border border-border/70 bg-background px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground sm:block">
                  ⌘K
                </span>
              </div>

              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  className="relative rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label="Open notifications"
                >
                  <BellRing className="h-5 w-5" />
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white">
                    3
                  </span>
                </button>

                <button
                  type="button"
                  className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                  aria-label={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
                  onClick={() => setIsDarkMode((value) => !value)}
                >
                  {isDarkMode ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                </button>

                <div className="relative">
                  {currentUser ? (
                    <>
                      <button type="button" className="flex h-10 w-10 items-center justify-center rounded-full bg-accent/15 text-sm font-semibold text-accent" onClick={() => setIsProfileOpen((value) => !value)} aria-label="Open profile menu">
                        {currentUser.name ? currentUser.name.split(" ").map((p) => p[0]).slice(0,2).join("").toUpperCase() : (currentUser.username ? currentUser.username.slice(0,2).toUpperCase() : 'JS')}
                      </button>

                      {isProfileOpen && (
                        <div className="absolute right-0 top-full z-40 mt-2 w-44 rounded-xl border border-border/70 bg-card p-2 shadow-lg">
                          <button type="button" onClick={() => { setIsProfileOpen(false); router.push('/profile'); }} className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted">Profile</button>
                          <button type="button" onClick={() => { setIsProfileOpen(false); router.push('/settings'); }} className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted">Settings</button>
                          <button type="button" onClick={() => { logout(); setIsProfileOpen(false); alert('Signed out'); router.push('/login'); }} className="flex w-full items-center rounded-lg px-3 py-2 text-sm text-foreground hover:bg-muted">Logout</button>
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex items-center gap-2">
                      <Link href="/login" className="rounded-md px-3 py-1 text-sm font-medium text-foreground hover:bg-muted">Sign in</Link>
                      <Link href="/register" className="rounded-md bg-accent px-3 py-1 text-sm font-medium text-white">Register</Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </header>

          <div className="flex h-9 items-center border-b border-border/70 bg-muted/40 px-4 sm:px-6">
            <nav className="flex items-center gap-2 text-sm text-muted-foreground">
              {resolvedBreadcrumbItems.map((item, index) => {
                const isLast = index === resolvedBreadcrumbItems.length - 1;
                return (
                  <div key={`${item.label}-${index}`} className="flex items-center gap-2">
                    {index > 0 && <span>/</span>}
                    {item.href && !isLast ? (
                      <Link href={item.href} className="transition-colors hover:text-foreground">
                        {item.label}
                      </Link>
                    ) : (
                      <span className={cn("font-medium", isLast ? "text-foreground" : "text-muted-foreground")}>{item.label}</span>
                    )}
                  </div>
                );
              })}
            </nav>
          </div>

          <main className="flex-1 overflow-x-hidden p-4 sm:p-6 lg:p-8">
            <PageTransition>{children}</PageTransition>
          </main>
        </div>
      </div>
    </div>
  );
}
