import { motion } from 'framer-motion';
import markBelloPic from '../assets/MarkBelloPic.jpg'; // change .jpg to your real extension

const EASE = [0.22, 1, 0.36, 1];

// Bright green corner bracket for the photo frame
function Corner({ className }) {
  return <span aria-hidden="true" className={`absolute w-5 h-5 border-[#00FF00] ${className}`} />;
}

export default function HeroPhoto() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
      className="lg:col-span-5"
    >
      {/* "group" is on the frame, so hovering anywhere on it triggers the color */}
      <div className="group relative mx-auto max-w-sm -rotate-1 p-3 border border-[#00FF00]/60 shadow-[0_0_40px_rgba(0,255,0,0.3)] bg-black cursor-pointer">
        <Corner className="-top-1 -left-1 border-t-2 border-l-2" />
        <Corner className="-top-1 -right-1 border-t-2 border-r-2" />
        <Corner className="-bottom-1 -left-1 border-b-2 border-l-2" />
        <Corner className="-bottom-1 -right-1 border-b-2 border-r-2" />

        <div className="relative aspect-[3/4] overflow-hidden border border-neutral-800 bg-neutral-950">
          <img
            src={markBelloPic}
            alt="Mark Bello"
            draggable={false}
            className="h-full w-full object-cover object-top contrast-110 grayscale transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-105 active:grayscale-0"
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

          {/* soft green tint (fades out on hover) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[#00FF00]/[0.06] mix-blend-screen transition-opacity duration-700 group-hover:opacity-0"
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
  );
}