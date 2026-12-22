import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { ColorMode } from '../types/portfolio';

interface NavbarProps {
  colorMode: ColorMode;
  onToggleColorMode: () => void;
  onNavigateSection: (sectionId: string) => void;
  onBrandSecretTap: () => void;
}

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'process', label: 'Process' },
];

export function Navbar({
  colorMode,
  onToggleColorMode,
  onNavigateSection,
  onBrandSecretTap,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLink = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled ? 'backdrop-blur-md hairline-b' : 'bg-transparent'
        }`}
        style={scrolled ? { backgroundColor: 'var(--nav-bg)' } : undefined}
      >
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element wordmark (triple-click secretly opens /owner) */}
          <button
            type="button"
            onClick={() => {
              onBrandSecretTap();
              handleLink('hero');
            }}
            className="font-display text-xl md:text-2xl tracking-tight text-primary hover:text-accent transition-colors whitespace-nowrap shrink-0 cursor-pointer select-none"
          >
            Abhishek<span className="text-accent">.</span>
          </button>

          {/* Zone 2: 4 clean single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm text-secondary"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLink(item.id)}
                className="editorial-underline hover:text-primary transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Theme toggle + primary action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleColorMode}
              aria-label={colorMode === 'dark' ? 'Switch to white mode' : 'Switch to dark mode'}
              title={colorMode === 'dark' ? 'White Mode' : 'Dark Mode'}
              className="p-2 border border-subtle text-secondary hover:text-accent hover:border-accent transition-colors cursor-pointer"
            >
              {colorMode === 'dark' ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => handleLink('contact')}
              className="hidden md:inline-flex items-center px-5 py-2 text-xs font-medium tracking-wide bg-accent hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden p-2 text-primary hover:text-accent transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-canvas pt-24 px-6 pb-10 flex flex-col justify-between md:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            <nav aria-label="Mobile navigation" className="flex flex-col">
              {NAV_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.id)}
                  className="flex items-baseline justify-between py-5 hairline-b text-left group"
                >
                  <span className="font-display text-3xl text-primary group-hover:text-accent transition-colors">
                    {item.label}
                  </span>
                  <span className="font-mono-tech text-xs text-secondary">
                    0{idx + 2}
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleLink('contact')}
                className="flex items-baseline justify-between py-5 hairline-b text-left group"
              >
                <span className="font-display italic text-3xl text-accent">
                  Contact
                </span>
                <span className="font-mono-tech text-xs text-secondary">06</span>
              </button>
            </nav>

            <p className="text-xs text-secondary">
              Pathaboyina Abhishek — Portfolio
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
