import { motion, AnimatePresence } from 'framer-motion';
import { X, Mail, ChevronRight } from 'lucide-react';
import { NAV_LINKS } from '../../src/constant/navLinks';
import { InvertedMBLogo, GithubIcon } from './Icons';

export default function Sidebar({ isOpen, onClose, activeSection, setActiveSection }) {
  const handleSelect = (id) => {
    setActiveSection(id);
    onClose();
  };

  return (
    <>
      {/* Desktop Fixed Left Sidebar Rail */}
      <aside className="hidden lg:flex fixed left-0 top-20 bottom-0 w-16 z-30 flex-col items-center justify-between py-8 border-r border-white/5 bg-[#000000]/80 backdrop-blur-sm">
        {/* Vertical Section Dots */}
        <nav aria-label="Section quick navigation" className="flex flex-col items-center gap-5">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setActiveSection(link.id)}
                title={link.label}
                className="group relative flex items-center justify-center p-1.5"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-2.5 h-2.5 bg-[#00FF00] shadow-[0_0_10px_#00FF00]'
                      : 'w-1.5 h-1.5 bg-neutral-600 group-hover:bg-[#00FF00]'
                  }`}
                />
                <span className="pointer-events-none absolute left-10 px-2.5 py-1 rounded-md bg-neutral-950 border border-neutral-800 text-xs text-white opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all whitespace-nowrap">
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Bottom Social Links */}
        <div className="flex flex-col items-center gap-4">
          <a
            href="https://github.com/m4rkbello"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-neutral-500 hover:text-[#00FF00] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
          </a>
          <a
            href="mailto:contact@m4rkbello.dev"
            aria-label="Email"
            className="text-neutral-500 hover:text-[#00FF00] transition-colors"
          >
            <Mail className="w-4 h-4" />
          </a>
          <span className="w-px h-10 bg-gradient-to-b from-[#00FF00]/60 to-transparent" />
        </div>
      </aside>

      {/* Mobile / Tablet Slide-Over Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm lg:hidden"
            />

            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 left-0 bottom-0 w-72 z-50 bg-[#050505] border-r border-neutral-800 p-6 flex flex-col justify-between lg:hidden"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-neutral-800">
                  <div className="flex items-center gap-3">
                    <InvertedMBLogo className="w-8 h-8" />
                    <span className="font-semibold text-sm tracking-wide text-white">
                      Mark Bello
                    </span>
                  </div>
                  <button
                    onClick={onClose}
                    aria-label="Close sidebar"
                    className="p-1.5 rounded-lg text-neutral-400 hover:text-[#00FF00] hover:bg-neutral-900 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-2">
                  {NAV_LINKS.map((link, idx) => (
                    <motion.a
                      key={link.id}
                      href={`#${link.id}`}
                      initial={{ x: -16, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: idx * 0.04 }}
                      onClick={() => handleSelect(link.id)}
                      className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                        activeSection === link.id
                          ? 'bg-[#00FF00]/10 text-[#00FF00] border border-[#00FF00]/30'
                          : 'text-neutral-300 hover:text-white hover:bg-neutral-900'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronRight className="w-4 h-4 opacity-70" />
                    </motion.a>
                  ))}
                </nav>
              </div>

              <div className="pt-6 border-t border-neutral-800 space-y-4">
                <a
                  href="#contact"
                  onClick={() => handleSelect('contact')}
                  className="block w-full text-center py-2.5 rounded-full bg-[#00FF00] text-black font-semibold text-sm"
                >
                  Let&apos;s Talk
                </a>
                <div className="flex items-center justify-center gap-5 text-neutral-400">
                  <a
                    href="https://github.com/m4rkbello"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#00FF00] transition-colors"
                  >
                    <GithubIcon className="w-5 h-5" />
                  </a>
                  <a
                    href="mailto:contact@m4rkbello.dev"
                    className="hover:text-[#00FF00] transition-colors"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}