import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "motion/react";
import { photos } from "./data/photos";
import { cvPdfBase64 } from "./data/cv";
import {
  ArrowUpRight,
  Box,
  Briefcase,
  CheckCircle2,
  Code2,
  Download,
  ExternalLink,
  Eye,
  Gamepad2,
  GitFork,
  Github,
  GraduationCap,
  Keyboard,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  Moon,
  MessageCircle,
  Package,
  Palette,
  Search,
  PenTool,
  Smartphone,
  Sparkles,
  Star,
  Sun,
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
    status: "Live · v0.2.0",
    icon: Keyboard,
    description:
      "Offline Bangla voice keyboard using Telegram TinyASR — speak Bangla, get Bangla text, no internet, no cloud. Fluent Banglish typing, emoji, symbols and image clipboard included.",
    tags: ["Kotlin", "TinyASR", "Bangla", "Accessibility"],
    href: "https://iir20.github.io/KOTHA-KYE-/",
    cta: "Watch & download",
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
  { src: photos.garden, title: "Garden light", category: "Nature", note: "Plants, colour and everyday inspiration", className: "aspect-[4/3]" },
  { src: photos.river, title: "River evening", category: "Nature", note: "Bangladesh sky, water and open space", className: "aspect-[3/4]" },
  { src: photos.rooftop, title: "Golden hour", category: "City", note: "Rooftop light over the city", className: "aspect-square" },
  { src: photos.green, title: "Green portrait", category: "Portrait", note: "Calm, natural and confident", className: "aspect-square" },
  { src: photos.indoor, title: "Indoor mood", category: "Portrait", note: "Warm light and quiet focus", className: "aspect-[4/3]" },
  { src: photos.portrait, title: "Close portrait", category: "Portrait", note: "Personal, direct and unfiltered", className: "aspect-[3/4]" },
  { src: photos.shop, title: "Shop colours", category: "City", note: "Everyday market colour and texture", className: "aspect-[3/4]" },
  { src: photos.alley, title: "Quiet alley", category: "City", note: "Music, brick walls and a slower moment", className: "aspect-[3/4]" },
  { src: photos.sunrise, title: "City sunrise", category: "City", note: "First light between the buildings", className: "aspect-[3/4]" },
  { src: photos.gardenSun, title: "Rooftop garden", category: "Nature", note: "Sunlight, plants and city silhouettes", className: "aspect-[3/4]" },
  { src: photos.ghost, title: "GHOST//WORKER", category: "Projects", note: "Local AI assistant experiment on Android", className: "aspect-[1/3]" },
  { src: photos.mono, title: "Monochrome", category: "Portrait", note: "Nothing Phone film-frame mood", className: "aspect-[3/4]" },
  { src: photos.topdown, title: "Top-down frame", category: "Portrait", note: "A playful wide-angle perspective", className: "aspect-[4/3]" },
  { src: photos.red, title: "Red light", category: "Portrait", note: "Warm colour and a relaxed portrait", className: "aspect-[4/3]" },
];

const featuredProjects = [
  { title: "KothaKey", type: "Android · Offline Bangla AI", status: "Live · v0.2.0 APK", image: photos.ghost, text: "Offline Bangla voice keyboard using TinyASR — কথা বলো, লেখা হোক. Live landing page with brand film and downloadable APK, zero INTERNET permission.", points: ["TinyASR Bengali model, 100% on-device", "Fluent Banglish → Bangla typing", "Landing page + GitHub Release v0.2.0"], href: "https://iir20.github.io/KOTHA-KYE-/" },
  { title: "STRANGER//LINK", type: "Web App · Anonymous Chat", status: "Live prototype", image: photos.red, text: "Account-free anonymous chat with matchmaking and a lightweight social layer for quick, privacy-conscious entry.", points: ["WebSocket matchmaking", "PWA experience", "Bangla-first interface"], href: links.stranger },
  { title: "AMAR DOKAN POS", type: "Business Software", status: "Project", image: photos.shop, text: "Phone-friendly point-of-sale concept for small Bangladeshi shops: sales, inventory, dues and daily records.", points: ["Small-business workflow", "Inventory + dues", "Bangla usability"], href: "https://github.com/iir20/amar-dokan-pos-system" },
  { title: "GHOST//WORKER", type: "Android · Local AI", status: "Experiment", image: photos.ghost, text: "Local Android AI assistant experiment with memory, file actions and automation flows.", points: ["On-device AI direction", "File actions", "Automation experiments"], href: "https://github.com/iir20/ghost-worker2.0" },
];

const designSamples = [
  { title: "Packaging hierarchy concept", category: "Packaging", image: photos.shop, note: "Concept/sample direction: clear product name, readable Bangla/English, strong shelf contrast." },
  { title: "Social campaign visual", category: "Social", image: photos.rooftop, note: "Concept/sample direction: bold focal image, short headline, mobile-first crop." },
  { title: "Brand colour story", category: "Branding", image: photos.garden, note: "Concept/sample direction: natural colour palette for a calm local brand." },
  { title: "Poster mood frame", category: "Social", image: photos.mono, note: "Concept/sample direction: monochrome editorial poster treatment." },
  { title: "Label texture study", category: "Packaging", image: photos.alley, note: "Concept/sample direction: texture, warmth and handmade product feeling." },
  { title: "App UI visual direction", category: "Digital", image: photos.ghost, note: "Digital product UI direction from the GHOST//WORKER experiment." },
];

const processSteps = [
  ["01", "Understand", "Goal, audience, product and where the design will be used."],
  ["02", "Direction", "Colour, typography, layout and visual references before final design."],
  ["03", "Design", "First concept with clear hierarchy and readable Bangla/English text."],
  ["04", "Refine", "Feedback, spacing, contrast and print/mobile checks."],
  ["05", "Deliver", "Useful final files for print, social media or digital product use."],
];

const servicePackages = [
  { title: "Social Media Starter", text: "Profile visuals, post templates and campaign graphics for a page or small business.", items: ["Post design", "Cover/profile direction", "Reusable template style"] },
  { title: "Packaging Design", text: "Box, label or pouch layout with hierarchy, readable text and shelf-ready colour.", items: ["Front/back layout", "Bangla/English hierarchy", "Print-ready thinking"] },
  { title: "Brand + Digital", text: "Logo/identity direction plus social and mobile-first digital product visuals.", items: ["Logo concept", "Colour/type direction", "UI/social visuals"] },
];

const faqs = [
  ["Are you open to remote work?", "Yes. I am based in Savar, Dhaka and open to remote graphic, packaging and digital design opportunities."],
  ["What tools do you use?", "Adobe Illustrator and Adobe Photoshop for design, plus modern web/app and AI tools for digital product prototyping."],
  ["Are the design samples client work?", "Concept and sample work is labelled honestly. I do not present sample work as paid client results."],
  ["Can you design in Bangla and English?", "Yes. I design with readable Bangla/English hierarchy for Bangladeshi audiences, packaging and social media."],
  ["How fast do you usually reply?", "LinkedIn or email is best. I aim to reply as soon as possible during Bangladesh daytime."],
];


type Repo = {
  id: number;
  name: string;
  full_name?: string;
  description: string | null;
  html_url: string;
  homepage?: string | null;
  language: string | null;
  pushed_at: string;
  created_at?: string;
  fork: boolean;
  archived?: boolean;
  topics?: string[];
  stargazers_count?: number;
  forks_count?: number;
  watchers_count?: number;
  open_issues_count?: number;
  size?: number;
  owner?: { login: string; avatar_url?: string };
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

function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999 };
    const particles = Array.from({ length: 72 }, (_, index) => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.35 + Math.random() * 0.65,
      vx: (Math.random() - 0.5) * 0.00045,
      vy: (Math.random() - 0.5) * 0.00045,
      hue: index % 3,
    }));

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.6);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const move = (event: PointerEvent) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };
    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const colours = ["103,232,249", "52,211,153", "196,181,253"];
      particles.forEach((particle, index) => {
        if (!reduced) {
          particle.x += particle.vx * particle.z;
          particle.y += particle.vy * particle.z;
          if (particle.x < 0 || particle.x > 1) particle.vx *= -1;
          if (particle.y < 0 || particle.y > 1) particle.vy *= -1;
        }
        const x = particle.x * width;
        const y = particle.y * height;
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        const pull = distance < 170 ? (170 - distance) / 170 : 0;
        const px = x + dx * pull * 0.08;
        const py = y + dy * pull * 0.08;
        ctx.beginPath();
        ctx.arc(px, py, 1 + particle.z * 1.8 + pull * 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${colours[particle.hue]},${0.18 + particle.z * 0.42})`;
        ctx.fill();
        particles.slice(index + 1).forEach((other) => {
          const ox = other.x * width;
          const oy = other.y * height;
          const lineDistance = Math.hypot(px - ox, py - oy);
          if (lineDistance < 118) {
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(ox, oy);
            ctx.strokeStyle = `rgba(103,232,249,${(1 - lineDistance / 118) * 0.09})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });
      });
      if (!reduced) frame = window.requestAnimationFrame(draw);
    };
    resize();
    draw();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-0 opacity-70" aria-hidden="true" />;
}

function OrbitCube() {
  return (
    <div className="cube-scene" aria-hidden="true">
      <div className="orbit-ring orbit-ring-one" />
      <div className="orbit-ring orbit-ring-two" />
      <div className="cube">
        <span className="cube-face cube-front">R</span>
        <span className="cube-face cube-back">✦</span>
        <span className="cube-face cube-right">Ai</span>
        <span className="cube-face cube-left">Ps</span>
        <span className="cube-face cube-top">3D</span>
        <span className="cube-face cube-bottom">BD</span>
      </div>
    </div>
  );
}

function languageColour(language: string | null) {
  const colours: Record<string, string> = {
    TypeScript: "#3178c6",
    JavaScript: "#f1e05a",
    Kotlin: "#a97bff",
    Java: "#b07219",
    Python: "#3572a5",
    HTML: "#e34c26",
    CSS: "#663399",
    Dart: "#00b4ab",
    PHP: "#4f5d95",
    Shell: "#89e051",
  };
  return language ? colours[language] || "#67e8f9" : "#94a3b8";
}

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
  const [selectedRepo, setSelectedRepo] = useState<Repo | null>(null);
  const [repoSearch, setRepoSearch] = useState("");
  const [repoAccount, setRepoAccount] = useState("all");
  const [repoLanguage, setRepoLanguage] = useState("all");
  const [repoSort, setRepoSort] = useState("updated");
  const [repoView, setRepoView] = useState<"grid" | "list">("grid");
  const [showAllRepos, setShowAllRepos] = useState(false);
  const [ringAngle, setRingAngle] = useState(0);
  const [ringPaused, setRingPaused] = useState(false);
  const ringDrag = useRef<{ x: number; angle: number } | null>(null);
  const [localTime, setLocalTime] = useState("");
  const [loading, setLoading] = useState(true);
  const [language, setLanguage] = useState<"en" | "bn">("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [galleryFilter, setGalleryFilter] = useState("All");
  const [sampleFilter, setSampleFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState(0);
  const [contactName, setContactName] = useState("");
  const [contactType, setContactType] = useState("Graphic design role");
  const [contactMessage, setContactMessage] = useState("");
  const [mouse, setMouse] = useState({ x: 50, y: 20 });
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.25 });
  const heroY = useTransform(scrollYProgress, [0, 0.25], [0, 70]);
  const heroRotate = useTransform(scrollYProgress, [0, 0.25], [0, -2]);

  useEffect(() => {
    const controller = new AbortController();
    const accounts = ["iir20", "iibnaratul"];
    const loadAccount = async (account: string) => {
      const all: Repo[] = [];
      for (let page = 1; page <= 10; page += 1) {
        const response = await fetch(
          `https://api.github.com/users/${account}/repos?sort=updated&per_page=100&page=${page}`,
          {
            signal: controller.signal,
            headers: { Accept: "application/vnd.github+json" },
          },
        );
        if (!response.ok) throw new Error("GitHub request failed");
        const data = (await response.json()) as Repo[];
        all.push(...data);
        if (data.length < 100) break;
      }
      return all;
    };

    Promise.allSettled(accounts.map(loadAccount))
      .then((results) => {
        const loaded = results.flatMap((result) => (result.status === "fulfilled" ? result.value : []));
        const unique = Array.from(new Map(loaded.map((repo) => [repo.full_name || repo.html_url, repo])).values()).sort(
          (a, b) => new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime(),
        );
        if (unique.length) {
          setRepos(unique);
          setRepoState("live");
        } else {
          setRepoState("fallback");
        }
      })
      .catch(() => setRepoState("fallback"));
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (ringPaused) return;
    const timer = window.setInterval(() => setRingAngle((angle) => angle - 0.18), 30);
    return () => window.clearInterval(timer);
  }, [ringPaused]);

  useEffect(() => {
    const updateTime = () =>
      setLocalTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone: "Asia/Dhaka",
        }).format(new Date()),
      );
    updateTime();
    const timer = window.setInterval(updateTime, 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedPhoto(null);
        setSelectedRepo(null);
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    }
  }, []);

  const downloadCv = () => {
    const bytes = Uint8Array.from(atob(cvPdfBase64), (char) => char.charCodeAt(0));
    const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "Ismail-Ibna-Ratul-CV.pdf";
    anchor.click();
    URL.revokeObjectURL(url);
  };

  const t = language === "bn"
    ? { work: "কাজ", design: "ডিজাইন", skills: "স্কিল", journey: "যাত্রা", gallery: "গ্যালারি", contact: "যোগাযোগ", hero: "স্থানীয় আইডিয়াকে বাস্তবের জন্য প্রস্তুত দেখানো ডিজাইন।", viewWork: "কাজ দেখুন", hire: "Hire Me" }
    : { work: "Work", design: "Design", skills: "Skills", journey: "Journey", gallery: "Gallery", contact: "Contact", hero: "Design that helps local ideas look ready for the real world.", viewWork: "View selected work", hire: "Hire Me" };

  const repoLanguages = useMemo(
    () => Array.from(new Set(repos.map((repo) => repo.language).filter(Boolean) as string[])).sort(),
    [repos],
  );
  const filteredRepos = useMemo(() => {
    const query = repoSearch.trim().toLowerCase();
    return repos
      .filter((repo) => repoAccount === "all" || repo.owner?.login === repoAccount)
      .filter((repo) => repoLanguage === "all" || repo.language === repoLanguage)
      .filter((repo) => {
        if (!query) return true;
        return [repo.name, repo.full_name, repo.description, repo.language, ...(repo.topics || [])]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(query);
      })
      .sort((a, b) => {
        if (repoSort === "stars") return (b.stargazers_count || 0) - (a.stargazers_count || 0);
        if (repoSort === "name") return a.name.localeCompare(b.name);
        if (repoSort === "size") return (b.size || 0) - (a.size || 0);
        return new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime();
      });
  }, [repos, repoAccount, repoLanguage, repoSearch, repoSort]);
  const visibleRepos = showAllRepos ? filteredRepos : filteredRepos.slice(0, 12);
  const repoStats = useMemo(
    () => ({
      total: repos.length,
      stars: repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0),
      forks: repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0),
      languages: repoLanguages.length,
    }),
    [repos, repoLanguages],
  );

  const year = useMemo(() => new Date().getFullYear(), []);
  const nav = [
    [t.work, "#work"],
    [t.design, "#design"],
    [t.skills, "#skills"],
    [t.journey, "#journey"],
    [t.gallery, "#gallery"],
    ["GitHub", "#github"],
    [t.contact, "#contact"],
  ] as const;

  return (
    <div className={`relative min-h-screen overflow-x-clip bg-[#050816] text-slate-100 ${theme === "light" ? "light-mode" : ""}`} onMouseMove={(event) => setMouse({ x: (event.clientX / window.innerWidth) * 100, y: (event.clientY / window.innerHeight) * 100 })}>
      <div className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(circle_at_15%_10%,rgba(34,211,238,0.16),transparent_32%),radial-gradient(circle_at_85%_20%,rgba(168,85,247,0.16),transparent_34%),radial-gradient(circle_at_50%_85%,rgba(16,185,129,0.10),transparent_36%)]" />
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.13] [background-image:linear-gradient(rgba(255,255,255,0.16)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.16)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(circle_at_center,black,transparent_78%)]" />
      <motion.div className="fixed inset-x-0 top-0 z-[80] h-1 origin-left bg-gradient-to-r from-cyan-300 via-emerald-300 to-violet-400" style={{ scaleX: progress }} />
      <div className="pointer-events-none fixed inset-0 z-0 transition-[background] duration-300" style={{ background: `radial-gradient(520px circle at ${mouse.x}% ${mouse.y}%, rgba(34,211,238,0.13), transparent 42%)` }} />
      <div className="orb orb-one" />
      <div className="orb orb-two" />
      <div className="orb orb-three" />
      <ParticleField />
      <div className="cursor-aura" style={{ left: `${mouse.x}%`, top: `${mouse.y}%` }} aria-hidden="true" />
      <div className="cursor-cross cursor-cross-x" style={{ top: `${mouse.y}%` }} aria-hidden="true" />
      <div className="cursor-cross cursor-cross-y" style={{ left: `${mouse.x}%` }} aria-hidden="true" />
      <AnimatePresence>
        {loading ? (
          <motion.div className="fixed inset-0 z-[120] grid place-items-center bg-[#050816]" exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.45 }}>
            <div className="text-center">
              <div className="preloader-swatches" aria-hidden="true"><span /><span /><span /><span /></div>
              <p className="mt-6 text-6xl font-black tracking-[-0.06em] text-white">RATUL</p>
              <p className="mt-2 text-xs font-black uppercase tracking-[0.34em] text-cyan-300">Design · Code · Bangladesh</p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
      <a href="#contact" className="hire-me-button shine-button fixed bottom-5 right-5 z-[90] rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 px-5 py-3 font-black text-slate-950 shadow-2xl shadow-cyan-950/50 transition hover:scale-105">{t.hire}</a>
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
            <button type="button" onClick={() => setLanguage((value) => value === "en" ? "bn" : "en")} className="rounded-full border border-white/15 px-3 py-2 text-xs font-black text-white transition hover:border-cyan-300" aria-label="Toggle language">{language === "en" ? "বাংলা" : "EN"}</button>
            <button type="button" onClick={() => setTheme((value) => value === "dark" ? "light" : "dark")} className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white transition hover:border-cyan-300" aria-label="Toggle colour theme">{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button>
            <button type="button" onClick={downloadCv} className="hidden items-center gap-1.5 rounded-full border border-cyan-300/40 px-4 py-2 text-sm font-black text-cyan-200 transition hover:bg-cyan-300/10 md:inline-flex"><Download size={16} /> CV</button>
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
              <div className="availability-pill inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1.5 text-sm font-semibold text-emerald-200">
                <span className="h-2 w-2 rounded-full bg-emerald-300" />
                Open to graphic, packaging & digital design opportunities
              </div>
              <h1 className="mt-6 max-w-4xl bg-gradient-to-br from-white via-cyan-100 to-violet-200 bg-clip-text text-5xl text-transparent font-black leading-[0.98] tracking-tight text-white sm:text-6xl lg:text-7xl">
                {t.hero}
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
                  {t.viewWork} <ArrowUpRight size={18} />
                </a>
                <button type="button" onClick={downloadCv} className="shine-button inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-black text-slate-950 transition hover:bg-cyan-200"><Download size={18} /> Download CV</button>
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
          <div className="pointer-events-none absolute right-8 top-28 hidden xl:block">
            <OrbitCube />
          </div>
          <div className="pointer-events-none absolute bottom-3 left-0 right-0 select-none overflow-hidden text-center text-[19vw] font-black uppercase leading-[0.72] tracking-[-0.08em] text-white/[0.055]" aria-hidden="true">
            RATUL
          </div>
          <div className="crop-mark crop-mark-tl" aria-hidden="true" />
          <div className="crop-mark crop-mark-tr" aria-hidden="true" />
          <div className="crop-mark crop-mark-bl" aria-hidden="true" />
          <div className="crop-mark crop-mark-br" aria-hidden="true" />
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

        <section className="relative overflow-hidden bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.34),rgba(5,8,22,0.96)_62%)] px-4 py-20 sm:px-6 lg:px-8" aria-label="Interactive 3D photo ring">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-5">
              <SectionHeading
                eyebrow="Interactive 3D"
                title="Drag the visual universe"
                text="A rotating 3D ring of personal frames. Drag it, pause it, or tap any photo to open it."
              />
              <div className="flex gap-2">
                <button type="button" onClick={() => setRingAngle((angle) => angle + 45)} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 font-bold backdrop-blur transition hover:bg-white/20">← Rotate</button>
                <button type="button" onClick={() => setRingPaused((value) => !value)} className="rounded-full bg-cyan-300 px-4 py-2 font-black text-slate-950 transition hover:bg-cyan-200">{ringPaused ? "Play" : "Pause"}</button>
                <button type="button" onClick={() => setRingAngle((angle) => angle - 45)} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 font-bold backdrop-blur transition hover:bg-white/20">Rotate →</button>
              </div>
            </div>
            <div
              className="ring-stage mt-8"
              onPointerDown={(event) => {
                ringDrag.current = { x: event.clientX, angle: ringAngle };
                setRingPaused(true);
              }}
              onPointerMove={(event) => {
                if (!ringDrag.current) return;
                setRingAngle(ringDrag.current.angle + (event.clientX - ringDrag.current.x) * 0.28);
              }}
              onPointerUp={() => { ringDrag.current = null; }}
              onPointerLeave={() => { ringDrag.current = null; }}
            >
              <div className="ring-center">
                <span className="text-xs font-black uppercase tracking-[0.34em] text-cyan-200">Ismail Ibna</span>
                <span className="block text-5xl font-black tracking-tight text-white sm:text-7xl">RATUL</span>
                <span className="mt-2 block text-sm font-semibold text-slate-300">Design · Code · Bangladesh</span>
              </div>
              <div className="photo-ring" style={{ transform: `rotateX(-8deg) rotateY(${ringAngle}deg)` }}>
                {gallery.slice(0, 8).map((photo, index) => (
                  <button
                    key={photo.title}
                    type="button"
                    onClick={() => setSelectedPhoto(photo)}
                    className="ring-card"
                    style={{ transform: `rotateY(${index * 45}deg) translateZ(var(--ring-radius))` }}
                    aria-label={`Open ${photo.title}`}
                  >
                    <img src={photo.src} alt={photo.title} loading="lazy" />
                    <span>{photo.title}</span>
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-4 text-center text-sm font-semibold text-slate-400">Drag horizontally · 3D perspective · tap a frame</p>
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
                  <motion.article
                    key={project.title}
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="tilt-card group rounded-[1.75rem] border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-black/20 transition duration-500 hover:border-cyan-300/40 hover:bg-white/[0.07]"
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

        <section id="design" className="scroll-mt-24 bg-[linear-gradient(135deg,rgba(29,78,216,0.52),rgba(8,47,73,0.72)_48%,rgba(5,8,22,0.96))] px-4 py-20 sm:px-6 lg:px-8">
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
                  <article key={service.title} className="tilt-card rounded-[1.5rem] border border-white/10 bg-[#070b1d]/90 p-6 shadow-2xl shadow-black/20 transition duration-500 hover:border-cyan-300/40">
                    <Icon className="text-cyan-300" size={28} />
                    <h3 className="mt-5 text-xl font-bold text-white">{service.title}</h3>
                    <p className="mt-3 leading-7 text-slate-300">{service.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8" aria-label="Featured project case studies">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Featured case studies" title="Bigger stories behind the projects" text="Four directions that show how design, Bangla usability and digital product thinking come together." />
            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {featuredProjects.map((project, index) => (
                <motion.article key={project.title} initial={{ opacity: 0, y: 36, rotateX: -6 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: 0.55, delay: index * 0.06 }} className="tilt-card group overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.05] shadow-2xl shadow-black/30 transition duration-500 hover:border-cyan-300/40">
                  <div className="relative h-64 overflow-hidden">
                    <img src={project.image} alt={project.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-1" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                    <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1 text-xs font-black text-slate-950">{project.status}</span>
                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-200">{project.type}</p>
                      <h3 className="mt-1 text-3xl font-black text-white">{project.title}</h3>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="leading-7 text-slate-300">{project.text}</p>
                    <ul className="mt-5 grid gap-2 sm:grid-cols-3">
                      {project.points.map((point) => <li key={point} className="rounded-2xl bg-white/[0.06] px-3 py-2 text-sm font-bold text-slate-200">{point}</li>)}
                    </ul>
                    <a href={project.href} target="_blank" rel="noreferrer" className="mt-6 inline-flex items-center gap-2 font-black text-cyan-200 hover:text-cyan-100">Open project <ExternalLink size={16} /></a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white/[0.035] px-4 py-20 sm:px-6 lg:px-8" aria-label="Design samples">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Design samples" title="Concept directions, labelled honestly" text="Sample visual directions for packaging, social, branding and digital UI. These are concept/sample studies, not invented client results." />
              <div className="flex flex-wrap gap-2">
                {["All", "Packaging", "Social", "Branding", "Digital"].map((filter) => (
                  <button key={filter} type="button" onClick={() => setSampleFilter(filter)} className={`rounded-full px-4 py-2 font-black transition ${sampleFilter === filter ? "bg-cyan-300 text-slate-950" : "border border-white/15 text-slate-300 hover:border-cyan-300"}`}>{filter}</button>
                ))}
              </div>
            </div>
            <motion.div layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {designSamples.filter((sample) => sampleFilter === "All" || sample.category === sampleFilter).map((sample) => (
                  <motion.article layout key={sample.title} initial={{ opacity: 0, scale: 0.94, rotateY: -8 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} exit={{ opacity: 0, scale: 0.94 }} className="tilt-card group overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#070b1d] shadow-2xl shadow-black/25 transition duration-500 hover:border-cyan-300/40">
                    <div className="relative h-56 overflow-hidden">
                      <img src={sample.image} alt={sample.title} loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-700 group-hover:scale-110" />
                      <span className="absolute left-4 top-4 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-cyan-200 backdrop-blur">{sample.category} · Sample</span>
                    </div>
                    <div className="p-6">
                      <h3 className="text-xl font-black text-white">{sample.title}</h3>
                      <p className="mt-2 leading-6 text-slate-400">{sample.note}</p>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[linear-gradient(135deg,rgba(6,78,59,0.55),rgba(5,8,22,0.98)_58%)] px-4 py-20 sm:px-6 lg:px-8" aria-label="About story">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading eyebrow="About story" title="Design from Savar, built for real people" />
              <div className="tilt-card relative mt-8 overflow-hidden rounded-[2rem] border border-white/15 shadow-2xl shadow-black/40 transition duration-500">
                <img src={photos.gardenSun} alt="Ratul in rooftop garden sunlight" loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 to-transparent" />
                <p className="absolute bottom-5 left-5 right-5 text-xl font-black text-white">Plants, packaging, pixels and practical products.</p>
              </div>
            </div>
            <div className="grid gap-5">
              {[
                ["01 · Local eye", "I notice how Bangladeshi shops, pages and products actually look in everyday life — colour, Bangla text, price visibility and trust."],
                ["02 · Design training", "A six-month graphic design course in 2022 gave me Illustrator and Photoshop foundations. I keep learning by building real projects."],
                ["03 · Digital builder", "From KothaKey to STRANGER//LINK and POS ideas, I prototype tools for phone-first Bangladeshi users."],
                ["04 · Honest status", "Live, prototype, concept and in-development work are labelled clearly. No invented clients, results or certificates."],
              ].map(([title, text]) => (
                <motion.article key={title} initial={{ opacity: 0, x: 36 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} className="tilt-card rounded-[1.7rem] border border-white/10 bg-white/[0.055] p-7 shadow-2xl shadow-black/25 backdrop-blur transition duration-500 hover:border-emerald-300/40">
                  <h3 className="text-2xl font-black text-white">{title}</h3>
                  <p className="mt-3 text-lg leading-8 text-slate-300">{text}</p>
                </motion.article>
              ))}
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
                  <article key={group.title} className="tilt-card rounded-[1.5rem] border border-white/10 bg-white/[0.045] p-6 shadow-2xl shadow-black/20 transition duration-500 hover:border-violet-300/40">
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
                  <article key={`${item.period}-${item.title}`} className="tilt-card rounded-[1.5rem] border border-white/10 bg-[#070b1d]/90 p-6 shadow-2xl shadow-black/20 transition duration-500 hover:border-cyan-300/40">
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
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading eyebrow="Photo gallery" title="The person behind the pixels" text="Garden light, river evenings, rooftop gold and quiet indoor moments — the colours and places that feed the design work." />
              <div className="flex flex-wrap gap-2">
                {["All", "Portrait", "Nature", "City", "Projects"].map((filter) => (
                  <button key={filter} type="button" onClick={() => setGalleryFilter(filter)} className={`rounded-full px-4 py-2 font-black transition ${galleryFilter === filter ? "bg-emerald-300 text-slate-950" : "border border-white/15 text-slate-300 hover:border-emerald-300"}`}>{filter}</button>
                ))}
              </div>
            </div>
            <div className="mt-10 columns-1 gap-5 sm:columns-2 lg:columns-3">
              {gallery.filter((photo) => galleryFilter === "All" || photo.category === galleryFilter).map((photo, index) => (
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

        <section id="github" className="relative scroll-mt-24 overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
          <div className="pointer-events-none absolute left-1/2 top-10 -translate-x-1/2 select-none whitespace-nowrap text-[16vw] font-black uppercase leading-none tracking-[-0.06em] text-white/[0.035]" aria-hidden="true">GITHUB</div>
          <div className="relative mx-auto max-w-7xl">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <SectionHeading
                eyebrow="All public GitHub projects"
                title="Explore every public repository"
                text={
                  repoState === "live"
                    ? "Live from both public GitHub accounts — iir20 and iibnaratul. Search, filter, sort and open any project for details."
                    : repoState === "loading"
                      ? "Loading every public repository from iir20 and iibnaratul…"
                      : "GitHub is temporarily unavailable, so a small fallback list is showing."
                }
              />
              <div className="flex flex-wrap gap-2">
                <a href="https://github.com/iir20" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 font-bold text-white backdrop-blur hover:border-cyan-300 hover:text-cyan-200">
                  <Github size={18} /> @iir20
                </a>
                <a href="https://github.com/iibnaratul" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-5 py-3 font-bold text-white backdrop-blur hover:border-emerald-300 hover:text-emerald-200">
                  <Github size={18} /> @iibnaratul
                </a>
              </div>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {[
                [repoStats.total, "Public projects"],
                [repoStats.languages, "Languages"],
                [repoStats.stars, "Total stars"],
                [repoStats.forks, "Total forks"],
              ].map(([value, label]) => (
                <div key={label} className="tilt-card rounded-[1.4rem] border border-white/10 bg-white/[0.055] p-5 text-center shadow-2xl shadow-black/20 backdrop-blur transition duration-500">
                  <p className="bg-gradient-to-r from-cyan-200 via-emerald-200 to-violet-200 bg-clip-text text-4xl font-black text-transparent">{value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">{label}</p>
                </div>
              ))}
            </div>


            <div className="mt-6 grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur">
                <h3 className="font-black text-white">Language mix</h3>
                <div className="mt-5 grid gap-4">
                  {repoLanguages.map((language) => {
                    const count = repos.filter((repo) => repo.language === language).length;
                    const percent = repos.length ? Math.round((count / repos.length) * 100) : 0;
                    return (
                      <div key={language}>
                        <div className="flex justify-between text-sm font-bold text-slate-300"><span>{language}</span><span>{count} repos · {percent}%</span></div>
                        <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10"><motion.div initial={{ width: 0 }} whileInView={{ width: `${percent}%` }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="h-full rounded-full" style={{ background: languageColour(language) }} /></div>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur">
                <h3 className="font-black text-white">Recent public activity</h3>
                <div className="mt-5 grid gap-3">
                  {repos.slice(0, 5).map((repo) => (
                    <button key={repo.full_name || repo.html_url} type="button" onClick={() => setSelectedRepo(repo)} className="flex items-center justify-between gap-4 rounded-2xl bg-white/[0.05] px-4 py-3 text-left transition hover:bg-white/[0.09]">
                      <span className="min-w-0"><span className="block truncate font-black text-white">{repo.name}</span><span className="text-xs font-bold text-slate-500">@{repo.owner?.login || "iir20"}</span></span>
                      <span className="shrink-0 text-xs font-black text-cyan-200">{new Date(repo.pushed_at).toLocaleDateString("en-GB")}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="sticky top-20 z-30 mt-8 rounded-[1.6rem] border border-white/15 bg-[#070b1d]/88 p-4 shadow-2xl shadow-black/40 backdrop-blur-2xl">
              <div className="grid gap-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr_auto]">
                <label className="relative block">
                  <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input value={repoSearch} onChange={(event) => { setRepoSearch(event.target.value); setShowAllRepos(false); }} placeholder="Search projects, topics, language…" className="w-full rounded-full border border-white/15 bg-white/[0.07] py-3 pl-11 pr-4 font-semibold text-white placeholder:text-slate-500 outline-none transition focus:border-cyan-300 focus:bg-white/[0.1]" />
                </label>
                <select value={repoAccount} onChange={(event) => { setRepoAccount(event.target.value); setShowAllRepos(false); }} className="rounded-full border border-white/15 bg-[#0b1024] px-4 py-3 font-bold text-white outline-none focus:border-cyan-300" aria-label="Filter by GitHub account">
                  <option value="all">All accounts</option>
                  <option value="iir20">@iir20</option>
                  <option value="iibnaratul">@iibnaratul</option>
                </select>
                <select value={repoLanguage} onChange={(event) => { setRepoLanguage(event.target.value); setShowAllRepos(false); }} className="rounded-full border border-white/15 bg-[#0b1024] px-4 py-3 font-bold text-white outline-none focus:border-cyan-300" aria-label="Filter by language">
                  <option value="all">All languages</option>
                  {repoLanguages.map((language) => <option key={language} value={language}>{language}</option>)}
                </select>
                <select value={repoSort} onChange={(event) => setRepoSort(event.target.value)} className="rounded-full border border-white/15 bg-[#0b1024] px-4 py-3 font-bold text-white outline-none focus:border-cyan-300" aria-label="Sort projects">
                  <option value="updated">Recently updated</option>
                  <option value="stars">Most stars</option>
                  <option value="name">Name A–Z</option>
                  <option value="size">Largest repo</option>
                </select>
                <div className="flex rounded-full border border-white/15 bg-white/[0.06] p-1">
                  <button type="button" onClick={() => setRepoView("grid")} className={`rounded-full px-4 py-2 font-black transition ${repoView === "grid" ? "bg-cyan-300 text-slate-950" : "text-slate-300"}`}>Grid</button>
                  <button type="button" onClick={() => setRepoView("list")} className={`rounded-full px-4 py-2 font-black transition ${repoView === "list" ? "bg-cyan-300 text-slate-950" : "text-slate-300"}`}>List</button>
                </div>
              </div>
              <p className="mt-3 px-2 text-sm font-semibold text-slate-400">
                Showing <span className="text-cyan-200">{visibleRepos.length}</span> of <span className="text-white">{filteredRepos.length}</span> matching public projects
                {repoState === "loading" ? " · loading live GitHub data…" : ""}
              </p>
            </div>

            {visibleRepos.length ? (
              <motion.div layout className={repoView === "grid" ? "mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3" : "mt-8 grid gap-3"}>
                <AnimatePresence mode="popLayout">
                  {visibleRepos.map((repo, index) => (
                    <motion.article
                      layout
                      key={repo.full_name || repo.html_url}
                      initial={{ opacity: 0, y: 28, rotateX: -8 }}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.38, delay: Math.min(index, 11) * 0.035 }}
                      onClick={() => setSelectedRepo(repo)}
                      className={`repo-card tilt-card group cursor-pointer rounded-[1.55rem] border border-white/10 bg-white/[0.05] shadow-2xl shadow-black/25 backdrop-blur transition duration-500 hover:border-cyan-300/50 hover:bg-white/[0.08] ${repoView === "list" ? "p-5 sm:flex sm:items-center sm:gap-6" : "p-6"}`}
                    >
                      {repoView === "grid" ? (
                        <div className="-mx-6 -mt-6 mb-6 overflow-hidden rounded-t-[1.55rem] border-b border-white/10 bg-slate-950">
                          <img src={`https://opengraph.githubassets.com/1/${repo.owner?.login || "iir20"}/${repo.name}`} alt={`${repo.name} GitHub preview`} loading="lazy" decoding="async" className="aspect-[2/1] w-full object-cover transition duration-700 group-hover:scale-105" />
                        </div>
                      ) : null}
                      <div className="flex shrink-0 items-start justify-between gap-3 sm:block">
                        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-cyan-300/25 to-violet-400/25 text-cyan-200 shadow-lg shadow-cyan-950/30 transition duration-500 group-hover:rotate-6 group-hover:scale-110">
                          {repo.fork ? <GitFork size={24} /> : <Code2 size={24} />}
                        </span>
                        {repoView === "grid" ? <Eye className="text-slate-500 transition group-hover:text-cyan-200" size={18} /> : null}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="mt-4 text-xs font-black uppercase tracking-[0.18em] text-cyan-300 sm:mt-0">@{repo.owner?.login || "iir20"}{repo.fork ? " · Fork" : ""}{repo.archived ? " · Archived" : ""}</p>
                        <h3 className="mt-1 break-words text-xl font-black text-white transition group-hover:text-cyan-100">{repo.name}</h3>
                        <p className={`mt-2 leading-6 text-slate-400 ${repoView === "grid" ? "line-clamp-3 min-h-[4.5rem]" : "line-clamp-2"}`}>
                          {repo.description || "Public project repository — open for details, code and project history."}
                        </p>
                        {repo.topics?.length ? (
                          <div className="mt-4 flex flex-wrap gap-2">
                            {repo.topics.slice(0, 4).map((topic) => <span key={topic} className="rounded-full bg-cyan-300/10 px-2.5 py-1 text-[11px] font-bold text-cyan-200">#{topic}</span>)}
                          </div>
                        ) : null}
                        <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-300">
                          {repo.language ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.07] px-3 py-1.5">
                              <span className="h-2.5 w-2.5 rounded-full" style={{ background: languageColour(repo.language) }} /> {repo.language}
                            </span>
                          ) : null}
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.07] px-3 py-1.5"><Star size={13} className="text-amber-300" /> {repo.stargazers_count || 0}</span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-white/[0.07] px-3 py-1.5"><GitFork size={13} className="text-emerald-300" /> {repo.forks_count || 0}</span>
                          <span className="rounded-full bg-white/[0.07] px-3 py-1.5">Updated {new Date(repo.pushed_at).toLocaleDateString("en-GB")}</span>
                        </div>
                      </div>
                      <div className={`mt-5 flex shrink-0 flex-wrap gap-2 ${repoView === "list" ? "sm:mt-0 sm:flex-col" : ""}`}>
                        <button type="button" onClick={(event) => { event.stopPropagation(); setSelectedRepo(repo); }} className="rounded-full bg-white px-4 py-2 text-sm font-black text-slate-950 transition hover:bg-cyan-200">Details</button>
                        <a href={repo.html_url} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()} className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-sm font-black text-white transition hover:border-cyan-300 hover:text-cyan-200">GitHub <ExternalLink size={14} /></a>
                        {repo.homepage ? <a href={repo.homepage} target="_blank" rel="noreferrer" onClick={(event) => event.stopPropagation()} className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/40 px-4 py-2 text-sm font-black text-emerald-200 transition hover:bg-emerald-300/10">Live <ExternalLink size={14} /></a> : null}
                      </div>
                    </motion.article>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <div className="mt-8 rounded-[1.6rem] border border-dashed border-white/20 bg-white/[0.04] p-10 text-center">
                <Box className="mx-auto text-cyan-300" size={36} />
                <h3 className="mt-4 text-2xl font-black text-white">No project matches that filter</h3>
                <p className="mt-2 text-slate-400">Try another search, account or language.</p>
                <button type="button" onClick={() => { setRepoSearch(""); setRepoAccount("all"); setRepoLanguage("all"); }} className="mt-5 rounded-full bg-cyan-300 px-5 py-2.5 font-black text-slate-950">Clear filters</button>
              </div>
            )}

            {filteredRepos.length > 12 ? (
              <div className="mt-10 text-center">
                <button type="button" onClick={() => setShowAllRepos((value) => !value)} className="shine-button rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300 px-7 py-3.5 font-black text-slate-950 shadow-2xl shadow-cyan-950/40 transition hover:scale-[1.03]">
                  {showAllRepos ? "Show fewer projects" : `Show all ${filteredRepos.length} projects`}
                </button>
              </div>
            ) : null}
          </div>
        </section>

        <section className="px-4 py-20 sm:px-6 lg:px-8" aria-label="Design process and packages">
          <div className="mx-auto max-w-7xl">
            <SectionHeading eyebrow="Process" title="How a project moves" text="Simple, clear and feedback-friendly — from first idea to useful final files." />
            <div className="mt-10 grid gap-4 md:grid-cols-5">
              {processSteps.map(([number, title, text]) => (
                <motion.article key={number} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="tilt-card rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-6 shadow-2xl shadow-black/20 transition duration-500 hover:border-cyan-300/40">
                  <p className="text-4xl font-black text-cyan-300/35">{number}</p>
                  <h3 className="mt-4 text-xl font-black text-white">{title}</h3>
                  <p className="mt-2 leading-6 text-slate-400">{text}</p>
                </motion.article>
              ))}
            </div>

            <div className="mt-16">
              <SectionHeading eyebrow="Service packages" title="Ways we can work together" text="Final scope and price depend on the project. These packages make the starting conversation easier." />
              <div className="mt-10 grid gap-5 lg:grid-cols-3">
                {servicePackages.map((pack, index) => (
                  <article key={pack.title} className={`tilt-card rounded-[1.8rem] border p-7 shadow-2xl shadow-black/25 transition duration-500 ${index === 1 ? "border-cyan-300/40 bg-gradient-to-br from-cyan-300/18 to-violet-500/14" : "border-white/10 bg-white/[0.05]"}`}>
                    {index === 1 ? <span className="rounded-full bg-cyan-300 px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-slate-950">Popular direction</span> : null}
                    <h3 className="mt-4 text-2xl font-black text-white">{pack.title}</h3>
                    <p className="mt-3 leading-7 text-slate-300">{pack.text}</p>
                    <ul className="mt-5 grid gap-2">
                      {pack.items.map((item) => <li key={item} className="flex items-center gap-2 font-semibold text-slate-200"><CheckCircle2 size={17} className="text-emerald-300" /> {item}</li>)}
                    </ul>
                    <a href="#contact" className="mt-7 inline-flex items-center gap-2 font-black text-cyan-200">Start a conversation <ArrowUpRight size={16} /></a>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-16 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <SectionHeading eyebrow="FAQ" title="Quick answers" text="Availability: open to graphic, packaging and digital design opportunities. Based in Savar, Dhaka; remote-friendly." />
              <div className="grid gap-3">
                {faqs.map(([question, answer], index) => (
                  <div key={question} className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-white/[0.05]">
                    <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-black text-white" aria-expanded={openFaq === index}>
                      {question}<span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-cyan-200">{openFaq === index ? "−" : "+"}</span>
                    </button>
                    <AnimatePresence initial={false}>
                      {openFaq === index ? (
                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                          <p className="px-6 pb-6 leading-7 text-slate-300">{answer}</p>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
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
            <form
              className="mt-10 grid gap-4 rounded-[1.7rem] border border-white/15 bg-slate-950/45 p-5 backdrop-blur sm:p-7 lg:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                const subject = encodeURIComponent(`${contactType} — ${contactName || "Portfolio enquiry"}`);
                const body = encodeURIComponent(`Name: ${contactName}\nEnquiry: ${contactType}\n\n${contactMessage}`);
                window.location.href = `mailto:im.ismail.ibna.ratul@gmail.com?subject=${subject}&body=${body}`;
              }}
            >
              <label className="grid gap-2 font-bold text-white">Your name
                <input value={contactName} onChange={(event) => setContactName(event.target.value)} required placeholder="Your name / company" className="rounded-2xl border border-white/15 bg-white/[0.07] px-4 py-3 font-semibold text-white placeholder:text-slate-500 outline-none focus:border-cyan-300" />
              </label>
              <label className="grid gap-2 font-bold text-white">Enquiry type
                <select value={contactType} onChange={(event) => setContactType(event.target.value)} className="rounded-2xl border border-white/15 bg-[#0b1024] px-4 py-3 font-semibold text-white outline-none focus:border-cyan-300">
                  <option>Graphic design role</option><option>Packaging design project</option><option>Social media design</option><option>Branding / logo</option><option>Digital product / UI</option><option>Other</option>
                </select>
              </label>
              <label className="grid gap-2 font-bold text-white lg:col-span-2">Message
                <textarea value={contactMessage} onChange={(event) => setContactMessage(event.target.value)} required rows={5} placeholder="Tell me about the role or project, timeline and what you need…" className="resize-y rounded-2xl border border-white/15 bg-white/[0.07] px-4 py-3 font-semibold text-white placeholder:text-slate-500 outline-none focus:border-cyan-300" />
              </label>
              <div className="flex flex-wrap items-center gap-3 lg:col-span-2">
                <button type="submit" className="shine-button rounded-full bg-cyan-300 px-6 py-3 font-black text-slate-950 transition hover:bg-cyan-200">Send via email</button>
                <p className="text-sm font-semibold text-slate-400">Opens your email app with the message ready. No data is stored on this site.</p>
              </div>
            </form>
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

      <AnimatePresence>
        {selectedRepo ? (
          <motion.div className="fixed inset-0 z-[95] grid place-items-center overflow-y-auto bg-slate-950/92 p-4 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedRepo(null)}>
            <motion.article initial={{ opacity: 0, y: 36, rotateX: -10, scale: 0.96 }} animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }} exit={{ opacity: 0, y: 24, scale: 0.97 }} transition={{ type: "spring", stiffness: 170, damping: 22 }} className="w-full max-w-2xl overflow-hidden rounded-[2rem] border border-cyan-300/25 bg-[#070b1d] shadow-2xl shadow-cyan-950/50" onClick={(event) => event.stopPropagation()}>
              <div className="relative overflow-hidden bg-[radial-gradient(circle_at_20%_0%,rgba(34,211,238,0.42),transparent_42%),radial-gradient(circle_at_90%_20%,rgba(168,85,247,0.4),transparent_44%),linear-gradient(135deg,#0b1024,#111827)] p-7 sm:p-9">
                <div className="pointer-events-none absolute right-5 top-5 select-none text-6xl font-black text-white/[0.06]">3D</div>
                <p className="relative text-xs font-black uppercase tracking-[0.24em] text-cyan-200">@{selectedRepo.owner?.login || "iir20"} · Public repository</p>
                <h3 className="relative mt-3 break-words text-3xl font-black text-white sm:text-5xl">{selectedRepo.name}</h3>
                <p className="relative mt-4 max-w-xl leading-7 text-slate-300">{selectedRepo.description || "Public project repository — explore the code, commits and project history on GitHub."}</p>
              </div>
              <div className="p-7 sm:p-9">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {[
                    [selectedRepo.language || "—", "Language"],
                    [selectedRepo.stargazers_count || 0, "Stars"],
                    [selectedRepo.forks_count || 0, "Forks"],
                    [selectedRepo.open_issues_count || 0, "Open issues"],
                  ].map(([value, label]) => (
                    <div key={label} className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-center">
                      <p className="break-words font-black text-white">{value}</p>
                      <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-500">{label}</p>
                    </div>
                  ))}
                </div>
                <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
                  <div className="rounded-2xl bg-white/[0.04] p-4"><dt className="font-bold text-slate-500">Last updated</dt><dd className="mt-1 font-black text-white">{new Date(selectedRepo.pushed_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</dd></div>
                  <div className="rounded-2xl bg-white/[0.04] p-4"><dt className="font-bold text-slate-500">Repository size</dt><dd className="mt-1 font-black text-white">{selectedRepo.size ? `${(selectedRepo.size / 1024).toFixed(1)} MB` : "—"}</dd></div>
                </dl>
                {selectedRepo.topics?.length ? (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {selectedRepo.topics.map((topic) => <span key={topic} className="rounded-full bg-cyan-300/10 px-3 py-1.5 text-xs font-bold text-cyan-200">#{topic}</span>)}
                  </div>
                ) : null}
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={selectedRepo.html_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-5 py-3 font-black text-slate-950 hover:bg-cyan-200"><Github size={18} /> Open GitHub</a>
                  {selectedRepo.homepage ? <a href={selectedRepo.homepage} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-emerald-300/40 px-5 py-3 font-black text-emerald-200 hover:bg-emerald-300/10">Open live site <ExternalLink size={16} /></a> : null}
                  <button type="button" onClick={() => setSelectedRepo(null)} className="rounded-full border border-white/20 px-5 py-3 font-black text-white hover:bg-white/10">Close</button>
                </div>
              </div>
            </motion.article>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <footer className="relative z-10 overflow-hidden border-t border-white/10 bg-[linear-gradient(135deg,rgba(29,78,216,0.72),rgba(5,8,22,0.98)_58%)] px-4 pb-8 pt-14 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <p className="select-none overflow-hidden whitespace-nowrap text-[18vw] font-black uppercase leading-[0.74] tracking-[-0.08em] text-white" aria-hidden="true">RATUL</p>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6 text-sm text-slate-300">
            <p>© {year} Ismail Ibna Ratul · Savar, Dhaka · {localTime} BST</p>
            <p className="font-semibold text-cyan-200">Open to graphic, packaging & digital design opportunities</p>
          </div>
        </div>
        <div className="mx-auto mt-5 flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-slate-400">
          <p>Built with React, Vite and Tailwind CSS.</p>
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
