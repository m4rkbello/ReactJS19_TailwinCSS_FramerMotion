import { motion } from 'framer-motion';
import { Mail, ArrowUp } from 'lucide-react';
import { InvertedMBLogo, GithubIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-900 bg-[#000000]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-10 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <InvertedMBLogo className="w-7 h-7" />
          <span className="text-xs sm:text-sm text-neutral-400">
            &copy; {new Date().getFullYear()} Mark Bello. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-5 text-sm text-neutral-400">
          <a
            href="https://github.com/m4rkbello"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 hover:text-[#00FF00] transition-colors"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub</span>
          </a>
          <a
            href="mailto:markamarcortejopanesbello@gmail.com"
            className="inline-flex items-center gap-2 hover:text-[#00FF00] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </a>
          <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.95 }}
            href="#about"
            aria-label="Back to top"
            className="p-2 rounded-full border border-neutral-800 bg-neutral-950 text-neutral-300 hover:border-[#00FF00] hover:text-[#00FF00] transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.a>
        </div>
      </div>
    </footer>
  );
}