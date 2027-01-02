import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { photos } from "./data/photos";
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

const gallery = [
  { src: photos.garden, title: "Garden light", note: "Plants, colour and everyday inspiration", className: "aspect-[4/3]" },
  { src: photos.river, title: "River evening", note: "Bangladesh sky, water and open space", className: "aspect-[3/4]" },
  { src: photos.rooftop, title: "Golden hour", note: "Rooftop light over the city", className: "aspect-square" },
  { src: photos.green, title: "Green portrait", note: "Calm, natural and confident", className: "aspect-square" },
  { src: photos.indoor, title: "Indoor mood", note: "Warm light and quiet focus", className: "aspect-[4/3]" },
  { src: photos.portrait, title: "Close portrait", note: "Personal, direct and unfiltered", className: "aspect-[3/4]" },
  { src: photos.shop, title: "Shop colours", note: "Everyday market colour and texture", className: "aspect-[3/4]" },
  { src: photos.alley, title: "Quiet alley", note: "Music, brick walls and a slower moment", className: "aspect-[3/4]" },
  { src: photos.sunrise, title: "City sunrise", note: "First light between the buildings", className: "aspect-[3/4]" },
  { src: photos.gardenSun, title: "Rooftop garden", note: "Sunlight, plants and city silhouettes", className: "aspect-[3/4]" },
  { src: photos.ghost, title: "GHOST//WORKER", note: "Local AI assistant experiment on Android", className: "aspect-[1/3]" },
  { src: photos.mono, title: "Monochrome", note: "Nothing Phone film-frame mood", className: "aspect-[3/4]" },
  { src: photos.topdown, title: "Top-down frame", note: "A playful wide-angle perspective", className: "aspect-[4/3]" },
  { src: photos.red, title: "Red light", note: "Warm colour and a relaxed portrait", className: "aspect-[4/3]" },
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
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof gallery)[number] | null>(null);
  const [mouse, setMouse] = useState({ x: 50, y: 20 });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.25 });
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, 70]);
  const heroRotate = useTransform(scrollYProgress, [0, 0.25], [0, -2]);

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
    ["Gallery", "#gallery"],
    ["GitHub", "#github"],
    ["Contact", "#contact"],
  ] as const;

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050816] text-slate-100" onMouseMove={(event) => setMouse({ x: (event.clientX / window.innerWidth) * 100, y: (event.clientY / window.innerHeight) * 100 })}>
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_15%_10%,rgba(34,211,238,0.16),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(168,85,247,0.16),transparent_34%),radial-gradient(circle_at_50%_85%,rgba(16,185,129,0.10),transparent_36%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />
      <motion.div className="fixed inset-x-0 top-0 z-[80] h-1 origin-left bg-gradient-to-r from-cyan-300 via-emerald-300 to-violet-400" style={{ scaleX: progress }} />
      <div className="pointer-events-none fixed inset-0 z-0 transition-[background] duration-300" style={{ background: `radial-gradient(520px circle at ${mouse.x}% ${mouse.y}%, rgba(34,211,238,0.13), transparent 42%)` }} />
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className="orb orb-three" />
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

      <main id="main" className="relative z-10">
        <section id="top" className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-8 lg:pb-28 lg:pt-40">
          <div className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-cyan-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -right-32 top-40 h-96 w-96 rounded-full bg-violet-600/20 blur-3xl" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1.5 text-sm font-semibold text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                Open to graphic, packaging & digital design opportunities
              </div>
              <h1 className="mt-6 max-w-4xl bg-gradient-to-br from-white via-cyan-100 to-violet-200 bg-clip-text text-5xl text-transparent font-black leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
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
                <motion.div style={{ y: heroY, rotate: heroRotate }} className="relative">
                  <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-cyan-300/40 via-emerald-300/20 to-violet-500/40 blur-2xl" />
                  <div className="relative overflow-hidden rounded-[1.5rem] border border-white/20">
                    <img src={photos.garden} alt="Ismail Ibna Ratul beside hanging plants in warm sunlight" className="aspect-[4/3] w-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 sm:pl-24">
                      <p className="text-xs font-bold uppercase tracking-[0.24em] text-cyan-200">Portfolio focus</p>
                      <p className="mt-2 text-xl font-black leading-snug text-white">Branding · Packaging · Social Design · Digital Products</p>
                    </div>
                  </div>
                  <motion.img src={photos.rooftop} alt="Ismail Ibna Ratul at golden hour" className="absolute -bottom-12 -left-10 hidden w-28 rotate-[-6deg] rounded-2xl border-4 border-[#0b1024] object-cover shadow-2xl sm:block" animate={{ y: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} />
                  <motion.img src={photos.green} alt="Ismail Ibna Ratul portrait with green background" className="absolute -right-3 -top-6 hidden w-28 rotate-[6deg] rounded-2xl border-4 border-[#0b1024] object-cover shadow-2xl sm:block" animate={{ y: [0, 10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
                </motion.div>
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

        <div className="relative z-10 overflow-hidden border-y border-white/10 bg-white/[0.035] py-4">
          <div className="marquee flex w-max gap-8 whitespace-nowrap text-sm font-black uppercase tracking-[0.28em] text-slate-300">
            {Array.from({ length: 2 }).map((_, i) => (
              <span key={i} className="flex gap-8">
                <span>Graphic Design</span><span className="text-cyan-300">✦</span><span>Packaging</span><span className="text-emerald-300">✦</span><span>Branding</span><span className="text-violet-300">✦</span><span>Social Media</span><span className="text-cyan-300">✦</span><span>Digital Products</span><span className="text-emerald-300">✦</span><span>Bangla UI</span><span className="text-violet-300">✦</span>
              </span>
            ))}
          </div>
        </div>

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
                  <motion.article
                    key={project.title}
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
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
                  </motion.article>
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

        <section id="gallery" className="scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Photo gallery" title="The person behind the pixels" text="Garden light, river evenings, rooftop gold and quiet indoor moments — the colours and places that feed the design work." />
            <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
              {gallery.map((photo, index) => (
                <motion.button key={photo.title} type="button" onClick={() => setSelectedPhoto(photo)} initial={{ opacity: 0, y: 34, rotate: index % 2 ? 1.2 : -1.2 }} whileInView={{ opacity: 1, y: 0, rotate: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55, delay: (index % 3) * 0.08 }} className="group relative mb-5 block w-full overflow-hidden rounded-[1.6rem] border border-white/10 bg-white/[0.04] text-left shadow-2xl shadow-black/30">
                  <img src={photo.src} alt={photo.title} loading="lazy" className={`${photo.className} w-full object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-1`} />
                  <span className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/10 to-transparent opacity-80 transition group-hover:opacity-100" />
                  <span className="absolute bottom-0 left-0 right-0 translate-y-2 p-5 transition duration-500 group-hover:translate-y-0">
                    <span className="block text-lg font-black text-white">{photo.title}</span>
                    <span className="mt-1 block text-sm text-slate-300">{photo.note}</span>
                  </span>
                </motion.button>
              ))}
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

      <AnimatePresence>
        {selectedPhoto ? (
          <motion.div className="fixed inset-0 z-[90] grid place-items-center bg-slate-950/90 p-4 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedPhoto(null)}>
            <motion.figure initial={{ scale: 0.92, y: 24 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 16 }} transition={{ type: "spring", stiffness: 180, damping: 22 }} className="max-h-[92vh] max-w-4xl overflow-hidden rounded-[1.8rem] border border-white/15 bg-slate-900 shadow-2xl" onClick={(event) => event.stopPropagation()}>
              <img src={selectedPhoto.src} alt={selectedPhoto.title} className="max-h-[78vh] w-full object-contain" />
              <figcaption className="flex items-center justify-between gap-4 p-5">
                <span><span className="block font-black text-white">{selectedPhoto.title}</span><span className="text-sm text-slate-400">{selectedPhoto.note}</span></span>
                <button type="button" onClick={() => setSelectedPhoto(null)} className="rounded-full bg-white px-4 py-2 font-bold text-slate-950">Close</button>
              </figcaption>
            </motion.figure>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <footer className="relative z-10 border-t border-white/10 px-4 py-8 sm:px-6 lg:px-8">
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
