import { useEffect, useState } from 'react';
import {
  motion, useMotionValue, useSpring, useScroll,
  useVelocity, useTransform, useReducedMotion,
} from 'framer-motion';

export default function CursorGlow() {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-300);
  const y = useMotionValue(-300);

  // soft, lagging glow
  const glowX = useSpring(x, { stiffness: 110, damping: 20, mass: 0.6 });
  const glowY = useSpring(y, { stiffness: 110, damping: 20, mass: 0.6 });

  // scroll speed -> 0..1 -> brighter, bigger glow
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const speed = useSpring(
    useTransform(velocity, (v) => Math.min(Math.abs(v) / 1500, 1)),
    { stiffness: 80, damping: 20 }
  );
  const glowScale = useTransform(speed, [0, 1], [1, 1.5]);
  const glowOpacity = useTransform(speed, [0, 1], [0.7, 1]);

  useEffect(() => {
    // only on devices with a real mouse
    const mq = window.matchMedia('(pointer: fine)');
    setEnabled(mq.matches && !reduce);
  }, [reduce]);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onOver = (e) =>
      setHovering(!!e.target.closest?.('a, button, [role="button"], input, textarea'));
    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mouseover', onOver, { passive: true });
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
      document.documentElement.removeEventListener('mouseleave', onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[60] transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* soft green glow only (follows the cursor, reacts to scroll) */}
      <motion.div
        style={{ x: glowX, y: glowY, scale: glowScale, opacity: glowOpacity }}
        className="absolute top-0 left-0 -ml-52 -mt-52 w-[26rem] h-[26rem] rounded-full mix-blend-screen"
      >
        {/* inner layer brightens and grows when hovering links/buttons */}
        <motion.div
          animate={{ scale: hovering ? 1.3 : 1, opacity: hovering ? 1 : 0.85 }}
          transition={{ type: 'spring', stiffness: 200, damping: 24 }}
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(0,255,0,0.20) 0%, rgba(0,255,0,0.07) 35%, transparent 70%)',
          }}
        />
      </motion.div>
    </div>
  );
}