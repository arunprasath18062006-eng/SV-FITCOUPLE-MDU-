import { useState, useEffect, forwardRef } from 'react';
import { Menu, X } from 'lucide-react';
import { IMAGES, NAV_ITEMS, type Language } from '../data/content';
import { SafeImage } from './SafeImage';

interface HeaderProps {
  lang: Language;
  onLanguageChange: (lang: Language) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Header = forwardRef<HTMLElement, HeaderProps>(function Header(
  { lang, onLanguageChange, activeSection, onNavigate },
  ref
) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScrollUI = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollPct(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
      }
      setScrolled(scrollTop > 24);
    };

    window.addEventListener('scroll', updateScrollUI, { passive: true });
    window.addEventListener('resize', updateScrollUI, { passive: true });
    updateScrollUI();

    return () => {
      window.removeEventListener('scroll', updateScrollUI);
      window.removeEventListener('resize', updateScrollUI);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header
      ref={ref}
      id="site-header"
      className={`fixed top-0 inset-x-0 z-50 bg-gradient-to-r from-obsidian via-[#141D18] to-obsidian backdrop-blur-md border-b border-obsidian-border transition-shadow duration-200 ${
        scrolled ? 'shadow-2xl' : ''
      }`}
    >
      <div
        aria-hidden="true"
        className="h-[3px] bg-gradient-to-r from-champagne via-champagne-soft to-champagne transition-[width] duration-75 ease-out"
        style={{ width: `${scrollPct.toFixed(2)}%` }}
      />

      {/* Top Tier: Emblem Logo, Wordmark, Language Switcher & CTA */}
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8 py-2 lg:py-1.5 flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex-1 min-w-0 flex items-center gap-2.5 sm:gap-4 lg:gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-md group"
          aria-label="SV FITCOUPLE MDU Home"
        >
          <SafeImage
            src={IMAGES.logo}
            alt="SV FITCOUPLE MDU Stronger Together Logo"
            loading="eager"
            className="w-12 h-12 sm:w-20 sm:h-20 lg:w-32 lg:h-32 rounded-full object-cover object-center border-2 sm:border-[3px] border-champagne shadow-[0_0_24px_rgba(229,199,107,0.45)] shrink-0 transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <span className="font-cinzel text-[15px] sm:text-2xl md:text-4xl lg:text-[50px] leading-tight lg:leading-none font-black tracking-[0.02em] lg:tracking-[0.04em] uppercase whitespace-nowrap truncate bg-gradient-to-r from-pure-white via-champagne-soft to-champagne bg-clip-text text-transparent drop-shadow-[0_2px_14px_rgba(229,199,107,0.35)]">
              SV FITCOUPLE MDU
            </span>
            <div className="flex items-center gap-2 sm:gap-3 mt-0.5 sm:mt-1 min-w-0">
              <span className="font-display text-[9px] sm:text-xs lg:text-base font-bold tracking-[0.08em] sm:tracking-[0.16em] lg:tracking-[0.22em] uppercase whitespace-nowrap truncate text-champagne">
                {lang === 'en' ? 'Fitness' : 'உடற்பயிற்சி'}
                <span className="text-ivory/60 mx-1 sm:mx-1.5" aria-hidden="true">
                  |
                </span>
                <span className="text-ivory">{lang === 'en' ? 'Nutrition' : 'ஊட்டச்சத்து'}</span>
                <span className="text-ivory/60 mx-1 sm:mx-1.5" aria-hidden="true">
                  |
                </span>
                <span>{lang === 'en' ? 'Transformation' : 'மாற்றம்'}</span>
              </span>
              <span
                aria-hidden="true"
                className="hidden md:block h-[2px] flex-1 rounded-full bg-gradient-to-r from-champagne/90 via-champagne/40 to-transparent"
              />
            </div>
          </div>
        </a>

        <div className="flex items-center justify-end gap-1.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center rounded-full bg-obsidian-card border border-champagne/40 p-0.5 sm:p-1 shadow-md"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={lang === 'en'}
              className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-full font-label text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne cursor-pointer ${
                lang === 'en'
                  ? 'bg-champagne text-obsidian'
                  : 'text-ivory hover:text-champagne'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('ta')}
              aria-pressed={lang === 'ta'}
              className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-full font-label text-[11px] sm:text-xs font-bold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne cursor-pointer ${
                lang === 'ta'
                  ? 'bg-champagne text-obsidian'
                  : 'text-ivory hover:text-champagne'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-champagne text-obsidian px-4 lg:px-6 py-2.5 lg:py-3 font-label text-xs lg:text-sm font-bold tracking-wide whitespace-nowrap shrink-0 shadow-lg transition-all duration-150 hover:bg-champagne-soft hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne"
          >
            {lang === 'en' ? 'BOOK FREE EVALUATION' : 'இலவச மதிப்பீடு பதிவு'}
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-menu"
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-obsidian-card text-ivory border border-obsidian-border transition-colors duration-150 hover:border-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne shrink-0 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Bottom Tier: Desktop Navigation Bar */}
      <div className="hidden lg:block border-t border-obsidian-border/70 bg-obsidian/95">
        <nav
          aria-label="Primary navigation"
          className="max-w-6xl mx-auto px-8 py-2.5 flex items-center justify-between gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`font-label text-base font-bold border-b-2 pb-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-champagne focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne rounded-sm ${
                  isActive
                    ? 'text-champagne border-champagne'
                    : 'text-ivory/90 border-transparent'
                }`}
              >
                {item.label[lang]}
              </a>
            );
          })}
        </nav>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-obsidian border-t border-obsidian-border px-6 py-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`font-label text-base font-bold py-1.5 transition-colors ${
                    isActive ? 'text-champagne' : 'text-ivory hover:text-champagne'
                  }`}
                >
                  {item.label[lang]}
                </a>
              );
            })}
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-champagne text-obsidian px-6 py-3 font-label text-sm font-bold whitespace-nowrap"
            >
              {lang === 'en' ? 'BOOK FREE EVALUATION' : 'இலவச மதிப்பீடு பதிவு'}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
});
