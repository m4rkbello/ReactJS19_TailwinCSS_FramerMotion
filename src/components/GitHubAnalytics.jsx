import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookMarked, GitFork, Star, Users } from 'lucide-react';

const USER = 'm4rkbello';
const API = 'https://api.github.com';
const CACHE_KEY = `gh-analytics-${USER}`;
const CACHE_MS = 30 * 60 * 1000; // 30 min, keeps us under GitHub's 60 requests/hour limit
const DAYS = 30;

async function getJSON(path) {
  const res = await fetch(`${API}${path}`, {
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  return res.json();
}

async function loadData() {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY));
    if (cached && Date.now() - cached.t < CACHE_MS) return cached.data;
  } catch {
    /* ignore cache problems */
  }

  const [user, repos, events] = await Promise.all([
    getJSON(`/users/${USER}`),
    getJSON(`/users/${USER}/repos?per_page=100&sort=pushed`),
    getJSON(`/users/${USER}/events/public?per_page=100`).catch(() => []),
  ]);

  const own = repos.filter((r) => !r.fork);
  const stars = own.reduce((sum, r) => sum + r.stargazers_count, 0);
  const forks = own.reduce((sum, r) => sum + r.forks_count, 0);

  // Top languages = how many of your repos use each language
  const counts = {};
  own.forEach((r) => {
    if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
  });
  const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
  const languages = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({ name, count, pct: Math.round((count / total) * 100) }));

  // Activity = pushed commits (and other events) per day, last 30 days
  const byDay = {};
  events.forEach((e) => {
    const key = new Date(e.created_at).toLocaleDateString('en-CA');
    const weight = e.type === 'PushEvent' ? e.payload?.size ?? 1 : 1;
    byDay[key] = (byDay[key] || 0) + weight;
  });
  const activity = Array.from({ length: DAYS }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (DAYS - 1 - i));
    const key = d.toLocaleDateString('en-CA');
    return { key, label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }), count: byDay[key] || 0 };
  });

  const data = {
    repos: user.public_repos,
    followers: user.followers,
    stars,
    forks,
    languages,
    activity,
  };
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), data }));
  } catch {
    /* ignore */
  }
  return data;
}

/* ---------- pieces ---------- */

const panel = 'rounded-2xl border border-neutral-800 bg-[#080808]/90 p-6';

function Skeleton({ className = '' }) {
  return <div className={`animate-pulse rounded-lg bg-neutral-900 ${className}`} />;
}

function StatsCard({ data }) {
  const rows = data && [
    { icon: BookMarked, label: 'Public repos', value: data.repos },
    { icon: Star, label: 'Stars earned', value: data.stars },
    { icon: GitFork, label: 'Forks', value: data.forks },
    { icon: Users, label: 'Followers', value: data.followers },
  ];
  return (
    <div className={panel}>
      <h4 className="font-mono text-sm text-[#00FF00] mb-4">GitHub Stats — {USER}</h4>
      <div className="space-y-2">
        {rows
          ? rows.map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-xl border border-neutral-900 bg-neutral-950 px-3 py-2.5"
              >
                <span className="flex items-center gap-2 text-sm text-neutral-400">
                  <Icon className="w-4 h-4 text-[#00FF00]" /> {label}
                </span>
                <span className="font-mono text-sm font-semibold text-white">{value}</span>
              </div>
            ))
          : Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-10" />)}
      </div>
    </div>
  );
}

function LanguagesCard({ data }) {
  return (
    <div className={panel}>
      <h4 className="font-mono text-sm text-[#00FF00] mb-4">Top Languages</h4>
      {data ? (
        data.languages.length ? (
          <div className="space-y-3">
            {data.languages.map((l, i) => (
              <div key={l.name}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-neutral-300">{l.name}</span>
                  <span className="font-mono text-neutral-500">{l.pct}%</span>
                </div>
                <div className="h-2 rounded-full bg-neutral-900 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${l.pct}%` }}
                    transition={{ duration: 0.8, delay: i * 0.08 }}
                    className="h-full rounded-full bg-[#00FF00] shadow-[0_0_8px_#00FF00]"
                    style={{ opacity: 1 - i * 0.12 }}
                  />
                </div>
              </div>
            ))}
            <p className="pt-1 text-[11px] text-neutral-600">Based on your public, non-fork repositories.</p>
          </div>
        ) : (
          <p className="text-sm text-neutral-500">No language data yet.</p>
        )
      ) : (
        <div className="space-y-3">
          {Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-6" />)}
        </div>
      )}
    </div>
  );
}

function ActivityCard({ data }) {
  const [hover, setHover] = useState(null);
  const W = 600;
  const H = 140;
  const bars = data?.activity ?? [];
  const max = Math.max(1, ...bars.map((d) => d.count));
  const slot = W / (bars.length || 1);
  const sum = bars.reduce((s, d) => s + d.count, 0);
  const active = hover != null ? bars[hover] : null;

  return (
    <div className={`${panel} md:col-span-2`}>
      <div className="flex items-center justify-between mb-4 gap-4">
        <h4 className="font-mono text-sm text-[#00FF00]">Activity — last {DAYS} days</h4>
        <span className="font-mono text-xs text-neutral-500">
          {active ? `${active.label}: ${active.count}` : data ? `${sum} contributions` : ''}
        </span>
      </div>
      {data ? (
        <svg viewBox={`0 0 ${W} ${H + 18}`} className="w-full h-auto" role="img" aria-label="Recent GitHub activity">
          {bars.map((d, i) => {
            const h = d.count ? Math.max(4, (d.count / max) * H) : 2;
            return (
              <g key={d.key} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
                <rect x={i * slot} y={0} width={slot} height={H} fill="transparent" />
                <rect
                  x={i * slot + 2}
                  y={H - h}
                  width={slot - 4}
                  height={h}
                  rx={2}
                  fill={d.count ? '#00FF00' : '#262626'}
                  opacity={hover === i ? 1 : d.count ? 0.75 : 1}
                />
              </g>
            );
          })}
          <text x={0} y={H + 14} fontSize="10" fill="#737373">{bars[0]?.label}</text>
          <text x={W} y={H + 14} fontSize="10" fill="#737373" textAnchor="end">{bars[bars.length - 1]?.label}</text>
        </svg>
      ) : (
        <Skeleton className="h-40" />
      )}
      <p className="mt-2 text-[11px] text-neutral-600">
        Built from your recent public events (GitHub only returns the latest ~90 days).
      </p>
    </div>
  );
}

/* ---------- main ---------- */

export default function GitHubAnalytics() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;
    loadData()
      .then((d) => alive && setData(d))
      .catch(() => alive && setError(true));
    return () => {
      alive = false;
    };
  }, []);

  if (error) {
    return (
      <div className={`${panel} text-sm text-neutral-400`}>
        GitHub stats couldn&apos;t load right now (the API may be rate-limiting). See them directly at{' '}
        <a
          href={`https://github.com/${USER}`}
          target="_blank"
          rel="noreferrer"
          className="text-[#00FF00] hover:underline"
        >
          github.com/{USER}
        </a>
        .
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 items-start">
      <StatsCard data={data} />
      <LanguagesCard data={data} />
      <ActivityCard data={data} />
    </div>
  );
}