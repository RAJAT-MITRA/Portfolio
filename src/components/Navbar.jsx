import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'BUILDS', href: '#projects', num: '01' },
  { label: 'MATRIX', href: '#skills', num: '02' },
  { label: 'TIMELINE', href: '#timeline', num: '03' },
  { label: 'CONTACT', href: '#contact', num: '04' },
];

const Navbar = ({ onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
      const sectionIds = ['projects', 'skills', 'timeline', 'contact'];
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42 && rect.bottom >= 140) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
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

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#1E6BFF]/20 bg-[#05060A]/82 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-4 sm:px-8 lg:px-14">
        {/* Monogram Logo */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          data-cursor-label="TOP"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#38BDF8]"
        >
          <span className="relative flex h-10 w-10 items-center justify-center border border-[#1E6BFF]/45 bg-[#0C101A] font-display text-sm font-extrabold tracking-tight text-[#F8FAFC] transition-all duration-300 group-hover:border-[#38BDF8] group-hover:shadow-[0_0_20px_rgba(30,107,255,0.45)]">
            {PROFILE.monogram}
            <span className="absolute -right-[2px] -top-[2px] h-1.5 w-1.5 bg-[#38BDF8]" />
          </span>
          <span className="hidden font-mono text-[11px] tracking-[0.2em] text-[#94A3B8] uppercase transition-colors group-hover:text-[#F8FAFC] sm:inline">
            RAJAT<span className="text-[#1E6BFF]">.</span>MITRA
          </span>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`group relative flex items-center gap-1.5 py-2 font-mono text-[11px] tracking-[0.18em] uppercase transition-colors ${
                  isActive ? 'text-[#F8FAFC]' : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                <span className={`text-[10px] ${isActive ? 'text-[#38BDF8]' : 'text-[#1E6BFF]/80'}`}>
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

        {/* Status Badge + Mobile Trigger */}
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2.5 border border-[#1E6BFF]/25 bg-[#0C101A]/90 px-3 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#F8FAFC] uppercase xl:flex">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#38BDF8] opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38BDF8]" />
            </span>
            <span>{PROFILE.status}</span>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            data-cursor-label="PING"
            className="hidden border border-[#1E6BFF]/50 bg-[#1E6BFF]/10 px-4 py-2 font-mono text-[10px] font-semibold tracking-[0.18em] text-[#F8FAFC] uppercase transition-all duration-300 hover:border-[#38BDF8] hover:bg-[#1E6BFF] sm:inline-flex xl:hidden"
          >
            SYS.ONLINE
          </a>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center border border-[#1E6BFF]/35 bg-[#0C101A] text-[#F8FAFC] transition-colors hover:border-[#38BDF8] md:hidden"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <div
        className={`overflow-hidden border-b border-[#1E6BFF]/25 bg-[#05060A]/96 backdrop-blur-2xl transition-all duration-300 md:hidden ${
          mobileOpen ? 'max-h-[420px] opacity-100' : 'max-h-0 border-b-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-1 px-6 py-6" aria-label="Mobile">
          <div className="mb-4 flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#38BDF8] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8] animate-led-pulse" />
            {PROFILE.status}
          </div>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="flex items-center justify-between border-b border-[#1E6BFF]/12 py-3.5 font-display text-2xl font-bold tracking-tight text-[#F8FAFC] uppercase transition-colors hover:text-[#38BDF8]"
            >
              <span>{link.label}</span>
              <span className="font-mono text-xs text-[#1E6BFF]">{link.num}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
