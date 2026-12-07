import React, { useEffect, useState } from 'react';
import {
  Mail,
  FileDown,
  ExternalLink,
  Check,
  Copy,
  ArrowUpRight,
  Sun,
  Moon,
  Eye
} from 'lucide-react';
import {
  PROFILE,
  HOW_I_WORK,
  PROJECTS,
  STACK_ROWS,
  EXPERIENCE,
} from './data/portfolioData';


function GithubMark({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14 0 1.55-.01 2.79-.01 3.17 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinMark({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M4.98 3.5a2.48 2.48 0 1 1 0 4.96 2.48 2.48 0 0 1 0-4.96ZM2.75 9.75h4.46V21.5H2.75V9.75Zm7.25 0h4.27v1.61h.06c.59-1.12 2.05-2.31 4.22-2.31 4.51 0 5.35 2.97 5.35 6.83v5.62h-4.46v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.91 1.3-1.91 2.63v5.07H10V9.75Z" />
    </svg>
  );
}

function getInitialTheme() {
  try {
    const saved = localStorage.getItem('rb-theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme);
  const [copied, setCopied] = useState(false);
  const [photoReady, setPhotoReady] = useState(Boolean(PROFILE.photoUrl));
  const [visitCount, setVisitCount] = useState(null);

  useEffect(() => {
    const namespace = 'rb-batiancila-portfolio';
    const key = 'home-visits';
    const sessionFlag = 'rb_portfolio_counted';

    const alreadyCounted = sessionStorage.getItem(sessionFlag) === '1';
    const endpoint = alreadyCounted
      ? `https://api.counterapi.dev/v1/${namespace}/${key}`
      : `https://api.counterapi.dev/v1/${namespace}/${key}/up`;

    fetch(endpoint)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.count === 'number') {
          setVisitCount(data.count);
          if (!alreadyCounted) {
            sessionStorage.setItem(sessionFlag, '1');
          }
        }
      })
      .catch(() => {
        // Silent fail kapag offline o blocked ng browser extension
      });
  }, []);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('rb-theme', theme);
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [theme]);

  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 selection:bg-amber-400/25 selection:text-amber-950 dark:bg-[#090b10] dark:text-zinc-100 dark:selection:bg-amber-400/20 dark:selection:text-amber-200">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/85 backdrop-blur-md dark:border-white/[0.07] dark:bg-[#090b10]/85">
        <div className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="font-mono text-sm font-medium tracking-tight text-zinc-900 transition hover:text-amber-600 dark:text-zinc-100 dark:hover:text-amber-300"
          >
            rb.batiancila
          </a>

          <nav className="hidden items-center gap-7 font-mono text-xs text-zinc-600 dark:text-zinc-400 sm:flex">
            <a href="#work" className="transition hover:text-zinc-950 dark:hover:text-zinc-100">work</a>
            <a href="#approach" className="transition hover:text-zinc-950 dark:hover:text-zinc-100">approach</a>
            <a href="#experience" className="transition hover:text-zinc-950 dark:hover:text-zinc-100">experience</a>
            <a href="#contact" className="transition hover:text-zinc-950 dark:hover:text-zinc-100">contact</a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-zinc-200 bg-zinc-50 text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-white/20 dark:hover:text-white"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-amber-300" />
              ) : (
                <Moon className="h-4 w-4 text-zinc-700" />
              )}
            </button>

            <a
              href={PROFILE.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 rounded-md border border-amber-500/35 bg-amber-500/10 px-3 py-1.5 font-mono text-xs text-amber-800 transition hover:border-amber-500/60 hover:bg-amber-500/15 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-300"
            >
              <FileDown className="h-3.5 w-3.5" />
              <span>cv.pdf</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6">
        {/* Hero */}
        <section className="border-b border-zinc-200/80 py-16 dark:border-white/[0.07] sm:py-24">
          <div className="flex flex-col-reverse items-start justify-between gap-8 md:flex-row md:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-xs text-amber-700 dark:text-amber-400/90">
                {PROFILE.role} — {PROFILE.location}
              </p>

              <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white sm:text-[2.75rem] sm:leading-[1.14]">
                {PROFILE.heroLead}
              </h1>

              <p className="mt-5 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
                {PROFILE.heroSub}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-1.5 rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400 dark:bg-amber-400 dark:hover:bg-amber-300"
                >
                  <span>See work</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3.5 py-2 text-sm text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-white/10 dark:bg-transparent dark:text-zinc-300 dark:hover:border-white/25 dark:hover:bg-transparent dark:hover:text-white"
                >
                  <GithubMark className="h-4 w-4" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-white px-3.5 py-2 text-sm text-zinc-700 transition hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-white/10 dark:bg-transparent dark:text-zinc-300 dark:hover:border-white/25 dark:hover:bg-transparent dark:hover:text-white"
                >
                  <LinkedinMark className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Optional Portrait (only renders if public/profile.jpg exists) */}
            {photoReady && PROFILE.photoUrl && (
              <div className="shrink-0">
                <div className="h-28 w-28 overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 dark:border-white/15 dark:bg-zinc-900 sm:h-32 sm:w-32">
                  <img
                    src={PROFILE.photoUrl}
                    alt={PROFILE.name}
                    onError={() => setPhotoReady(false)}
                    className="h-full w-full object-cover grayscale contrast-110 transition duration-500 hover:grayscale-0"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Quiet "Now" strip */}
          <div className="mt-12 border-t border-zinc-200/70 pt-5 dark:border-white/[0.06]">
            <ul className="grid gap-2 font-mono text-xs text-zinc-600 dark:text-zinc-400 sm:grid-cols-3 sm:gap-4">
              {PROFILE.currently.map((line) => (
                <li key={line} className="truncate">
                  <span className="mr-2 text-amber-600 dark:text-amber-400">&gt;</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Selected Work (Asymmetric Lead + List) */} 
        <section id="work" className="reveal border-b border-zinc-200/80 py-16 dark:border-white/[0.07]">
          <div className="flex items-baseline justify-between">
            <h2 className="font-mono text-xs uppercase tracking-widest text-amber-700 dark:text-amber-400">
              Selected Work
            </h2>
            <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
              0{PROJECTS.length}
            </span>
          </div>

          <div className="mt-8 divide-y divide-zinc-200/80 border-y border-zinc-200/80 dark:divide-white/[0.07] dark:border-white/[0.07]">
            {PROJECTS.map((project) => (
              <article key={project.id} className="group py-7 transition-colors">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-lg font-semibold text-zinc-950 transition group-hover:text-amber-700 dark:text-white dark:group-hover:text-amber-300">
                      {project.name}
                    </h3>
                    <span className="rounded border border-zinc-200 bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600 dark:border-white/10 dark:bg-zinc-900 dark:text-zinc-400">
                      {project.tag}
                    </span>
                  </div>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-amber-700 hover:underline dark:text-amber-300"
                    >
                      <span>live demo</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {project.summary}
                </p>

                <p className="mt-2 text-xs text-zinc-500">{project.note}</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs text-zinc-600 before:mr-1.5 before:text-zinc-400 before:content-['#'] dark:text-zinc-400 dark:before:text-zinc-600"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <p className="mt-4 font-mono text-xs text-zinc-500">
            <span className="mr-2 text-amber-600 dark:text-amber-400">*</span>
            Something else is currently being built in my free time — will add a public link once ready.
          </p>
        </section>

        {/* How I Work + Stack */}
        <section id="approach" className="reveal border-b border-zinc-200/80 py-16 dark:border-white/[0.07]">
          <h2 className="font-mono text-xs uppercase tracking-widest text-amber-700 dark:text-amber-400">
            How I Work
          </h2>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {HOW_I_WORK.map((item) => (
              <div key={item.code} className="space-y-2.5">
                <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">{item.code}</span>
                <h3 className="text-base font-semibold text-zinc-950 dark:text-white">{item.title}</h3>
                <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{item.detail}</p>
              </div>
            ))}
          </div>

          {/* Compact Stack Table */}
          <div className="mt-14 border-t border-zinc-200/80 pt-8 dark:border-white/[0.07]">
            <dl className="divide-y divide-zinc-200/70 dark:divide-white/[0.06]">
              {STACK_ROWS.map((row) => (
                <div
                  key={row.area}
                  className="grid gap-1.5 py-3.5 sm:grid-cols-[160px_1fr] sm:gap-6"
                >
                  <dt className="font-mono text-xs text-zinc-500 dark:text-zinc-400">{row.area}</dt>
                  <dd className="text-sm text-zinc-800 dark:text-zinc-200">{row.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="reveal border-b border-zinc-200/80 py-16 dark:border-white/[0.07]">
          <h2 className="font-mono text-xs uppercase tracking-widest text-amber-700 dark:text-amber-400">
            Experience
          </h2>

          <div className="mt-8 space-y-10">
            {EXPERIENCE.map((job) => (
              <div
                key={`${job.org}-${job.period}`}
                className="grid gap-2 sm:grid-cols-[150px_1fr] sm:gap-6"
              >
                <div className="pt-0.5 font-mono text-xs text-zinc-500">{job.period}</div>
                <div>
                  <h3 className="text-base font-semibold text-zinc-950 dark:text-white">
                    {job.role}{' '}
                    <span className="font-normal text-zinc-600 dark:text-zinc-400">· {job.org}</span>
                  </h3>
                  <p className="font-mono text-[11px] text-zinc-500">{job.place}</p>

                  <ul className="mt-3 space-y-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                    {job.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-600 dark:bg-amber-400/80" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <footer id="contact" className="reveal py-16">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">
                Let’s build something solid.
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                Open to full-stack web, .NET, and software engineering roles.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 rounded-md border border-zinc-200 bg-zinc-50 px-3.5 py-2 text-sm text-zinc-800 transition hover:border-zinc-300 hover:bg-zinc-100 dark:border-white/10 dark:bg-zinc-900/80 dark:text-zinc-200 dark:hover:border-white/25 dark:hover:text-white"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-zinc-500 dark:text-zinc-400" />
                    <span>Copy email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 text-sm font-semibold text-zinc-950 transition hover:bg-amber-400 dark:bg-amber-400 dark:hover:bg-amber-300"
              >
                <Mail className="h-4 w-4" />
                <span>Email RB</span>
              </a>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-2 border-t border-zinc-200/70 pt-6 font-mono text-xs text-zinc-500 dark:border-white/[0.06] sm:flex-row">
           <div className="flex items-center gap-4">
            <span>© {new Date().getFullYear()} {PROFILE.name}</span>
            {visitCount !== null && (
              <span className="inline-flex items-center gap-1.5 text-zinc-400 dark:text-zinc-500">
                <Eye className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400/80" />
                <span>{visitCount.toLocaleString()} views</span>
              </span>
            )}
          </div>

            <div className="flex gap-5">
              <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="hover:text-zinc-800 dark:hover:text-zinc-300">
                github
              </a>
              <a href={PROFILE.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-zinc-800 dark:hover:text-zinc-300">
                linkedin
              </a>
              <a href={PROFILE.resumeUrl} download className="hover:text-zinc-800 dark:hover:text-zinc-300">
                resume
              </a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}