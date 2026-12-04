import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu } from 'lucide-react';
import { InvertedMBLogo } from './Icons';
import { NAV_LINKS } from '../constant/navLinks';

export default function Header({ activeSection, setActiveSection, onOpenSidebar }) {
  const [hovered, setHovered] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => setScrolled(latest > 20));

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? 'bg-black/85 backdrop-blur-xl border-b border-white/10'
          : 'bg-black/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Hamburger only where the header nav is hidden */}
          <button
            onClick={onOpenSidebar}
            aria-label="Open navigation sidebar"
            className="p-2 -ml-2 rounded-lg text-neutral-300 hover:text-[#00FF00] hover:bg-neutral-900 transition-colors cursor-pointer md:hidden focus-visible:outline-2 focus-visible:outline-[#00FF00]"
          >
            <Menu className="w-5 h-5" />
          </button>

          <a href="#about" onClick={() => setActiveSection('about')} aria-label="Go to top">
            <InvertedMBLogo className="w-8 h-8 sm:w-9 sm:h-9" />
          </a>
        </div>

        <nav
          aria-label="Main"
          className="hidden md:flex items-center gap-6 lg:gap-8"
          onMouseLeave={() => setHovered(null)}
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            const showUnderline = (hovered ?? activeSection) === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'true' : undefined}
                onClick={() => setActiveSection(link.id)}
                onMouseEnter={() => setHovered(link.id)}
                onFocus={() => setHovered(link.id)}
                onBlur={() => setHovered(null)}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-neutral-400 hover:text-white'
                }`}
              >
                {link.label}
                {showUnderline && (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-x-0 -bottom-1 h-[2px] bg-[#00FF00] rounded-full shadow-[0_0_8px_#00FF00]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          href="#contact"
          onClick={() => setActiveSection('contact')}
          className="px-4 sm:px-6 py-2 sm:py-2.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs sm:text-sm font-semibold text-white hover:border-[#00FF00] hover:text-[#00FF00] hover:shadow-[0_0_18px_rgba(0,255,0,0.22)] transition-colors"
        >
          Let&apos;s Talk
        </motion.a>
      </div>
    </motion.header>
  );
}