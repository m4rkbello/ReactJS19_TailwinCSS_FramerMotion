import { useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
} from 'framer-motion';
import {
  Terminal,
  ArrowUpRight,
  Mail,
  Code2,
  Cpu,
  Database,
  Check,
  Copy,
  ChevronRight,
  Menu,
  X,
  Activity,
} from 'lucide-react';

const NAV_LINKS = [
  { id: 'about', label: './about' },
  { id: 'stack', label: './stack' },
  { id: 'projects', label: './projects' },
  { id: 'contact', label: './contact' },
];

const TRAITS = [
  'Hardworking',
  'Willing to Learn',
  'Work-Oriented',
  'Analytical Thinker',
  'Fast to Adapt',
];

const STACK = [
  {
    category: 'FRONTEND',
    icon: Code2,
    items: [
      'React 19',
      'Next.js',
      'TypeScript',
      'Tailwind CSS',
      'DaisyUI',
      'shadcn/ui',
      'TanStack Query',
      'Zustand',
      'Redux Toolkit',
    ],
  },
  {
    category: 'BACKEND',
    icon: Cpu,
    items: ['Laravel', 'Node.js', 'Express.js', 'Bun.js', 'Elysia.js', 'REST APIs'],
  },
  {
    category: 'MOBILE & DATA',
    icon: Database,
    items: [
      'React Native',
      'Expo Router',
      'MySQL',
      'PostgreSQL',
      'Supabase',
      'Firebase',
      'Upstash Redis',
    ],
  },
];

const PROJECTS = [
  {
    id: '01',
    title: 'Institutional SIMS & LMS Suite',
    type: 'ENTERPRISE WEB',
    description:
      'Full-scale Student Information and Learning Management platforms featuring student billing ledgers, grading sheets, automated clearance workflows, and QR-based event attendance tracking.',
    tags: ['Laravel', 'React', 'Tailwind CSS', 'MySQL'],
    href: 'https://github.com/m4rkbello',
  },
  {
    id: '02',
    title: 'TremorPH',
    type: 'MOBILE APP',
    description:
      'Real-time Philippine earthquake monitoring mobile application engineered with live event streaming and OAuth authentication.',
    tags: ['React Native', 'Expo', 'Supabase Realtime', 'Google OAuth'],
    href: 'https://github.com/m4rkbello',
  },
  {
    id: '03',
    title: 'Centsible (centsibleph)',
    type: 'MOBILE FINTECH',
    description:
      'Cross-platform personal expense-tracking mobile application focused on fast logging, clean budgeting views, and native performance.',
    tags: ['React Native', 'Expo Router', 'NativeWind', 'TypeScript'],
    href: 'https://github.com/m4rkbello',
  },
  {
    id: '04',
    title: 'PH PSGC & Zip Codes API',
    type: 'OPEN SOURCE NPM',
    description:
      'Published npm package and structured JSON dataset providing Philippine regions, provinces, municipalities, barangays, and zip codes for form workflows.',
    tags: ['TypeScript', 'NPM', 'JSON Dataset', 'Open Source'],
    href: 'https://www.npmjs.com/package/philippines-regions-provinces-municipalities-barangays-zipcodes-api',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

function TriangleMonogram() {
  return (
    <motion.svg
      whileHover={{ rotate: [0, -4, 4, 0], scale: 1.06 }}
      transition={{ duration: 0.35 }}
      width="34"
      height="34"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="MB Monogram"
      className="shrink-0"
    >
      <polygon
        points="32,4 60,56 4,56"
        stroke="#00FF00"
        strokeWidth="3"
        fill="#000000"
      />
      <text
        x="32"
        y="46"
        textAnchor="middle"
        fill="#00FF00"
        fontSize="16"
        fontWeight="700"
        fontFamily="monospace"
      >
        MB
      </text>
    </motion.svg>
  );
}

function GithubIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function HudCorners() {
  return (
    <>
      <span className="pointer-events-none absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00FF00]" />
      <span className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00FF00]" />
      <span className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00FF00]" />
      <span className="pointer-events-none absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00FF00]" />
    </>
  );
}

function Navbar() {
  const [activeNav, setActiveNav] = useState('about');
  const [hoveredNav, setHoveredNav] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 30);
  });

  const handleLinkClick = (id) => {
    setActiveNav(id);
    setMobileOpen(false);
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-40 px-4 pt-3"
    >
      <motion.div
        animate={{
          maxWidth: scrolled ? '64rem' : '72rem',
          boxShadow: scrolled
            ? '0 0 24px rgba(0, 255, 0, 0.16)'
            : '0 0 0px rgba(0, 255, 0, 0)',
        }}
        transition={{ duration: 0.3 }}
        className={`mx-auto border transition-colors ${
          scrolled
            ? 'border-[#00FF00]/50 bg-[#000000]/95 backdrop-blur-md'
            : 'border-[#00FF00]/25 bg-[#000000]/85 backdrop-blur-sm'
        }`}
      >
        <div className="px-5 h-16 flex items-center justify-between">
          {/* Brand */}
          <a
            href="#top"
            onClick={() => handleLinkClick('about')}
            className="flex items-center gap-3 group"
          >
            <TriangleMonogram />
            <div className="flex flex-col leading-tight">
              <span className="font-bold tracking-widest text-sm group-hover:drop-shadow-[0_0_8px_#00FF00] transition">
                M4B://DEV
              </span>
              <span className="text-[10px] text-[#00FF00]/55 tracking-widest">
                SYS.V19.0
              </span>
            </div>
          </a>

          {/* Desktop Navigation with Sliding Framer Motion Pill */}
          <nav
            className="hidden md:flex items-center gap-1 text-xs tracking-wider"
            onMouseLeave={() => setHoveredNav(null)}
          >
            {NAV_LINKS.map((link) => {
              const isHighlighted = (hoveredNav ?? activeNav) === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => handleLinkClick(link.id)}
                  onMouseEnter={() => setHoveredNav(link.id)}
                  className="relative px-4 py-2 text-[#00FF00] transition-colors"
                >
                  {isHighlighted && (
                    <motion.span
                      layoutId="nav-pill"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 bg-[#00FF00]/15 border border-[#00FF00]/60 shadow-[0_0_12px_rgba(0,255,0,0.2)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Status + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs border border-[#00FF00]/40 px-3 py-1.5 bg-[#00FF00]/5">
              <span className="w-2 h-2 rounded-full bg-[#00FF00] animate-pulse shadow-[0_0_8px_#00FF00]" />
              <span>ONLINE</span>
            </div>

            <motion.button
              whileTap={{ scale: 0.92 }}
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden p-2 border border-[#00FF00]/40 bg-[#00FF00]/5 text-[#00FF00] cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Animated Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden border-t border-[#00FF00]/25 bg-[#000000]"
            >
              <div className="flex flex-col p-4 gap-2">
                {NAV_LINKS.map((link, idx) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={() => handleLinkClick(link.id)}
                    className={`flex items-center justify-between px-4 py-3 text-xs tracking-widest border ${
                      activeNav === link.id
                        ? 'border-[#00FF00] bg-[#00FF00]/15 font-bold'
                        : 'border-[#00FF00]/20 hover:border-[#00FF00]/60'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </motion.a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.header>
  );
}

export default function App() {
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 24,
    restDelta: 0.001,
  });

  const handleCopyCommand = () => {
    navigator.clipboard.writeText('npx m4rkbello');
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="min-h-screen bg-[#000000] text-[#00FF00] terminal-grid relative overflow-x-clip">
      {/* Subtle CRT Scanline Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 opacity-[0.06]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, #00FF00 0px, #00FF00 1px, transparent 1px, transparent 4px)',
        }}
      />

      {/* Ambient Neon Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-40 left-1/2 -translate-x-1/2 w-[42rem] h-[22rem] rounded-full bg-[#00FF00]/10 blur-[120px]"
      />

      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-[#00FF00] origin-left z-50 shadow-[0_0_12px_#00FF00]"
      />

      {/* Framer Motion Navbar */}
      <Navbar />

      <main id="top" className="max-w-6xl mx-auto px-6 pt-24">
        {/* Hero Section */}
        <section id="about" className="py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="lg:col-span-7 space-y-7"
            >
              <motion.div
                variants={itemVariants}
                className="inline-flex items-center gap-2 text-xs border border-[#00FF00]/35 bg-[#000000] px-3 py-1.5"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>root@m4rkbello:~$ whoami</span>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-4">
                <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-none">
                  MARK BELLO
                  <motion.span
                    animate={{ opacity: [1, 0, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="inline-block ml-2 w-3.5 h-9 sm:h-12 bg-[#00FF00] align-middle"
                  />
                </h1>
                <p className="text-lg sm:text-2xl text-[#00FF00]/85 font-medium">
                  Senior Full-Stack Web &amp; Mobile Developer
                </p>
              </motion.div>

              <motion.blockquote
                variants={itemVariants}
                className="max-w-xl border-l-2 border-[#00FF00] pl-4 text-sm sm:text-base text-[#00FF00]/75 italic"
              >
                &ldquo;You don&apos;t need to be perfect. You just need to be
                better than yesterday.&rdquo;
              </motion.blockquote>

              <motion.div
                variants={itemVariants}
                className="flex flex-wrap gap-2 pt-1"
              >
                {TRAITS.map((trait) => (
                  <span
                    key={trait}
                    className="text-xs px-3 py-1 border border-[#00FF00]/30 bg-[#00FF00]/5 text-[#00FF00]/90"
                  >
                    [{trait}]
                  </span>
                ))}
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="flex flex-wrap items-center gap-4 pt-3"
              >
                <motion.a
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#00FF00] text-[#000000] font-bold text-sm tracking-wider hover:shadow-[0_0_24px_rgba(0,255,0,0.6)] transition-shadow"
                >
                  VIEW_PROJECTS
                  <ChevronRight className="w-4 h-4" />
                </motion.a>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCopyCommand}
                  className="inline-flex items-center gap-2 px-5 py-3 border border-[#00FF00] bg-[#000000] text-[#00FF00] text-sm hover:bg-[#00FF00]/10 transition-colors cursor-pointer"
                >
                  <span>$ npx m4rkbello</span>
                  {copied ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </motion.button>
              </motion.div>
            </motion.div>

            {/* Right HUD Terminal Card */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-5 relative border border-[#00FF00]/35 bg-[#000000]/95 p-6 shadow-[0_0_32px_rgba(0,255,0,0.1)]"
            >
              <HudCorners />
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#00FF00]/25 text-xs">
                <span className="flex items-center gap-2 font-bold">
                  <Activity className="w-3.5 h-3.5" />
                  PROFILE_TELEMETRY.JSON
                </span>
                <span className="text-[#00FF00]/60">UTF-8</span>
              </div>

              <pre className="text-xs leading-relaxed text-[#00FF00]/85 overflow-x-auto">
{`{
  "dev": "Mark Bello",
  "handle": "@m4rkbello",
  "role": "Senior Full-Stack Developer",
  "focus": [
    "Scalable Web Apps",
    "RESTful APIs",
    "Cross-Platform Mobile"
  ],
  "core_stack": [
    "React 19",
    "Next.js",
    "Laravel",
    "React Native"
  ],
  "status": "READY_TO_SHIP"
}`}
              </pre>
            </motion.div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section id="stack" className="py-20 border-t border-[#00FF00]/20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="mb-12"
          >
            <p className="text-xs text-[#00FF00]/60 tracking-widest mb-2">
              // 01. ARCHITECTURE
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              TECH_STACK
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {STACK.map((group, idx) => {
              const Icon = group.icon;
              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="relative border border-[#00FF00]/30 bg-[#000000] p-6 hover:border-[#00FF00] hover:shadow-[0_0_20px_rgba(0,255,0,0.18)] transition-all group"
                >
                  <span className="pointer-events-none absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-[#00FF00] opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="pointer-events-none absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-[#00FF00] opacity-0 group-hover:opacity-100 transition-opacity" />

                  <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#00FF00]/20">
                    <span className="text-sm font-bold tracking-widest">
                      {group.category}
                    </span>
                    <Icon className="w-4 h-4 text-[#00FF00]" />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="text-xs px-2.5 py-1 border border-[#00FF00]/25 bg-[#00FF00]/5 text-[#00FF00]/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="py-20 border-t border-[#00FF00]/20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="mb-12"
          >
            <p className="text-xs text-[#00FF00]/60 tracking-widest mb-2">
              // 02. DEPLOYED_SYSTEMS
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              FEATURED_PROJECTS
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROJECTS.map((project, idx) => (
              <motion.a
                key={project.id}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="relative group block border border-[#00FF00]/30 bg-[#000000] p-6 hover:border-[#00FF00] hover:shadow-[0_0_28px_rgba(0,255,0,0.2)] transition-all"
              >
                <span className="pointer-events-none absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00FF00] opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="pointer-events-none absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00FF00] opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="flex items-center justify-between text-xs text-[#00FF00]/65 mb-4">
                  <span>
                    [{project.id}] // {project.type}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#00FF00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </div>

                <h3 className="text-xl font-bold mb-3 group-hover:drop-shadow-[0_0_8px_rgba(0,255,0,0.6)] transition">
                  {project.title}
                </h3>

                <p className="text-sm text-[#00FF00]/75 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-4 border-t border-[#00FF00]/20">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 bg-[#00FF00]/10 border border-[#00FF00]/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-20 border-t border-[#00FF00]/20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="relative border border-[#00FF00]/40 bg-[#000000] p-8 md:p-12 shadow-[0_0_30px_rgba(0,255,0,0.08)]"
          >
            <HudCorners />
            <p className="text-xs text-[#00FF00]/65 tracking-widest mb-3">
              // 03. ESTABLISH_CONNECTION
            </p>
            <h2 className="text-2xl sm:text-4xl font-bold mb-4">
              LET&apos;S BUILD SCALABLE SYSTEMS
            </h2>
            <p className="text-sm sm:text-base text-[#00FF00]/75 max-w-xl mb-8">
              Available for full-stack web architectures, RESTful APIs,
              cross-platform mobile builds, and enterprise systems.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="https://github.com/m4rkbello"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#00FF00] text-[#000000] font-bold text-sm"
              >
                <GithubIcon className="w-4 h-4" />
                GITHUB.COM/M4RKBELLO
              </motion.a>

              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="mailto:contact@m4rkbello.dev"
                className="inline-flex items-center gap-2 px-5 py-3 border border-[#00FF00] text-[#00FF00] text-sm hover:bg-[#00FF00]/10 transition-colors"
              >
                <Mail className="w-4 h-4" />
                INITIATE_EMAIL
              </motion.a>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#00FF00]/20 py-8 mt-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#00FF00]/60">
          <span>&copy; {new Date().getFullYear()} MARK BELLO // M4B</span>
          <span>REACT 19 + TAILWIND CSS + FRAMER MOTION</span>
        </div>
      </footer>
    </div>
  );
}