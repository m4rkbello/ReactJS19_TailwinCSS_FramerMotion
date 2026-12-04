import { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
import { Menu } from 'lucide-react';
import { InvertedMBLogo } from './Icons';

import { NAV_LINKS } from '../../src/constant/navLinks';

export default function Header({ activeSection, setActiveSection, onOpenSidebar }) {
  const [hovered, setHovered] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#000000]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-[#000000]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between">
        {/* Left: Mobile Sidebar Toggle + Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSidebar}
            aria-label="Open navigation sidebar"
            className="p-2 rounded-lg text-neutral-300 hover:text-[#00FF00] hover:bg-neutral-900 transition-colors cursor-pointer lg:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>

          <a
            href="#about"
            onClick={() => setActiveSection('about')}
            className="flex items-center"
          >
            <InvertedMBLogo className="w-9 h-9" />
          </a>
        </div>

        {/* Center: Clean Nav Links */}
        <nav
          className="hidden md:flex items-center gap-8"
          onMouseLeave={() => setHovered(null)}
        >
          {NAV_LINKS.map((link) => {
            const isActive = (hovered ?? activeSection) === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setActiveSection(link.id)}
                onMouseEnter={() => setHovered(link.id)}
                className={`relative py-1 text-sm font-medium transition-colors ${
                  activeSection === link.id
                    ? 'text-white'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="header-active-underline"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[#00FF00] rounded-full shadow-[0_0_8px_#00FF00]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Pill "Let's Talk" CTA */}
        <motion.a
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          href="#contact"
          onClick={() => setActiveSection('contact')}
          className="px-6 py-2.5 rounded-full bg-[#111111] border border-neutral-800 text-sm font-semibold text-white hover:border-[#00FF00] hover:text-[#00FF00] hover:shadow-[0_0_16px_rgba(0,255,0,0.2)] transition-all"
        >
          Let&apos;s Talk
        </motion.a>
      </div>
    </motion.header>
  );
}