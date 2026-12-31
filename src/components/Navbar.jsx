import { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'BUILDS', href: '#projects', num: '01' },
  { label: 'MATRIX', href: '#skills', num: '02' },
  { label: 'TIMELINE', href: '#timeline', num: '03' },
  { label: 'CERTS', href: '#certificates', num: '04' },
  { label: 'MEMORIES', href: '#gallery', num: '05' },
  { label: 'CONTACT', href: '#contact', num: '06' },
];

const Navbar = ({ onNavigate, theme = 'dark', onToggleTheme }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    let rafId = 0;
    const syncScrolled = () => {
      rafId = 0;
      const next = window.scrollY > 40;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(syncScrolled);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    syncScrolled();

    const sectionIds = ['projects', 'skills', 'timeline', 'certificates', 'gallery', 'contact'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    let observer;
    if (sections.length && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          let best = null;
          for (const entry of entries) {
            if (entry.isIntersecting && (!best || entry.intersectionRatio > best.intersectionRatio)) {
              best = entry;
            }
          }
          if (best?.target?.id) {
            setActiveSection(`#${best.target.id}`);
          }
        },
        { rootMargin: '-28% 0px -48% 0px', threshold: [0, 0.25, 0.5] }
      );
      sections.forEach((sec) => observer.observe(sec));
    }

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      observer?.disconnect();
    };
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    if (onNavigate) {
      onNavigate(href);
    } else {
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const isDark = theme === 'dark';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        mobileOpen
          ? 'border-b border-black/10 bg-[var(--surface)] dark:border-white/10'
          : scrolled
            ? 'border-b border-black/10 bg-[var(--nav-glass)] backdrop-blur-md dark:border-white/10'
            : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-14">
        {/* Monogram Logo */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          data-cursor-label="TOP"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#1E6BFF]"
        >
          <span className="relative flex h-11 w-11 items-center justify-center border border-[var(--border-pcb-strong)]/60 bg-[var(--surface)] font-display text-sm font-extrabold tracking-tight text-[var(--text)] transition-all duration-300 group-hover:border-[#1E6BFF] group-hover:shadow-[0_0_20px_rgba(30,107,255,0.4)] sm:h-10 sm:w-10">
            {PROFILE.monogram}
            <span className="absolute -right-[2px] -top-[2px] h-1.5 w-1.5 bg-[#1E6BFF] dark:bg-[#38BDF8]" />
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.2em] text-[var(--text-muted)] uppercase transition-colors group-hover:text-[var(--text)] sm:inline">
            RAJAT<span className="text-[#1E6BFF]">.</span>MITRA
          </span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex xl:gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`group relative flex items-center gap-1.5 py-2 font-mono text-[11px] tracking-[0.16em] uppercase transition-colors ${
                  isActive
                    ? 'text-[var(--text)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                }`}
              >
                <span className={`text-[10px] ${isActive ? 'text-[var(--accent-bright)]' : 'text-[#1E6BFF]/85'}`}>
                  {link.num}
                </span>
                <span>{link.label}</span>
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] bg-[#1E6BFF] transition-all duration-300 ${
                    isActive ? 'w-full shadow-[0_0_8px_#38BDF8]' : 'w-0 group-hover:w-full'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Status Badge + Theme Toggle + Mobile Trigger */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <div className="hidden items-center gap-2.5 border border-[var(--border-pcb)] bg-[var(--surface-glass)] px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[var(--text)] uppercase xl:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#1E6BFF] dark:bg-[#38BDF8]" />
            </span>
            <span>{PROFILE.status}</span>
          </div>

          {/* Sleek Light / Dark Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            data-cursor-label={isDark ? 'LIGHT' : 'DARK'}
            className="group relative flex h-11 w-11 items-center justify-center border border-[var(--border-pcb)] bg-[var(--surface)] text-[var(--text)] transition-all duration-300 hover:border-[#1E6BFF] hover:text-[var(--accent-bright)] hover:shadow-[0_0_18px_rgba(30,107,255,0.4)] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#1E6BFF] sm:h-10 sm:w-10"
          >
            {isDark ? (
              <Sun size={16} className="transition-transform duration-300 group-hover:rotate-45" />
            ) : (
              <Moon size={16} className="transition-transform duration-300 group-hover:-rotate-12" />
            )}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-11 w-11 items-center justify-center border border-[var(--border-pcb)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:border-[#1E6BFF] lg:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <div
        className={`overflow-hidden border-b border-[var(--border-pcb)] bg-[var(--surface)] transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[calc(100dvh-76px)] overflow-y-auto opacity-100' : 'max-h-0 border-b-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 py-5" aria-label="Mobile">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-[var(--accent-bright)] uppercase">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E6BFF] dark:bg-[#38BDF8] animate-led-pulse" />
              <span>{PROFILE.status}</span>
            </span>
            <span className="text-[var(--text-muted)]">{isDark ? 'DARK' : 'LIGHT'}</span>
          </div>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="flex min-h-[48px] items-center justify-between gap-3 border-b border-[var(--border-pcb-soft)] py-3 font-display text-lg font-bold tracking-tight text-[var(--text)] uppercase transition-colors hover:text-[var(--accent-bright)] sm:text-2xl"
            >
              <span className="min-w-0 truncate">{link.label}</span>
              <span className="shrink-0 font-mono text-xs text-[#1E6BFF]">{link.num}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
