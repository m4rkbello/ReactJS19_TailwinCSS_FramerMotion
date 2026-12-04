import { useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

export default function Layout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('about');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-[#000000] text-white flex flex-col relative overflow-x-clip">
      {/* Top Neon Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#00FF00] origin-left z-50 shadow-[0_0_10px_#00FF00]"
      />

      <Header
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        onOpenSidebar={() => setSidebarOpen(true)}
      />

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />

      {/* Main Content (offset for fixed header and desktop left sidebar rail) */}
      <main className="flex-1 pt-20 lg:pl-16">
        <div className="max-w-6xl mx-auto px-6 md:px-10">{children}</div>
      </main>

      <div className="lg:pl-16">
        <Footer />
      </div>
    </div>
  );
}