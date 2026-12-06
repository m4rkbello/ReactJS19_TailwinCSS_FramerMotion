import { motion } from 'framer-motion';
import { Cpu, Server, Smartphone } from 'lucide-react';
import { ABOUT } from '../data/content';
import markBelloPic from '../assets/MarkBelloPic.jpg'; // change .jpg to your real extension

const ICONS = { cpu: Cpu, server: Server, smartphone: Smartphone };
const EASE = [0.22, 1, 0.36, 1];

// Bright green corner bracket for the photo frame
function Corner({ className }) {
  return <span aria-hidden="true" className={`absolute w-5 h-5 border-[#00FF00] ${className}`} />;
}

export default function SystemIdentity() {
  // "System Identity — Mark Bello" -> highlight the word "Identity"
  const [first, ...rest] = ABOUT.title.split(' ');
  const [second, ...tail] = rest;

  return (
    <section className="scroll-mt-24 py-16 sm:py-20 border-t border-neutral-900">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* ---------- Photo frame ---------- */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, ease: EASE }}
          className="lg:col-span-5"
        >
          <div className="relative mx-auto max-w-md -rotate-1 p-3 border border-[#00FF00]/60 shadow-[0_0_40px_rgba(0,255,0,0.3)] bg-black">
            <Corner className="-top-1 -left-1 border-t-2 border-l-2" />
            <Corner className="-top-1 -right-1 border-t-2 border-r-2" />
            <Corner className="-bottom-1 -left-1 border-b-2 border-l-2" />
            <Corner className="-bottom-1 -right-1 border-b-2 border-r-2" />

            <div className="relative aspect-[3/4] overflow-hidden border border-neutral-800 bg-neutral-950">
              <img
                src={markBelloPic}
                alt="Mark Bello"
                draggable={false}
                className="h-full w-full object-cover object-top contrast-110 saturate-75"
              />

              {/* scanlines */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-40 mix-blend-multiply"
                style={{
                  background:
                    'repeating-linear-gradient(to bottom, rgba(0,0,0,0.35) 0px, rgba(0,0,0,0.35) 1px, transparent 1px, transparent 3px)',
                }}
              />
              {/* soft green tint */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#00FF00]/[0.06] mix-blend-screen"
              />
              {/* targeting reticle */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[57%] top-[50%] -translate-x-1/2 -translate-y-1/2"
              >
                <span className="absolute inset-0 rounded-full border border-[#00FF00]/60 animate-ping" />
                <span className="block w-12 h-12 rounded-full border border-[#00FF00]/70" />
              </div>

              {/* status badge */}
              <div className="absolute bottom-3 right-3 flex items-center gap-2 px-3 py-1.5 border border-[#00FF00]/70 bg-black/80 font-mono text-[11px] tracking-widest text-[#00FF00]">
                <span className="w-1.5 h-1.5 bg-[#00FF00]" />
                MATCH_FOUND
              </div>
            </div>
          </div>
        </motion.div>

        {/* ---------- Info panel ---------- */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
          className="lg:col-span-7 relative border border-neutral-800 bg-[#050505]"
        >
          {/* green accent bar on the top-left edge */}
          <span className="absolute -top-px left-0 h-[3px] w-28 bg-[#00FF00] shadow-[0_0_10px_#00FF00]" />

          <div className="p-6 sm:p-8 font-mono">
            <h2 className="text-xl sm:text-3xl font-bold uppercase tracking-[0.12em] text-white pb-5 border-b border-neutral-800">
              {first} <span className="text-[#00FF00]">{second}</span> {tail.join(' ')}
            </h2>

            <div className="mt-6 space-y-5">
              {ABOUT.paragraphs.map((text) => (
                <p key={text} className="flex gap-3 text-sm sm:text-[15px] leading-relaxed text-slate-400">
                  <span className="text-[#00FF00] shrink-0">&gt;</span>
                  <span>{text}</span>
                </p>
              ))}
              <p className="flex gap-3 text-sm text-[#00FF00]/70 tracking-wide">
                <span>&gt;</span>
                <span>
                  AWAITING_FURTHER_INPUT<span className="animate-pulse">_</span>
                </span>
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-neutral-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ABOUT.stats.map((s) => {
                const Icon = ICONS[s.icon];
                return (
                  <div
                    key={s.label}
                    className="p-4 border border-neutral-800 bg-[#080808] hover:border-[#00FF00]/50 transition-colors"
                  >
                    {Icon && <Icon className="w-5 h-5 text-[#00FF00] mb-4" />}
                    <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-2">
                      {s.label}
                    </h3>
                    <p className="text-[10px] uppercase tracking-wider leading-relaxed text-slate-500">
                      {s.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}