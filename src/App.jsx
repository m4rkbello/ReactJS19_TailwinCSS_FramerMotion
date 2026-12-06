import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight, Bot, Brain, Briefcase, CircuitBoard, Code2, Database,
  LayoutTemplate, Mail, Music, Plug, Server, ShieldCheck, Terminal, Workflow,
} from 'lucide-react';
import Layout from './components/Layout';
import SystemIdentity from './components/SystemIdentity';
import { GithubIcon } from './components/Icons';
import {
  GITHUB, EMAIL, TYPING_LINES, FOCUS_BADGES, PROFILE, AI_CARDS, HARDWARE_CARDS,
  HARDWARE_FOCUS, STACK_CARDS, PROJECTS, EXPERIENCE, GH_IMAGES, DIRECTION,
} from './data/content';
import { PROJECT_IMAGES } from './data/projectImages';

const ICONS = {
  bot: Bot, plug: Plug, workflow: Workflow, brain: Brain, chip: CircuitBoard,
  code: Code2, layout: LayoutTemplate, server: Server, database: Database,
  shield: ShieldCheck, music: Music,
};

const EASE = [0.22, 1, 0.36, 1];
const viewport = { once: true, amount: 'some' };

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};
const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

/* ---------- small building blocks ---------- */

function Section({ id, eyebrow, title, intro, children }) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-20 border-t border-neutral-900 first:border-t-0">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={fadeUp}
        className="mb-10 sm:mb-12 max-w-2xl"
      >
        <p className="text-xs font-semibold uppercase tracking-widest text-[#00FF00] mb-2">{eyebrow}</p>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
        {intro && <p className="mt-3 text-sm sm:text-base text-neutral-400 leading-relaxed">{intro}</p>}
      </motion.div>
      {children}
    </section>
  );
}

// Grid whose children stagger in as it scrolls into view
function Grid({ className = '', children }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      variants={stagger}
      className={`grid gap-5 sm:gap-6 ${className}`}
    >
      {children}
    </motion.div>
  );
}

function Chip({ children }) {
  return (
    <span className="px-3 py-1 rounded-full text-xs bg-neutral-950 border border-neutral-800 text-neutral-300 hover:border-[#00FF00]/40 hover:text-white transition-colors">
      {children}
    </span>
  );
}

function Card({ icon, title, blurb, chips, focus, note }) {
  const Icon = ICONS[icon];

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      onMouseMove={onMove}
      className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-[#080808]/90 p-6 hover:border-[#00FF00]/60 hover:shadow-[0_0_24px_rgba(0,255,0,0.08)] transition-[border-color,box-shadow] flex flex-col gap-4"
    >
      {/* mouse-following green light inside the card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(300px circle at var(--mx, 50%) var(--my, 50%), rgba(0,255,0,0.12), transparent 60%)',
        }}
      />

      <div className="relative flex items-start justify-between gap-4">
        <h3 className="font-semibold text-white">{title}</h3>
        {Icon && (
          <div className="p-2 rounded-lg bg-[#00FF00]/10 border border-[#00FF00]/20 shrink-0">
            <Icon className="w-4 h-4 text-[#00FF00]" />
          </div>
        )}
      </div>

      {blurb && <p className="relative text-sm text-neutral-400 leading-relaxed">{blurb}</p>}

      {chips && (
        <div className="relative flex flex-wrap gap-2">
          {chips.map((c) => <Chip key={c}>{c}</Chip>)}
        </div>
      )}

      {focus && (
        <div className="relative">
          <FocusList items={focus} />
        </div>
      )}

      {note && (
        <p className="relative text-xs text-neutral-500 italic border-l-2 border-[#00FF00]/40 pl-3">
          {note}
        </p>
      )}
    </motion.div>
  );
}

function FocusList({ items }) {
  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 pt-4 border-t border-neutral-900">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-neutral-400">
          <span className="mt-2 w-1 h-1 rounded-full bg-[#00FF00] shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Typewriter({ lines }) {
  const reduce = useReducedMotion();
  const [text, setText] = useState(lines[0]);

  useEffect(() => {
    if (reduce) { setText(lines[0]); return; }
    let i = 0, j = 0, deleting = false, t;
    const tick = () => {
      const line = lines[i];
      j += deleting ? -1 : 1;
      setText(line.slice(0, j));
      let delay = deleting ? 25 : 55;
      if (!deleting && j === line.length) { deleting = true; delay = 1400; }
      else if (deleting && j === 0) { deleting = false; i = (i + 1) % lines.length; delay = 300; }
      t = setTimeout(tick, delay);
    };
    setText('');
    t = setTimeout(tick, 400);
    return () => clearTimeout(t);
  }, [lines, reduce]);

  return (
    <p className="font-mono text-sm sm:text-base text-[#00FF00] min-h-[1.5em]" aria-label={lines.join(' ')}>
      <span aria-hidden="true">{text}<span className="animate-pulse">▍</span></span>
    </p>
  );
}

function GhImage({ src, alt, className = '' }) {
  return (
    <motion.img
      variants={fadeUp}
      src={src}
      alt={alt}
      loading="lazy"
      className={`w-full h-auto rounded-xl ${className}`}
    />
  );
}

/* ---------- page ---------- */

export default function App() {
  return (
    <Layout>
      {/* About / Hero */}
      <section
        id="about"
        className="scroll-mt-24 py-16 sm:py-24 lg:py-28 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={stagger}
          className="lg:col-span-7 space-y-6"
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-950/90 border border-neutral-800 text-xs text-neutral-300"
          >
            <span className="w-2 h-2 rounded-full bg-[#00FF00] animate-pulse shadow-[0_0_8px_#00FF00]" />
            Available for scalable web &amp; AI projects
          </motion.div>

          <motion.div variants={fadeUp} className="space-y-3">
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.08]">
              M4RK<span className="text-[#00FF00]">BELLO</span>
            </h1>
            <p className="text-lg sm:text-2xl text-neutral-300 font-medium">
              Software Engineer · Aspiring AI Systems Engineer
            </p>
          </motion.div>

          <motion.div variants={fadeUp}><Typewriter lines={TYPING_LINES} /></motion.div>

          <motion.p variants={fadeUp} className="text-sm sm:text-base text-neutral-400 leading-relaxed max-w-2xl">
            Building intelligent systems and connecting AI with the real world. A software engineer
            moving into AI systems engineering: Model Context Protocol, autonomous agents, agentic
            workflows, machine learning, and intelligent hardware, combined into practical solutions
            for real-world problems.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-2">
            {FOCUS_BADGES.map((b) => <Chip key={b}>{b}</Chip>)}
          </motion.div>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-3 sm:gap-4 pt-2">
            <motion.a
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              href="#projects"
              className="px-6 py-3 rounded-full bg-[#00FF00] text-black font-semibold text-sm hover:shadow-[0_0_24px_rgba(0,255,0,0.45)] transition-shadow"
            >
              View Projects
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              href={GITHUB} target="_blank" rel="noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-neutral-900 border border-neutral-800 text-sm font-medium text-white hover:border-[#00FF00] hover:text-[#00FF00] transition-colors"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
          className="lg:col-span-5"
        >
          <div className="rounded-3xl border border-neutral-800 bg-[#080808]/95 p-5 sm:p-6 shadow-[0_0_40px_rgba(0,255,0,0.06)]">
            <div className="flex items-center justify-between pb-4 mb-4 border-b border-neutral-800/80">
              <div className="flex items-center gap-2 text-xs font-mono text-[#00FF00]">
                <Terminal className="w-4 h-4" />
                <span>system.profile</span>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#00FF00]/10 text-[#00FF00] border border-[#00FF00]/30">
                ACTIVE
              </span>
            </div>
            <dl className="space-y-2">
              {PROFILE.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between gap-4 px-3 py-2 rounded-xl bg-neutral-950 border border-neutral-900"
                >
                  <dt className="text-xs text-neutral-500">{row.label}</dt>
                  <dd className="text-xs sm:text-[13px] font-medium text-white text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </motion.div>
      </section>

      <SystemIdentity />

      {/* AI */}
      <Section
        id="ai"
        eyebrow="Artificial Intelligence"
        title="AI, Agents & Machine Learning"
        intro="Exploring intelligent systems, autonomous agents, tool orchestration, and the models behind them."
      >
        <Grid className="grid-cols-1 lg:grid-cols-2">
          {AI_CARDS.map((c) => <Card key={c.title} {...c} />)}
        </Grid>
      </Section>

      {/* Hardware */}
      <Section
        id="hardware"
        eyebrow="AI Hardware & IoT"
        title="Robotics, Sensors & Edge AI"
        intro="Connecting intelligent software with physical devices, sensors, microcontrollers, and edge computing."
      >
        <Grid className="grid-cols-1 md:grid-cols-2">
          {HARDWARE_CARDS.map((c) => <Card key={c.title} {...c} />)}
          <motion.div
            variants={fadeUp}
            className="md:col-span-2 rounded-2xl border border-neutral-800 bg-[#080808]/90 p-6"
          >
            <h3 className="font-semibold text-white mb-4">Areas of exploration</h3>
            <FocusList items={HARDWARE_FOCUS} />
          </motion.div>
        </Grid>
      </Section>

      {/* Stack */}
      <Section
        id="stack"
        eyebrow="Stack"
        title="Web, Mobile, Data & Beyond"
        intro="The full-stack foundation, plus security research and creative tooling."
      >
        <Grid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {STACK_CARDS.map((c) => <Card key={c.title} {...c} />)}
        </Grid>
      </Section>

      {/* Projects + GitHub analytics */}
      <Section id="projects" eyebrow="Projects" title="Featured Work">
        <Grid className="grid-cols-1 md:grid-cols-2">
          {PROJECTS.map((p) => {
            const img = PROJECT_IMAGES[p.image];
            return (
              <motion.a
                key={p.title}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group overflow-hidden rounded-2xl border border-neutral-800 bg-[#080808]/90 hover:border-[#00FF00]/60 hover:shadow-[0_0_28px_rgba(0,255,0,0.09)] transition-[border-color,box-shadow] flex flex-col"
              >
                {/* Project screenshot */}
                <div className="relative aspect-video overflow-hidden bg-neutral-950 border-b border-neutral-900">
                  {img ? (
                    <img
                      src={img}
                      alt={`${p.title} screenshot`}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-mono text-xs text-neutral-600">
                      preview coming soon
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-3">
                      <span className="text-[#00FF00] font-medium">{p.category}</span>
                      <ArrowUpRight className="w-4 h-4 text-neutral-500 group-hover:text-[#00FF00] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-white mb-2 group-hover:text-[#00FF00] transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-sm text-neutral-400 leading-relaxed mb-6">{p.description}</p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-neutral-900">
                    {p.tags.map((t) => <Chip key={t}>{t}</Chip>)}
                  </div>
                </div>
              </motion.a>
            );
          })}
        </Grid>

        <motion.div
          initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp}
          className="mt-16 mb-6"
        >
          <h3 className="text-xl font-bold tracking-tight">GitHub Analytics</h3>
          <p className="text-sm text-neutral-500 mt-1">Live stats from github.com/m4rkbello</p>
        </motion.div>

        <Grid className="grid-cols-1 md:grid-cols-2 items-start">
          <GhImage src={GH_IMAGES.stats} alt="GitHub stats for m4rkbello" />
          <GhImage src={GH_IMAGES.streak} alt="GitHub contribution streak" />
          <GhImage src={GH_IMAGES.activity} alt="GitHub activity graph" className="md:col-span-2" />
          <GhImage src={GH_IMAGES.chart} alt="GitHub contribution chart" className="md:col-span-2 bg-neutral-950 p-3" />
          <GhImage src={GH_IMAGES.langs} alt="Top languages" className="md:max-w-md" />
        </Grid>
      </Section>

      {/* Experience */}
      <Section id="experience" eyebrow="Experience" title="Career Timeline">
        <div className="relative pl-6 sm:pl-8 border-l border-neutral-800 space-y-6">
          {EXPERIENCE.map((item, idx) => (
            <motion.div
              key={item.role}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={viewport}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="relative rounded-2xl border border-neutral-800 bg-[#080808]/90 p-5 sm:p-6 hover:border-[#00FF00]/50 transition-colors"
            >
              <span className="absolute -left-[31px] sm:-left-[39px] top-7 w-3 h-3 rounded-full bg-black border-2 border-[#00FF00] shadow-[0_0_8px_#00FF00]" />
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <Briefcase className="w-4 h-4 text-[#00FF00] shrink-0" />
                  <h3 className="font-semibold text-white text-sm sm:text-base">{item.role}</h3>
                </div>
                <span className="text-xs px-3 py-1 rounded-full bg-neutral-950 border border-neutral-800 text-[#00FF00] w-fit">
                  {item.period}
                </span>
              </div>
              <p className="text-sm text-neutral-300 font-medium mb-2">{item.company}</p>
              <p className="text-sm text-neutral-400 leading-relaxed">{item.summary}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Section
        id="contact"
        eyebrow="Current Direction"
        title="From software to intelligent systems"
      >
        <Grid className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {DIRECTION.map((d, i) => (
            <motion.div
              key={d.verb}
              variants={fadeUp}
              className="flex items-center gap-4 rounded-2xl border border-neutral-800 bg-[#080808]/90 p-5"
            >
              <span className="font-mono text-sm text-[#00FF00]">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <p className="text-xs text-neutral-500">{d.verb}</p>
                <p className="text-sm font-medium text-white">{d.target}</p>
              </div>
            </motion.div>
          ))}
        </Grid>

        <motion.div
          initial="hidden" whileInView="visible" viewport={viewport} variants={fadeUp}
          className="relative overflow-hidden mt-10 rounded-3xl border border-neutral-800 bg-[#080808] p-7 sm:p-10 md:p-14 text-center"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full bg-[#00FF00]/10 blur-[80px]"
          />
          <p className="relative text-sm text-neutral-400 max-w-xl mx-auto mb-6">
            Building intelligent systems that can reason, use tools, collaborate, learn from data,
            and interact with the physical world.
          </p>
          <blockquote className="relative text-xl sm:text-3xl font-bold tracking-tight text-white max-w-2xl mx-auto">
            &ldquo;You don&apos;t need to be perfect. You just need to be better than yesterday.&rdquo;
          </blockquote>
          <p className="relative mt-4 text-sm text-neutral-300">
            Full-Stack Software Engineer → Aspiring AI Engineer
          </p>
          <p className="relative mt-4 text-xs sm:text-sm text-neutral-500 max-w-xl mx-auto leading-relaxed">
            Expanding from full-stack engineering into AI engineering, AI automation, agentic
            workflows, MCP, machine learning, and AIoT.
          </p>
          <p className="relative mt-4 text-xs text-neutral-500">Mark 09:23 · Mark 11:24</p>

          <div className="relative z-10 mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <motion.a
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              href={EMAIL}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#00FF00] text-black font-semibold text-sm hover:shadow-[0_0_24px_rgba(0,255,0,0.45)] transition-shadow"
            >
              <Mail className="w-4 h-4" /> Send an Email
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
              href={GITHUB} target="_blank" rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-neutral-900 border border-neutral-800 text-sm font-medium text-white hover:border-[#00FF00] hover:text-[#00FF00] transition-colors"
            >
              <GithubIcon className="w-4 h-4" /> Explore my GitHub
            </motion.a>
          </div>
        </motion.div>
      </Section>
    </Layout>
  );
}