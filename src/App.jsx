import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  Briefcase,
  Mail,
  Layers,
  Terminal,
} from 'lucide-react';
import Layout from './components/Layout';
import { GithubIcon } from './components/Icons';

const TRAITS = [
  'Hardworking',
  'Willing to Learn',
  'Work-Oriented',
  'Analytical Thinker',
  'Fast to Adapt',
];

const HIGHLIGHTS = [
  { label: 'Role', value: 'Senior Full-Stack' },
  { label: 'Focus', value: 'Web & Mobile Apps' },
  { label: 'Core Stack', value: 'React 19 · Laravel · Expo' },
];

const SKILLS = [
  {
    category: 'Frontend',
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
    category: 'Backend',
    icon: Cpu,
    items: ['Laravel', 'Node.js', 'Express.js', 'Bun.js', 'Elysia.js', 'REST APIs'],
  },
  {
    category: 'Mobile & Data',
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
    title: 'Institutional SIMS & LMS Suite',
    category: 'Enterprise Web',
    description:
      'Student Information and Learning Management platforms featuring billing ledgers, grading sheets, clearance workflows, and QR-based event attendance tracking.',
    tags: ['Laravel', 'React', 'Tailwind CSS', 'MySQL'],
    href: 'https://github.com/m4rkbello',
  },
  {
    title: 'TremorPH',
    category: 'Mobile App',
    description:
      'Real-time Philippine earthquake monitoring mobile application powered by Supabase Realtime and Google OAuth authentication.',
    tags: ['React Native', 'Expo', 'Supabase', 'OAuth'],
    href: 'https://github.com/m4rkbello',
  },
  {
    title: 'Centsible (centsibleph)',
    category: 'Mobile FinTech',
    description:
      'Cross-platform personal expense tracker engineered with Expo Router and NativeWind for fast daily logging and clear budget views.',
    tags: ['React Native', 'Expo Router', 'NativeWind', 'TypeScript'],
    href: 'https://github.com/m4rkbello',
  },
  {
    title: 'PH PSGC & Zip Codes API',
    category: 'Open Source NPM',
    description:
      'Published npm utility and JSON dataset providing Philippine regions, provinces, municipalities, barangays, and zip codes for web forms.',
    tags: ['TypeScript', 'NPM', 'JSON', 'Open Source'],
    href: 'https://www.npmjs.com/package/philippines-regions-provinces-municipalities-barangays-zipcodes-api',
  },
];

const EXPERIENCE = [
  {
    role: 'Senior Full-Stack Web & Mobile Developer',
    company: 'Advanced Infinit Technology Solutions Inc. / MonCAST',
    period: 'Present',
    summary:
      'Architects and maintains institutional SIMS, LMS, student billing ledgers, grading sheets, clearance workflows, and QR-based attendance systems.',
  },
  {
    role: 'Print Media & Graphic Designer',
    company: 'TCentro Studio Montevista',
    period: 'Jun 2018 – Sep 2021',
    summary:
      'Handled layout design, tarpaulin printing, photo retouching and restoration, ID cards, invitations, and commercial print assets.',
  },
  {
    role: 'Encoder & Graphic Designer (WIP Intern)',
    company: 'Davao del Norte Electric Cooperative, Inc. (DANECO)',
    period: 'Feb 2018 – Apr 2018',
    summary:
      'Managed data encoding, customer service documentation, and Adobe Photoshop graphics production.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

export default function App() {
  return (
    <Layout>
      {/* About / Hero */}
      <section
        id="about"
        className="scroll-mt-24 py-16 sm:py-24 lg:py-32 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="lg:col-span-7 space-y-6 sm:space-y-7"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-950/90 border border-neutral-800 text-xs text-neutral-300"
          >
            <span className="w-2 h-2 rounded-full bg-[#00FF00] animate-pulse shadow-[0_0_8px_#00FF00]" />
            Available for scalable web &amp; mobile projects
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-3">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              Mark <span className="text-[#00FF00]">Bello</span>
            </h1>
            <p className="text-lg sm:text-2xl text-neutral-300 font-medium">
              Senior Full-Stack Web &amp; Mobile Developer
            </p>
          </motion.div>

          <motion.p
            variants={fadeUp}
            className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-2xl"
          >
            Building scalable web applications, RESTful APIs, database
            integrations, and cross-platform mobile experiences.{' '}
            <span className="text-neutral-300 italic">
              &ldquo;You don&apos;t need to be perfect. You just need to be
              better than yesterday.&rdquo;
            </span>
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
            {TRAITS.map((trait) => (
              <span
                key={trait}
                className="px-3 py-1 rounded-full text-xs bg-neutral-950 border border-neutral-800 text-neutral-300 hover:border-[#00FF00]/50 transition-colors"
              >
                {trait}
              </span>
            ))}
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 sm:gap-4 pt-2">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="#projects"
              className="px-6 py-3 rounded-full bg-[#00FF00] text-black font-semibold text-sm hover:shadow-[0_0_24px_rgba(0,255,0,0.45)] transition-shadow"
            >
              View Projects
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="https://github.com/m4rkbello"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#111111] border border-neutral-800 text-sm font-medium text-white hover:border-[#00FF00] hover:text-[#00FF00] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              GitHub
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Right Responsive Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <div className="relative rounded-3xl border border-neutral-800 bg-[#080808]/95 p-6 sm:p-7 shadow-[0_0_40px_rgba(0,255,0,0.06)]">
            <div className="flex items-center justify-between pb-4 mb-5 border-b border-neutral-800/80">
              <div className="flex items-center gap-2 text-xs font-mono text-[#00FF00]">
                <Terminal className="w-4 h-4" />
                <span>m4rkbello.profile</span>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#00FF00]/10 text-[#00FF00] border border-[#00FF00]/30">
                ACTIVE
              </span>
            </div>

            <div className="space-y-4">
              {HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="flex items-center justify-between gap-4 p-3 rounded-xl bg-neutral-950 border border-neutral-900"
                >
                  <span className="text-xs text-neutral-400">{item.label}</span>
                  <span className="text-xs sm:text-sm font-medium text-white text-right">
                    {item.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs text-neutral-400">
              <span className="inline-flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#00FF00]" />
                Production-ready architecture
              </span>
              <span className="font-mono text-[#00FF00]">v19</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Skills */}
      <section id="skills" className="scroll-mt-24 py-16 sm:py-20 border-t border-neutral-900">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-10 sm:mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00FF00] mb-2">
            Skills
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Technical Stack
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SKILLS.map((group, idx) => {
            const Icon = group.icon;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -5 }}
                className="rounded-2xl border border-neutral-800 bg-[#080808]/90 p-6 hover:border-[#00FF00]/60 hover:shadow-[0_0_24px_rgba(0,255,0,0.08)] transition-all"
              >
                <div className="flex items-center justify-between mb-5">
                  <h3 className="font-semibold text-white">{group.category}</h3>
                  <div className="p-2 rounded-lg bg-[#00FF00]/10 border border-[#00FF00]/20">
                    <Icon className="w-4 h-4 text-[#00FF00]" />
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full text-xs bg-neutral-950 border border-neutral-800 text-neutral-300 hover:border-[#00FF00]/40 hover:text-white transition-colors"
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

      {/* Projects */}
      <section id="projects" className="scroll-mt-24 py-16 sm:py-20 border-t border-neutral-900">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-10 sm:mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00FF00] mb-2">
            Projects
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Featured Work
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {PROJECTS.map((project, idx) => (
            <motion.a
              key={project.title}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="group rounded-2xl border border-neutral-800 bg-[#080808]/90 p-6 hover:border-[#00FF00]/60 hover:shadow-[0_0_28px_rgba(0,255,0,0.09)] transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-neutral-400 mb-3">
                  <span className="text-[#00FF00] font-medium">
                    {project.category}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-[#00FF00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 group-hover:text-[#00FF00] transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                  {project.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-900">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-xs bg-neutral-950 border border-neutral-800 text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="scroll-mt-24 py-16 sm:py-20 border-t border-neutral-900">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="mb-10 sm:mb-12"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#00FF00] mb-2">
            Experience
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Career Timeline
          </h2>
        </motion.div>

        <div className="relative pl-6 sm:pl-8 border-l border-neutral-800 space-y-6">
          {EXPERIENCE.map((item, idx) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative rounded-2xl border border-neutral-800 bg-[#080808]/90 p-5 sm:p-6 hover:border-[#00FF00]/50 transition-colors"
            >
              {/* Timeline Dot */}
              <span className="absolute -left-[31px] sm:-left-[39px] top-7 w-3 h-3 rounded-full bg-[#000000] border-2 border-[#00FF00] shadow-[0_0_8px_#00FF00]" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="w-4 h-4 text-[#00FF00] shrink-0" />
                  <h3 className="font-semibold text-white text-sm sm:text-base">
                    {item.role}
                  </h3>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-neutral-950 border border-neutral-800 text-[#00FF00] w-fit">
                  {item.period}
                </span>
              </div>
              <p className="text-sm text-neutral-300 font-medium mb-2">
                {item.company}
              </p>
              <p className="text-sm text-neutral-400 leading-relaxed">
                {item.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-24 py-16 sm:py-20 border-t border-neutral-900">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
          className="relative overflow-hidden rounded-3xl border border-neutral-800 bg-[#080808] p-7 sm:p-10 md:p-14 text-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full bg-[#00FF00]/10 blur-[80px]"
          />

          <p className="text-xs font-semibold uppercase tracking-widest text-[#00FF00] mb-3">
            Contact
          </p>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight mb-4">
            Let&apos;s build something scalable
          </h2>
          <p className="text-neutral-400 max-w-xl mx-auto mb-8 text-sm sm:text-base">
            Open to full-stack web engineering, RESTful APIs, and cross-platform
            mobile development collaborations.
          </p>

          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="mailto:contact@m4rkbello.dev"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#00FF00] text-black font-semibold text-sm hover:shadow-[0_0_24px_rgba(0,255,0,0.45)] transition-shadow"
            >
              <Mail className="w-4 h-4" />
              Send an Email
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              href="https://github.com/m4rkbello"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#111111] border border-neutral-800 text-sm font-medium text-white hover:border-[#00FF00] hover:text-[#00FF00] transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
              github.com/m4rkbello
            </motion.a>
          </div>
        </motion.div>
      </section>
    </Layout>
  );
}