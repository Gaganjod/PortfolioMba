'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { navItems, siteConfig } from '@/lib/data/portfolio';
import { LinkedInIcon } from '@/components/ui/LinkedInIcon';

export function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (href: string, id: string) => {
    setActiveId(id);
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-6 lg:px-10">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-full transition-all duration-500 ${
          scrolled
            ? 'glass-pill px-3.5 py-2 sm:px-6 sm:py-2.5'
            : 'border border-transparent bg-transparent px-1.5 py-2.5 sm:px-4 sm:py-3'
        }`}
      >
        {/* Minimal Brand Anchor */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home', 'home');
          }}
          className="group flex items-center gap-2.5 rounded-full py-1 pr-2 transition sm:gap-3"
        >
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-blue-500/35 bg-blue-950/50 text-xs font-bold tracking-[0.14em] text-slate-100 transition duration-300 group-hover:border-cyan-400/70 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.28)]">
            DS
          </span>
          <span className="flex flex-col">
            <span className="font-display text-xs font-semibold tracking-[0.14em] text-slate-100 uppercase sm:tracking-[0.16em]">
              {siteConfig.name}
            </span>
            <span className="font-mono-tabular hidden text-[10px] tracking-[0.18em] text-slate-400 uppercase sm:block">
              {siteConfig.brandBadge}
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 xl:flex">
          {navItems.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href, item.id);
                  }}
                  className={`relative rounded-full px-3.5 py-1.5 text-xs font-medium tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-blue-400/35 bg-blue-500/15 shadow-[0_0_16px_rgba(59,130,246,0.22)]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions: LinkedIn + Mobile Trigger */}
        <div className="flex items-center gap-2.5">
          <a
            href={siteConfig.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Dinkar Samyal on LinkedIn (opens in a new tab)"
            className="group flex h-9 items-center gap-2 rounded-full border border-slate-700/70 bg-slate-900/60 px-3.5 text-xs font-medium text-slate-200 transition-all duration-300 hover:border-cyan-400/60 hover:bg-blue-950/60 hover:text-white hover:shadow-[0_0_20px_rgba(34,211,238,0.2)]"
          >
            <LinkedInIcon className="h-3.5 w-3.5 text-blue-400 transition-transform duration-300 group-hover:scale-110 group-hover:text-cyan-300" />
            <span className="hidden md:inline">LinkedIn</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/70 bg-slate-900/70 text-slate-200 transition hover:border-blue-400/60 hover:text-white xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Responsive Mobile / Tablet Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 -z-10 bg-black/50 backdrop-blur-xs xl:hidden"
              aria-hidden="true"
            />
            <motion.div
              id="mobile-nav-drawer"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="glass-panel mx-auto mt-3 max-w-7xl rounded-2xl p-4 xl:hidden"
            >
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {navItems.map((item) => {
                  const isActive = activeId === item.id;
                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item.href, item.id);
                      }}
                      className={`flex min-h-[44px] items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'border border-blue-400/40 bg-blue-500/15 text-white'
                          : 'border border-transparent bg-slate-900/40 text-slate-300 hover:border-slate-700 hover:text-white'
                      }`}
                    >
                      <span>{item.label}</span>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive ? 'bg-cyan-400' : 'bg-slate-600'
                        }`}
                      />
                    </a>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
