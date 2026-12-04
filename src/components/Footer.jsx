import { Mail } from 'lucide-react';
import { InvertedMBLogo, GithubIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="border-t border-neutral-900 bg-[#000000]">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <InvertedMBLogo className="w-7 h-7" />
          <span className="text-sm text-neutral-400">
            &copy; {new Date().getFullYear()} Mark Bello. All rights reserved.
          </span>
        </div>

        <div className="flex items-center gap-6 text-sm text-neutral-400">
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
            href="mailto:contact@m4rkbello.dev"
            className="inline-flex items-center gap-2 hover:text-[#00FF00] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </a>
        </div>
      </div>
    </footer>
  );
}