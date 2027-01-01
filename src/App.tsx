import { useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Code2,
  ExternalLink,
  Gamepad2,
  Github,
  GraduationCap,
  Keyboard,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  MessageCircle,
  Package,
  Palette,
  PenTool,
  Smartphone,
  Sparkles,
  Store,
  X,
} from "lucide-react";

const links = {
  github: "https://github.com/iir20",
  linkedin: "https://www.linkedin.com/in/ismail-ibna-ratul/",
  stranger: "https://two-stranger-link.iibnaratul.workers.dev/",
  email: "mailto:im.ismail.ibna.ratul@gmail.com",
};

const skills = [
  {
    title: "Graphic Design",
    icon: Palette,
    items: ["Adobe Illustrator", "Adobe Photoshop", "Logo Design", "Brand Identity"],
  },
  {
    title: "Packaging & Social",
    icon: Package,
    items: ["Product Packaging", "Label Design", "Social Media Design", "Campaign Visuals"],
  },
  {
    title: "Digital Products",
    icon: Smartphone,
    items: ["Web/App Projects", "UI Design", "AI Tools", "Creative Problem Solving"],
  },
];

const projects = [
  {
    title: "KothaKey",
    category: "Android · Offline AI",
    status: "In development",
    icon: Keyboard,
    description:
      "An offline Bangla voice keyboard concept using Telegram TinyASR, designed for Bangla, Banglish and everyday phone typing without sending voice to the cloud.",
    tags: ["Kotlin", "TinyASR", "Bangla", "Accessibility"],
    href: links.github,
    cta: "GitHub profile",
  },
  {
    title: "STRANGER//LINK",
    category: "Web App · Anonymous Chat",
    status: "Live prototype",
    icon: MessageCircle,
    description:
      "An account-free anonymous chat experience with matchmaking and a lightweight social layer, built around quick entry and privacy-conscious interaction.",
    tags: ["WebSocket", "WebRTC", "PWA", "Bangla UI"],
    href: links.stranger,
    cta: "Open live site",
  },
  {
    title: "AMAR DOKAN POS",
    category: "Business Software",
    status: "Project",
    icon: Store,
    description:
      "A point-of-sale system concept for small Bangladeshi shops, covering sales, inventory, dues and daily business records in a phone-friendly workflow.",
    tags: ["POS", "Inventory", "Bangla", "Small Business"],
    href: links.github,
    cta: "GitHub profile",
  },
  {
    title: "Browser Games & Prototypes",
    category: "Interactive Experiments",
    status: "Ongoing",
    icon: Gamepad2,
    description:
      "Playful browser experiments including a Buriganga boat race, gesture-based music ideas and phone-customisation prototypes.",
    tags: ["Canvas", "WebGL", "Game UI", "Prototyping"],
    href: links.github,
    cta: "Explore GitHub",
  },
];

const designServices = [
  {
    title: "Product Packaging",
    icon: Package,
    text: "Box, label and pouch layouts with clear hierarchy, readable Bangla/English text and print-ready thinking.",
  },
  {
    title: "Branding & Logo",
    icon: PenTool,
    text: "Simple identity systems, logo concepts, colour direction and social-ready brand visuals.",
  },
  {
    title: "Social Media Design",
    icon: Megaphone,
    text: "Facebook, Instagram and LinkedIn visuals designed for small businesses, pages and personal brands.",
  },
  {
    title: "Digital Product UI",
    icon: Layers,
    text: "Mobile-first interfaces for apps, dashboards, keyboards, games and practical local tools.",
  },
];

const timeline = [
  {
    period: "2025 — Present",
    title: "BSc Pass/Degree Student",
    place: "Savar Government College",
    text: "Studying Botany, Psychology and Zoology. Expected passing year: 2028.",
    icon: GraduationCap,
  },
  {
    period: "Dec 2024 — Mar 2025",
    title: "Sales Executive",
    place: "PRAN-RFL Group",
    text: "Customer communication, market understanding and relationship-management experience.",
    icon: Briefcase,
  },
  {
    period: "2022",
    title: "Graphic Design Training",
    place: "Royal Computer and Training Centre",
    text: "Completed a six-month graphic design course and learned Adobe Illustrator and Adobe Photoshop.",
    icon: Palette,
  },
  {
    period: "2024 · 2021",
    title: "HSC & SSC",
    place: "Collegex School & College · Nishcintopur Dewan Idris High School",
    text: "HSC Science GPA 3.67 and SSC Science GPA 3.33, Dhaka Board.",
    icon: GraduationCap,
  },
];

type Repo = {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  pushed_at: string;
  fork: boolean;
};

const fallbackRepos: Repo[] = [
  {
    id: 1,
    name: "iir-personal-portfolio-",
    description: "Personal portfolio website built with React, Vite and Tailwind CSS.",
    html_url: "https://github.com/iir20/iir-personal-portfolio-",
    language: "TypeScript",
    pushed_at: "2027-01-02T00:00:00Z",
    fork: false,
  },
  {
    id: 2,
    name: "amar-dokan-pos-system",
    description: "Point-of-sale system for small shops.",
    html_url: "https://github.com/iir20/amar-dokan-pos-system",
    language: "TypeScript",
    pushed_at: "2026-10-29T00:00:00Z",
    fork: false,
  },
];

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-300">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {text ? <p className="mt-4 leading-7 text-slate-300">{text}</p> : null}
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [repos, setRepos] = useState<Repo[]>(fallbackRepos);
  const [repoState, setRepoState] = useState<"loading" | "live" | "fallback">("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.github.com/users/iir20/repos?sort=updated&per_page=12", {
      signal: controller.signal,
      headers: { Accept: "application/vnd.github+json" },
    })
      .then((response) => {
        if (!response.ok) throw new Error("GitHub request failed");
        return response.json() as Promise<Repo[]>;
      })
      .then((data) => {
        const visible = data.filter((repo) => !repo.fork).slice(0, 6);
        if (visible.length) {
          setRepos(visible);
          setRepoState("live");
        } else {
          setRepoState("fallback");
        }
      })
      .catch(() => setRepoState("fallback"));
    return () => controller.abort();
  }, []);

  const year = useMemo(() => new Date().getFullYear(), []);
  const nav = [
    ["Work", "#work"],
    ["Design", "#design"],
    ["Skills", "#skills"],
    ["Journey", "#journey"],
    ["GitHub", "#github"],
    ["Contact", "#contact"],
  ] as const;

  return (
    <div className="min-h-screen bg-[#050816] text-slate-100">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-cyan-300 focus:px-4 focus:py-2 focus:font-bold focus:text-slate-950"
      >
        Skip to content
      </a>

      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#050816]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Ismail Ibna Ratul home">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cyan-300 font-black text-slate-950">IR</span>
            <span className="leading-tight">
              <span className="block font-bold text-white">Ismail Ibna Ratul</span>
              <span className="block text-xs text-slate-400">Graphic Designer & Digital Product Builder</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-medium text-slate-300 lg:flex" aria-label="Primary">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="transition hover:text-cyan-300">
                {label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={links.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hidden rounded-full bg-white px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-cyan-200 sm:inline-flex"
            >
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white lg:hidden"
              aria-expanded={menuOpen}
              aria-label="Toggle navigation"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {menuOpen ? (
          <nav className="border-t border-white/10 px-4 py-3 lg:hidden" aria-label="Mobile">
            <div className="grid gap-1">
              {nav.map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-2.5 font-medium text-slate-200 hover:bg-white/10"
                >
                  {label}
                </a>
              ))}
            </div>
          </nav>
        ) : null}
      </header>

      <main id="main">
        <section id="top" className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pb-28 lg:pt-40">
          <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1.5 text-sm font-semibold text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                Open to graphic, packaging & digital design opportunities
              </div>
              <h1 className="mt-6 max-w-4xl text-5xl font-black leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Design that helps local ideas look ready for the real world.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                I’m Ismail Ibna Ratul, a graphic designer and digital product builder from Savar, Bangladesh. I work with
                Adobe Illustrator and Photoshop across branding, product packaging, social media design and practical
                web/app projects.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 font-bold text-slate-950 transition hover:bg-cyan-200"
                >
                  View selected work <ArrowUpRight size={18} />
                </a>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-bold text-white transition hover:border-cyan-300 hover:text-cyan-200"
                >
                  <Linkedin size={18} /> Connect on LinkedIn
                </a>
                <a
                  href={links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-bold text-white transition hover:border-cyan-300 hover:text-cyan-200"
                >
                  <Github size={18} /> GitHub
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={16} className="text-cyan-300" /> Savar, Dhaka, Bangladesh
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles size={16} className="text-cyan-300" /> Illustrator · Photoshop · AI Tools
                </span>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-cyan-950/40 backdrop-blur">
                <div className="rounded-[1.5rem] bg-gradient-to-br from-cyan-300 via-sky-500 to-violet-600 p-6 text-slate-950">
                  <p className="text-sm font-bold uppercase tracking-[0.24em]">Portfolio focus</p>
                  <p className="mt-8 text-5xl font-black leading-none">IR</p>
                  <p className="mt-4 max-w-sm text-xl font-bold leading-snug">
                    Branding · Packaging · Social Design · Digital Products
                  </p>
                </div>
                <div className="grid gap-3 pt-5 sm:grid-cols-3">
                  {["Illustrator", "Photoshop", "Packaging"].map((item) => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-slate-950/50 px-4 py-3 text-center font-bold text-white">
                      {item}
                    </div>
                  ))}
                </div>
                <p className="mt-5 flex gap-2 text-sm leading-6 text-slate-300">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-emerald-300" size={18} />
                  Concept and sample design work is labelled honestly. Project status is shown without invented results.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Selected work"
              title="Projects with a practical local angle"
              text="A mix of design, Android, web and small-business product ideas. Each card states its real status instead of pretending every prototype is a finished commercial product."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {projects.map((project) => {
                const Icon = project.icon;
                return (
                  <article
                    key={project.title}
                    className="group rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6 transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-white/[0.07]"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-cyan-300/15 text-cyan-200">
                        <Icon size={24} />
                      </span>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-bold text-slate-300">
                        {project.status}
                      </span>
                    </div>
                    <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-cyan-300">{project.category}</p>
                    <h3 className="mt-2 text-2xl font-bold text-white">{project.title}</h3>
                    <p className="mt-3 leading-7 text-slate-300">{project.description}</p>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="rounded-full bg-white/[0.07] px-3 py-1 text-xs font-semibold text-slate-200">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 font-bold text-cyan-200 transition group-hover:text-cyan-100"
                    >
                      {project.cta} <ExternalLink size={16} />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="design" className="scroll-mt-24 bg-white/[0.035] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Design services"
              title="What I can help a brand or shop create"
              text="The design direction is simple: clear hierarchy, readable text, strong colour and files that are useful beyond a pretty preview."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {designServices.map((service) => {
                const Icon = service.icon;
                return (
                  <article key={service.title} className="rounded-[1.5rem] border border-white/10 bg-[#070b1d] p-6">
                    <Icon className="text-cyan-300" size={28} />
                    <h3 className="mt-5 text-xl font-bold text-white">{service.title}</h3>
                    <p className="mt-3 leading-7 text-slate-300">{service.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Skills" title="Tools and strengths" />
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {skills.map((group) => {
                const Icon = group.icon;
                return (
                  <article key={group.title} className="rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-6">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-violet-400/15 text-violet-200">
                        <Icon size={22} />
                      </span>
                      <h3 className="text-xl font-bold text-white">{group.title}</h3>
                    </div>
                    <ul className="mt-5 space-y-3">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-slate-200">
                          <CheckCircle2 size={17} className="text-emerald-300" /> {item}
                        </li>
                      ))}
                    </ul>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="journey" className="scroll-mt-24 bg-white/[0.035] px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Journey" title="Education, training and experience" />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {timeline.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={`${item.period}-${item.title}`} className="rounded-[1.5rem] border border-white/10 bg-[#070b1d] p-6">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-sm font-bold text-cyan-300">{item.period}</span>
                      <Icon className="text-slate-400" size={22} />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-white">{item.title}</h3>
                    <p className="mt-1 font-semibold text-slate-300">{item.place}</p>
                    <p className="mt-3 leading-7 text-slate-400">{item.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="github" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="GitHub"
                title="Recently updated repositories"
                text={
                  repoState === "live"
                    ? "Loaded from the public GitHub API. No private data or backend is required."
                    : "Showing a small fallback list if GitHub is temporarily unavailable."
                }
              />
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 font-bold text-white hover:border-cyan-300 hover:text-cyan-200"
              >
                <Github size={18} /> @iir20
              </a>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-6 transition hover:-translate-y-1 hover:border-cyan-300/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <Code2 className="text-cyan-300" size={24} />
                    <ExternalLink className="text-slate-500" size={17} />
                  </div>
                  <h3 className="mt-5 break-words text-lg font-bold text-white">{repo.name}</h3>
                  <p className="mt-2 line-clamp-3 min-h-12 leading-6 text-slate-400">
                    {repo.description || "Public project repository."}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold text-slate-300">
                    {repo.language ? <span className="rounded-full bg-white/[0.07] px-3 py-1">{repo.language}</span> : null}
                    <span className="rounded-full bg-white/[0.07] px-3 py-1">
                      Updated {new Date(repo.pushed_at).toLocaleDateString("en-GB")}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 px-4 pb-24 pt-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-cyan-300/20 bg-gradient-to-br from-cyan-300/15 via-white/[0.05] to-violet-500/15 p-6 sm:p-10 lg:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-cyan-200">Contact</p>
            <h2 className="mt-3 max-w-3xl text-3xl font-black tracking-tight text-white sm:text-5xl">
              Have a design role, packaging project or digital product idea?
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-300">
              The fastest way to reach me is LinkedIn. You can also review my code and experiments on GitHub.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-bold text-slate-950 hover:bg-cyan-200"
              >
                <Linkedin size={18} /> Message on LinkedIn
              </a>
              <a
                href={links.email}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 font-bold text-white hover:border-cyan-300 hover:text-cyan-200"
              >
                <Mail size={18} /> Email
              </a>
              <a
                href={links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-3 font-bold text-white hover:border-cyan-300 hover:text-cyan-200"
              >
                <Github size={18} /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-slate-400">
          <p>© {year} Ismail Ibna Ratul. Built with React, Vite and Tailwind CSS.</p>
          <div className="flex gap-5">
            <a href={links.linkedin} target="_blank" rel="noreferrer" className="hover:text-cyan-300">
              LinkedIn
            </a>
            <a href={links.github} target="_blank" rel="noreferrer" className="hover:text-cyan-300">
              GitHub
            </a>
            <a href="#top" className="hover:text-cyan-300">
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
