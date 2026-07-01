import { useState, useEffect, useRef, useMemo } from "react"
import { Analytics } from "@vercel/analytics/react"
import { motion, useInView } from "motion/react"
import LoadingScreen from "./LoadingScreen";
import {
  Github, Linkedin, Mail, Phone, Download, ExternalLink,
  Code2, Server, Database, Terminal, Wrench, ChevronDown,
  Menu, X, Send,ArrowUp
} from "lucide-react"
import {
  Briefcase,
  Palette
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
"Home",
"About",
"Skills",
"Learning",
"Experience",
"Projects",
"Education",
"Contact"
]

const TYPING_TEXTS = [
  "Building Scalable Enterprise Applications",
  "CRM & SaaS Development Experience",
  "React • Node.js • MySQL Specialist",
  "Internship @ Chemito Infotech",
]

const SKILLS: Record<string, { name: string; level: number }[]> = {
  Frontend: [
    { name: "React.js", level: 90 },
    { name: "Next.js", level: 85 },
    { name: "HTML / CSS", level: 95 },
    { name: "JavaScript", level: 88 },
  ],
  Backend: [
    { name: "Node.js", level: 85 },
    { name: "Express.js", level: 82 },
    { name: "PHP", level: 70 },
  ],
  Database: [
    { name: "MySQL", level: 85 },
    { name: "MongoDB", level: 80 },
  ],
  Programming: [
    { name: "C / C++", level: 75 },
    { name: "Java", level: 70 },
    { name: "Python", level: 72 },
  ],
  Tools: [
    { name: "Git", level: 88 },
    { name: "VS Code", level: 95 },
    { name: "Postman", level: 85 },
  ],
}

const PROJECTS = [
  {
    title: "Chemito CRM",
     image:"/images/projects/crm_dashboard.png",
   badge:"🏢 Enterprise Project",
    githubFrontend: "https://github.com/prachibhopale02/CRM-Frontend",
githubBackend: "https://github.com/prachibhopale02/CRM-Backend",
    live: "http://crm.chemito.net",
    description:
      "Enterprise CRM system for managing customers, projects, orders, invoices, sales pipeline, follow-ups and production workflow.",
    tech: ["React", "Node.js", "Express", "MySQL"],
    features: [
      "Projects",
      "Orders",
      "Invoices",
      "Follow-ups",
      "Sales",
      "Production",
    ],
    gradientFrom: "rgba(34,211,238,0.2)",
    gradientTo: "rgba(20,184,166,0.2)",
  },

  {
    title: "Chemito Project Management",
     image:"/images/projects/project_management.png",
    badge: "💼 Business Management",
    githubFrontend: "https://github.com/prachibhopale02/CPMS-Frontend",
githubBackend: "https://github.com/prachibhopale02/CPMS-Backend",
    live: "http://114.143.225.58:7412/",
    description:
      "Project Management System with dashboards, calendar, workload tracking, discussions and notifications.",
    tech: ["React", "Node.js", "Express", "MySQL"],
    features: [
      "Tasks",
      "Calendar",
      "Dashboard",
      "Notifications",
      "Discussions",
      "Workload",
    ],
    gradientFrom: "rgba(167,139,250,0.2)",
    gradientTo: "rgba(139,92,246,0.2)",
  },

  {
    title: "Personal Memory Vault",
     image:"/images/projects/personal_memory_vault.png",
    badge: "🚀 Personal Project",
    githubFrontend: "https://github.com/prachibhopale02/PMV-Frontend",
githubBackend: "https://github.com/prachibhopale02/PMV-Backend",
    live: "https://personal-memory-vault.vercel.app/",
    description:
      "A secure web application to organize and preserve personal memories with an elegant user experience.",
    tech: ["React", "Node.js", "MongoDB"],
    features: [
      "Authentication",
      "Memory Storage",
      "Categories",
      "Responsive UI",
    ],
    gradientFrom: "rgba(56,189,248,0.2)",
    gradientTo: "rgba(37,99,235,0.2)",
  },

  {
    title: "EscapeVerse",
     image:"/images/projects/escapeverse.png",
    badge: "🎮 Interactive Game",
    githubFrontend: "https://github.com/prachibhopale02/escapeverse",
githubBackend: "",
    live: "https://escapeverse-frontend-one.vercel.app/",
    description:
      "Interactive escape room game featuring engaging puzzles, immersive gameplay and responsive design.",
    tech: ["React", "JavaScript"],
    features: [
      "Puzzle Game",
      "Responsive",
      "Interactive UI",
      "Game Logic",
    ],
    gradientFrom: "rgba(255,100,120,0.2)",
    gradientTo: "rgba(255,170,70,0.2)",
  },

  {
    title: "Job Portal Website",
    icon: <Briefcase size={60} />,
    image:"",
    badge: "🎓 Academic Project",
   githubFrontend: "",
githubBackend: "",
    live: "",
    description:
      "A comprehensive job portal enabling employers to post jobs and candidates to apply online.",
    tech: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
    features: [
      "Job Posting",
      "Applications",
      "Authentication",
      "Admin Panel",
      "Profile Management",
    ],
    gradientFrom: "rgba(56,189,248,0.2)",
    gradientTo: "rgba(37,99,235,0.2)",
  },

  {
    title: "Online Art Gallery",
   icon: <Palette size={60} />,
    image:"",
    badge: "🎓 Academic Project",
    githubFrontend: "",
githubBackend: "",
    live: "",
    description:
      "Online platform where users can browse artworks and place orders through an intuitive interface.",
    tech: ["HTML", "CSS", "PHP", "MySQL"],
    features: [
      "Gallery",
      "Orders",
      "Responsive Design",
    ],
    gradientFrom: "rgba(139,92,246,0.2)",
    gradientTo: "rgba(219,39,119,0.2)",
  },
]

const EDUCATION = [
  {
    degree: "M.Sc Computer Science",
    institution: "Savitribai Phule Pune University",
    period: "2024 – Present",
    detail: "Currently pursuing postgraduate studies",
    active: true,
  },
  {
    degree: "B.Sc Computer Science",
    institution: "Savitribai Phule Pune University",
    period: "2021 – 2024",
    detail: "CGPA: 7.86",
    active: false,
  },
  {
    degree: "HSC (12th Grade)",
    institution: "Maharashtra State Board",
    period: "2021",
    detail: "86.17%",
    active: false,
  },
  {
    degree: "SSC (10th Grade)",
    institution: "Maharashtra State Board",
    period: "2019",
    detail: "89.80%",
    active: false,
  },
]

const FLOAT_TECH = [
  { label: "React", emoji: "⚛️" },
  { label: "Node.js", emoji: "🟢" },
  { label: "JS", emoji: "🟨" },
  { label: "MySQL", emoji: "🗄️" },
  { label: "MongoDB", emoji: "🍃" },
  { label: "Git", emoji: "🔧" },
]
const SOCIALS = [
  {
    icon: <Github size={17} />,
    href: "https://github.com/prachibhopale02",
    label: "GitHub",
  },
  {
    icon: <Linkedin size={17} />,
    href: "https://www.linkedin.com/in/prachi-bhopale-3741a02a7",
    label: "LinkedIn",
  },
  {
    icon: <Mail size={17} />,
    href: "mailto:prachibhopale2113@gmail.com",
    label: "Email",
  },
]
// ─── Hooks ───────────────────────────────────────────────────────────────────

function useTyping(texts: string[], speed = 75, pause = 2200) {
  const [displayed, setDisplayed] = useState("")
  const [ti, setTi] = useState(0)
  const [ci, setCi] = useState(0)
  const [del, setDel] = useState(false)

  useEffect(() => {
    const current = texts[ti]
    let t: ReturnType<typeof setTimeout>
    if (!del && ci < current.length) {
      t = setTimeout(() => setCi(c => c + 1), speed)
    } else if (!del && ci === current.length) {
      t = setTimeout(() => setDel(true), pause)
    } else if (del && ci > 0) {
      t = setTimeout(() => setCi(c => c - 1), speed / 2)
    } else {
      setDel(false)
      setTi(i => (i + 1) % texts.length)
    }
    setDisplayed(current.slice(0, ci))
    return () => clearTimeout(t)
  }, [ci, del, ti, texts, speed, pause])

  return displayed
}

function useScrollProgress() {
  const [p, setP] = useState(0)
  useEffect(() => {
    const fn = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      setP(total > 0 ? window.scrollY / total : 0)
    }
    window.addEventListener("scroll", fn, { passive: true })
    return () => window.removeEventListener("scroll", fn)
  }, [])
  return p
}

// ─── Shared UI ───────────────────────────────────────────────────────────────

function GlassCard({ children, className = "", style = {}, ...rest }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-3xl ${className}`}
      style={{
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1px solid rgba(56,189,248,0.15)",
        boxShadow: "0 8px 32px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.04)",
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  )
}

function SectionTitle({ children, subtitle }: { children: React.ReactNode; subtitle?: string }) {
  return (
    <div className="text-center mb-16">
      <h2
        className="text-4xl md:text-5xl font-bold mb-3"
        style={{
          fontFamily: "'Outfit', sans-serif",
          background: "linear-gradient(135deg, #38bdf8 0%, #8b5cf6 60%, #22d3ee 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        {children}
      </h2>
      {subtitle && <p className="text-slate-400 text-base">{subtitle}</p>}
      <div className="flex items-center justify-center gap-2 mt-5">
        <div className="w-16 h-px" style={{ background: "linear-gradient(90deg, transparent, #38bdf8)" }} />
        <div className="w-2 h-2 rounded-full" style={{ background: "#38bdf8", boxShadow: "0 0 8px #38bdf8" }} />
        <div className="w-16 h-px" style={{ background: "linear-gradient(90deg, #38bdf8, transparent)" }} />
      </div>
    </div>
  )
}

function RevealSection({ children, id, className = "" }: { children: React.ReactNode; id: string; className?: string }) {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })
  return (
    <motion.section
      id={id}
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: "easeOut" }}
      className={`relative z-10 ${className}`}
    >
      {children}
    </motion.section>
  )
}

// ─── Background ──────────────────────────────────────────────────────────────

function Background() {
  const stars = useMemo(
    () =>
      Array.from({ length: 70 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 2 + 0.5,
        dur: Math.random() * 3 + 2,
        delay: Math.random() * 6,
      })),
    []
  )

  return (
    <div className="fixed inset-0 z-0 overflow-hidden" style={{ background: "#050816" }}>
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(56,189,248,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.12) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* Aurora blobs */}
      <div
        className="absolute rounded-full"
        style={{
          width: 600,
          height: 600,
          background: "radial-gradient(circle, rgba(56,189,248,0.12) 0%, transparent 70%)",
          top: "-10%",
          left: "5%",
          filter: "blur(80px)",
          animation: "blob1 9s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 500,
          height: 500,
          background: "radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)",
          top: "40%",
          right: "5%",
          filter: "blur(80px)",
          animation: "blob2 12s ease-in-out infinite",
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: 400,
          height: 400,
          background: "radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 70%)",
          bottom: "10%",
          left: "35%",
          filter: "blur(80px)",
          animation: "blob3 15s ease-in-out infinite",
        }}
      />
      {/* Stars */}
      {stars.map(s => (
        <div
          key={s.id}
          className="absolute rounded-full bg-white"
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            width: s.size,
            height: s.size,
            animation: `twinkle ${s.dur}s ${s.delay}s ease-in-out infinite alternate`,
          }}
        />
      ))}
    </div>
  )
}

function CursorGlow() {
  const [pos, setPos] = useState({ x: -400, y: -400 })
  useEffect(() => {
    const fn = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener("mousemove", fn)
    return () => window.removeEventListener("mousemove", fn)
  }, [])
  return (
    <div
      className="fixed z-10 pointer-events-none"
      style={{
        width: 500,
        height: 500,
        borderRadius: "50%",
        background: "radial-gradient(circle, rgba(56,189,248,0.05) 0%, transparent 70%)",
        left: pos.x - 250,
        top: pos.y - 250,
        transition: "left 0.12s ease, top 0.12s ease",
      }}
    />
  )
}

// ─── Navbar ───────────────────────────────────────────────────────────────────

function Navbar({ progress }: { progress: number }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("home")

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", fn, { passive: true })
    return () => window.removeEventListener("scroll", fn)
  }, [])
useEffect(() => {
  const handleScroll = () => {
    NAV_LINKS.forEach((id) => {
      const el = document.getElementById(id.toLowerCase())
      if (!el) return

      const rect = el.getBoundingClientRect()

      if (rect.top <= 120 && rect.bottom >= 120) {
        setActive(id)
      }
    })
  }

  window.addEventListener("scroll", handleScroll)
  return () => window.removeEventListener("scroll", handleScroll)
}, [])

  const go = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" })
    setOpen(false)
  }

  return (
    <>
      <div
        className="fixed top-0 left-0 z-50 h-0.5 transition-all duration-100"
        style={{
          width: `${progress * 100}%`,
          background: "linear-gradient(90deg, #38bdf8, #8b5cf6, #22d3ee)",
          boxShadow: "0 0 10px rgba(34,211,238,0.6)"
        }}
      />
      <nav
        className="fixed top-0 left-0 right-0 z-40 transition-all duration-300"
        style={{
  background: scrolled ? "rgba(5,8,22,0.7)" : "transparent",
  backdropFilter: scrolled ? "blur(28px)" : "none",
  WebkitBackdropFilter: scrolled ? "blur(28px)" : "none",
  borderBottom: scrolled ? "1px solid rgba(56,189,248,0.15)" : "none",
  
}}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => go("home")}
            className="w-10 h-10 rounded-full overflow-hidden"
            style={{
              fontFamily: "'Outfit', sans-serif",
              background: "linear-gradient(135deg, #38bdf8, #8b5cf6)",
              boxShadow: "0 0 20px rgba(56,189,248,0.4)",
            }}
          >
           <img
  src="/images/icon.png"
  alt="logo"
  className="w-full h-full object-cover"
/>
          </button>

          <div className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map(l => (
              <button
                key={l}
                onClick={() => go(l)}
               className={`text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors ${
  active === l ? "text-cyan-400" : "text-slate-300"
}`}
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {l}
              </button>
            ))}
          </div>

          <a
  href="/resume.pdf"
  download="Prachi_Bhopale_Resume.pdf"
  className="hidden md:block"
>
  <button
    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all hover:scale-105 hover:shadow-lg"
    style={{
      background: "linear-gradient(135deg, rgba(56,189,248,0.12), rgba(139,92,246,0.12))",
      border: "1px solid rgba(56,189,248,0.25)",
      color: "#38bdf8",
    }}
  >
    <Download size={13} />
    Resume
  </button>
</a>

          <button className="md:hidden text-slate-300" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {open && (
          <div
            className="md:hidden px-6 pb-6 flex flex-col gap-1 animate-fadeIn"
            style={{ background: "rgba(5,8,22,0.97)", backdropFilter: "blur(24px)" }}
          >
            {NAV_LINKS.map(l => (
              <button
                key={l}
                onClick={() => go(l)}
                className="text-slate-300 text-left py-3 text-sm border-b"
                style={{ borderColor: "rgba(255,255,255,0.06)" }}
              >
                {l}
              </button>
            ))}
          </div>
        )}
      </nav>
    </>
  )
}

// ─── Hero ────────────────────────────────────────────────────────────────────

function Hero() {
  const typed = useTyping(TYPING_TEXTS)

  return (
    <section id="home" className="relative z-10 min-h-screen flex items-center pt-24 pb-16 px-6">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-sky-400 text-base font-medium tracking-widest uppercase mb-3"
              style={{ fontFamily: "'JetBrains Mono', monospace" }}
            >
              Hello, I&apos;m
            </motion.p>

            <h1
              className="text-5xl sm:text-6xl lg:text-7xl font-black leading-tight mb-4"
              style={{
                fontFamily: "'Outfit', sans-serif",
                background: "linear-gradient(135deg, #ffffff 20%, #38bdf8 60%, #8b5cf6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Prachi<br />Bhopale
            </h1>
              <div
  className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
  style={{
    background: "rgba(34,197,94,0.12)",
    border: "1px solid rgba(34,197,94,0.25)",
  }}
>
  <span
    style={{
      width: 10,
      height: 10,
      borderRadius: "50%",
      background: "#22c55e",
      boxShadow: "0 0 10px #22c55e",
    }}
  />
  <span
    className="text-sm font-medium"
    style={{ color: "#86efac" }}
  >
    Available for Full-Time Opportunities
  </span>
</div>
            <p
              className="text-xl font-semibold mb-4 text-slate-300"
              style={{ color: "#94a3b8", fontFamily: "'Outfit', sans-serif" }}
            >
              Full Stack Developer | React • Node.js • MySQL
            </p>

            <div className="flex items-center gap-2 h-8 mb-7">
              <span className="text-sky-400 font-mono text-sm">›</span>
              <span
                className="text-slate-300 text-sm"
                style={{ fontFamily: "'JetBrains Mono', monospace" }}
              >
                {typed}
              </span>
              <span
                className="w-0.5 h-4 animate-pulse"
                style={{ background: "#38bdf8" }}
              />
            </div>

            <p className="text-slate-400 leading-relaxed mb-8 max-w-lg text-sm">
Full Stack Developer with hands-on internship experience building enterprise CRM and project management systems. Skilled in React, Node.js, Express, and MySQL. Currently pursuing M.Sc. Computer Science and seeking full-time opportunities.
</p>

            <div className="flex flex-wrap gap-3">
              <a
  href="/resume.pdf"
  download="Prachi_Bhopale_Resume.pdf"
>
  <HeroBtn primary>
    <Download size={15} />
    Download Resume
  </HeroBtn>
</a>
              <HeroBtn onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}>
                Contact Me
              </HeroBtn>
              <IconBtn href="https://github.com/prachibhopale02"><Github size={17} /></IconBtn>
              <IconBtn href="https://www.linkedin.com/in/prachi-bhopale-3741a02a7"><Linkedin size={17} /></IconBtn>
            </div>

            <motion.button
              className="flex items-center gap-2 text-slate-500 hover:text-cyan-400 mt-14 transition-colors cursor-pointer"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              onClick={() => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" })}
            >
              <ChevronDown size={18} />
              <span className="text-xs tracking-widest uppercase" style={{ fontFamily: "'JetBrains Mono', monospace" }}>
                Scroll
              </span>
            </motion.button>
          </motion.div>

          {/* Right — Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="flex justify-center items-center relative"
          >
            <div className="relative w-72 h-72 flex items-center justify-center">
              {/* Outer rings */}
              {[280, 240, 200].map((size, i) => (
                <div
                  key={size}
                  className="absolute rounded-full"
                  style={{
                    width: size,
                    height: size,
                    border: `1px solid rgba(56,189,248,${0.08 + i * 0.06})`,
                    animation: `ringRotate ${14 + i * 5}s linear infinite ${i % 2 !== 0 ? "reverse" : ""}`,
                  }}
                />
              ))}

              {/* Floating tech badges */}
              {FLOAT_TECH.map((tech, i) => {
                const angle = (i / FLOAT_TECH.length) * 2 * Math.PI - Math.PI / 2
                const r = 150
                const bx = Math.cos(angle) * r
                const by = Math.sin(angle) * r
                return (
                  <motion.div
                    key={tech.label}
                    className="absolute flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium transition-transform hover:scale-110"
                    style={{
                      left: `calc(50% + ${bx}px - 28px)`,
                      top: `calc(50% + ${by}px - 14px)`,
                      background: "rgba(255,255,255,0.07)",
                      backdropFilter: "blur(12px)",
                      border: "1px solid rgba(56,189,248,0.18)",
                      color: "#38bdf8",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                    animate={{ y: [0, -7, 0] }}
                    transition={{
                      duration: 3 + i * 0.35,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.25,
                    }}
                  >
                    <span>{tech.emoji}</span>
                    <span>{tech.label}</span>
                  </motion.div>
                )
              })}

              {/* Avatar circle */}
              <div
                className="relative w-36 h-36 rounded-full overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, rgba(56,189,248,0.15), rgba(139,92,246,0.15))",
                  border: "2px solid rgba(56,189,248,0.35)",
                  boxShadow: "0 0 60px rgba(56,189,248,0.18), 0 0 30px rgba(139,92,246,0.15), inset 0 0 40px rgba(56,189,248,0.05)",
                }}
              >
                <span
                  className="text-5xl font-black select-none"
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    background: "linear-gradient(135deg, #38bdf8, #8b5cf6)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  <img
  src="/images/icon.png"
  alt="Prachi"
  className="w-full h-full object-cover rounded-full"
/>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function HeroBtn({
  children,
  primary,
  onClick,
}: {
  children: React.ReactNode
  primary?: boolean
  onClick?: () => void
}) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200"
      style={
        primary
          ? {
              background: "linear-gradient(135deg, #38bdf8, #8b5cf6)",
              color: "white",
              boxShadow: "0 4px 20px rgba(56,189,248,0.3)",
            }
          : {
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(56,189,248,0.25)",
              color: "#38bdf8",
              backdropFilter: "blur(10px)",
            }
      }
      onMouseEnter={e => {
        e.currentTarget.style.transform = "translateY(-2px)"
        if (primary) e.currentTarget.style.boxShadow = "0 8px 30px rgba(56,189,248,0.45)"
        else e.currentTarget.style.background = "rgba(56,189,248,0.1)"
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = "translateY(0)"
        if (primary) e.currentTarget.style.boxShadow = "0 4px 20px rgba(56,189,248,0.3)"
        else e.currentTarget.style.background = "rgba(255,255,255,0.05)"
      }}
    >
      {children}
    </button>
  )
}

function IconBtn({ children, href }: { children: React.ReactNode; href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-200"
      style={{
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
        color: "#94a3b8",
      }}
      onMouseEnter={e => {
        e.currentTarget.style.color = "white"
        e.currentTarget.style.borderColor = "rgba(56,189,248,0.4)"
        e.currentTarget.style.background = "rgba(56,189,248,0.1)"
      }}
      onMouseLeave={e => {
        e.currentTarget.style.color = "#94a3b8"
        e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"
        e.currentTarget.style.background = "rgba(255,255,255,0.05)"
      }}
    >
      {children}
    </a>
  )
}

// ─── About ───────────────────────────────────────────────────────────────────

function About() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: "-80px" })

const stats = [
  { value: "6+", label: "Full Stack Projects" },
  { value: "6 Months", label: "Enterprise Internship" },
  { value: "10+", label: "Technologies Used" },
  { value: "M.Sc", label: "Computer Science" },
]

  return (
    <RevealSection id="about" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Who I am and what drives me">About Me</SectionTitle>

        <div ref={ref} className="grid md:grid-cols-2 gap-12 items-center">
          {/* Illustration + stats */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="p-8">
              {/* Code art */}
              <div
                className="rounded-2xl h-44 flex items-center justify-center mb-8 relative overflow-hidden"
                style={{ background: "rgba(56,189,248,0.03)" }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(56,189,248,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.06) 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                  }}
                />
                <span
                  className="text-7xl font-black relative z-10 select-none"
                  style={{
                    fontFamily: "'Outfit', sans-serif",
                    background: "linear-gradient(135deg, rgba(56,189,248,0.7), rgba(139,92,246,0.7))",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    filter: "drop-shadow(0 0 20px rgba(56,189,248,0.2))",
                  }}
                >
                  {"</>"}
                </span>
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1.5 h-1.5 rounded-full"
                    style={{
                      background: i % 2 === 0 ? "#38bdf8" : "#8b5cf6",
                      opacity: 0.5,
                      left: `${12 + i * 16}%`,
                      top: `${25 + (i % 3) * 22}%`,
                      animation: `twinkle ${2 + i * 0.4}s ${i * 0.3}s ease-in-out infinite alternate`,
                    }}
                  />
                ))}
              </div>

              <div className="grid grid-cols-2 gap-4">
                {stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, scale: 0.7 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                    className="rounded-2xl p-4 text-center"
                    style={{
                      background: "rgba(56,189,248,0.05)",
                      border: "1px solid rgba(56,189,248,0.1)",
                    }}
                  >
                    <div
                      className="text-2xl font-black"
                      style={{
                        fontFamily: "'Outfit', sans-serif",
                        background: "linear-gradient(135deg, #38bdf8, #8b5cf6)",
                        WebkitBackgroundClip: "text",
                        WebkitTextFillColor: "transparent",
                      }}
                    >
                      {s.value}
                    </div>
                    <div className="text-slate-400 text-xs mt-1">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </GlassCard>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3
              className="text-2xl font-bold mb-6"
              style={{ fontFamily: "'Outfit', sans-serif", color: "#38bdf8" }}
            >
              Turning Ideas into Scalable Web Applications
            </h3>
            <p className="text-slate-300 leading-relaxed mb-5 text-sm">
I'm Prachi Bhopale, a Full Stack Developer passionate about building modern, scalable, and user-friendly web applications. I have hands-on experience developing enterprise applications during my internship at Chemito Infotech, where I worked on CRM and Project Management systems using React, Node.js, .NET, and MySQL.
</p>

<p className="text-slate-400 leading-relaxed mb-8 text-sm">
I focus on building scalable backend systems and clean UI experiences. I enjoy solving real-world problems through full stack development and continuously improving my engineering skills through projects and internships.
</p>
            <div className="flex flex-wrap gap-2">
              {[
"React",
"Node.js",
"Express.js",
"MySQL",
"MongoDB",
"Tailwind CSS",
"JavaScript",
"TypeScript",
"Git"
].map(t => (
                <span
                  key={t}
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: "rgba(56,189,248,0.08)",
                    border: "1px solid rgba(56,189,248,0.18)",
                    color: "#38bdf8",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
  <div
    className="rounded-xl px-4 py-3"
    style={{
      background: "rgba(255,255,255,.03)",
      border: "1px solid rgba(255,255,255,.08)",
    }}
  >
    📍 Maharashtra , India
  </div>

  <div
    className="rounded-xl px-4 py-3"
    style={{
      background: "rgba(255,255,255,.03)",
      border: "1px solid rgba(255,255,255,.08)",
    }}
  >
    💼 Open to Full Stack Opportunities
  </div>
</div>
          </motion.div>
        </div>
      </div>
    </RevealSection>
  )
}

// ─── Skills ──────────────────────────────────────────────────────────────────

const CAT_ICONS: Record<string, React.ReactNode> = {
  Frontend: <Code2 size={15} />,
  Backend: <Server size={15} />,
  Database: <Database size={15} />,
  Programming: <Terminal size={15} />,
  Tools: <Wrench size={15} />,
}

function Skills() {
  const [active, setActive] = useState("Frontend")
  const cats = Object.keys(SKILLS)

  return (
    <RevealSection id="skills" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Technologies I work with">Skills & Stack</SectionTitle>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {cats.map(cat => {
            const on = active === cat
            return (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
                style={{
                  background: on
                    ? "linear-gradient(135deg, rgba(56,189,248,0.18), rgba(139,92,246,0.18))"
                    : "rgba(255,255,255,0.03)",
                  border: `1px solid ${on ? "rgba(56,189,248,0.35)" : "rgba(255,255,255,0.07)"}`,
                  color: on ? "#38bdf8" : "#64748b",
                  boxShadow: on ? "0 0 16px rgba(56,189,248,0.12)" : "none",
                }}
              >
                {CAT_ICONS[cat]}
                {cat}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl mx-auto">
          {SKILLS[active].map((skill, i) => (
            <SkillCard key={skill.name} skill={skill} index={i} />
          ))}
        </div>
      </div>
    </RevealSection>
  )
}

function SkillCard({ skill, index }: { skill: { name: string; level: number }; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [hov, setHov] = useState(false)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="rounded-2xl p-5 transition-all duration-300"
      style={{
        background: hov ? "rgba(56,189,248,0.07)" : "rgba(255,255,255,0.03)",
        border: `1px solid ${hov ? "rgba(56,189,248,0.28)" : "rgba(255,255,255,0.07)"}`,
       boxShadow: hov ? "0 0 12px rgba(56,189,248,0.5)" : "none",
        transform: hov ? "translateY(-4px)" : "translateY(0)",
        backdropFilter: "blur(10px)",
        transition: "all 0.25s ease",
cursor: "pointer",
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-white font-semibold text-sm" style={{ fontFamily: "'Outfit', sans-serif" }}>
          {skill.name}
        </span>
        <span
          className="text-xs font-mono font-bold"
          style={{ color: "#38bdf8", fontFamily: "'JetBrains Mono', monospace" }}
        >
          {skill.level}%
        </span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.07)" }}>
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: inView ? `${skill.level}%` : "0%",
            background: "linear-gradient(90deg, #38bdf8, #8b5cf6)",
            boxShadow: hov ? "0 0 8px rgba(56,189,248,0.7)" : "none",
            transitionDelay: `${index * 0.08}s`,
          }}
        />
      </div>
    </motion.div>
  )
}
function Learning() {
  const learning = [
    ".NET Core",
    "Azure",
    "Docker",
    "CI/CD",
    "Redis",
    "System Design"
  ]

  return (
    <RevealSection
  id="learning"
  className="py-20 px-6"
>
      <div className="max-w-6xl mx-auto">

        <SectionTitle subtitle="Always improving">
          Currently Learning
        </SectionTitle>

        <div className="flex flex-wrap justify-center gap-4">

          {learning.map(item => (

            <div
              key={item}
              className="px-5 py-3 rounded-xl"
              style={{
                background:"rgba(255,255,255,.03)",
                border:"1px solid rgba(255,255,255,.08)"
              }}
            >
              📘 {item}
            </div>

          ))}

        </div>

      </div>
    </RevealSection>
  )
}
// ─── Experience ───────────────────────────────────────────────────────────────

function Experience() {
 const items = [
  "Developed and maintained Enterprise CRM and Project Management applications.",
  "Built reusable React components for dashboards and business workflows.",
  "Integrated REST APIs using Node.js, Express.js and .NET.",
  "Implemented authentication and role-based access control.",
  "Worked with MySQL and MongoDB for data management.",
  "Collaborated with senior developers using Git and Agile methodology.",
  "Optimized application performance and fixed production issues.",
  "Participated in testing, debugging and deployment of new features.",
]

  return (
    <RevealSection id="experience" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="My professional journey">Experience</SectionTitle>

        <div className="max-w-3xl mx-auto">
          <div className="relative pl-8">
            <div
              className="absolute left-0 top-0 bottom-0 w-px"
              style={{ background: "linear-gradient(180deg, #38bdf8, #8b5cf6 60%, transparent)" }}
            />
            <div
              className="absolute -left-2 top-8 w-4 h-4 rounded-full"
              style={{
                background: "linear-gradient(135deg, #38bdf8, #8b5cf6)",
                boxShadow: "0 0 16px rgba(56,189,248,0.6)",
              }}
            />

            <GlassCard className="p-8 transition-all hover:shadow-[0_0_40px_rgba(56,189,248,0.12)]">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <h3
                    className="text-xl font-bold text-white mb-1"
                    style={{ fontFamily: "'Outfit', sans-serif" }}
                  >
                    Full Stack Developer Intern
                  </h3>
                  <a
  href="http://crm.chemito.net"
  target="_blank"
  rel="noopener noreferrer"
  className="text-sky-400 font-medium text-sm hover:underline"
>
  Chemito Infotech Pvt. Ltd.
</a>
                </div>
                <div className="flex items-center gap-2 mt-2 text-slate-400 text-xs">
  📍 Nashik, Maharashtra
</div>
                <span
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: "rgba(56,189,248,0.1)",
                    border: "1px solid rgba(56,189,248,0.2)",
                    color: "#38bdf8",
                    fontFamily: "'JetBrains Mono', monospace",
                  }}
                >
                  Jan 2025 – Jun 2025 • 6 Months
                </span>
              </div>

              <div className="space-y-3 mb-7">
                {items.map((r, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-start gap-3"
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                      style={{ background: "#38bdf8" }}
                    />
                    <p className="text-slate-300 text-sm leading-relaxed">{r}</p>
                  </motion.div>
                ))}
              </div>
              
              <div className="flex flex-wrap gap-2">
                {["React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "MySQL", "Git"].map(t => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg text-xs"
                    style={{
                      background: "rgba(139,92,246,0.08)",
                      border: "1px solid rgba(139,92,246,0.18)",
                      color: "#a78bfa",
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </RevealSection>
  )
}

// ─── Projects ─────────────────────────────────────────────────────────────────

function Projects() {
 

  const featuredProjects = PROJECTS.filter(
  p =>
    p.title === "Chemito CRM" ||
    p.title === "Chemito Project Management" ||
    p.title === "Personal Memory Vault" ||
    p.title === "EscapeVerse"
)

  const otherProjects = PROJECTS.filter(
    p =>
      p.title === "Job Portal Website" ||
      p.title === "Online Art Gallery"
  )

  return (
    <RevealSection id="projects" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">

        <SectionTitle
          subtitle="Enterprise & Personal Development Projects"
        >
          My Projects
        </SectionTitle>
        <h3 className="text-3xl font-bold text-white mt-20 mb-8">
           🚀 Production-Level Projects
        </h3>

       <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-7">
          {featuredProjects.map((p, i) => (
            <ProjectCard
              key={p.title}
              project={p}
              index={i}
            />
          ))}
        </div>

        <h3 className="text-3xl font-bold text-white mt-20 mb-8">
           🎓 Academic & Learning Projects
        </h3>

        <div className="grid md:grid-cols-2 xl:grid-cols-3">
          {otherProjects.map((p, i) => (
            <ProjectCard
              key={p.title}
              project={p}
              index={i}
            />
          ))}
        </div>

      </div>
    </RevealSection>
  )
}
function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[0]
  index: number
}){
  const [hov, setHov] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12 }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="rounded-3xl overflow-hidden transition-all duration-300"
      style={{
        background: "rgba(255,255,255,0.03)",
        border: `1px solid ${hov ? "rgba(56,189,248,0.28)" : "rgba(255,255,255,0.07)"}`,
        boxShadow: hov
  ? "0 30px 80px rgba(0,0,0,0.5), 0 0 35px rgba(56,189,248,0.12)"
  : "0 8px 32px rgba(0,0,0,0.25)",
        transform: hov ? "translateY(-7px)" : "translateY(0)",
        backdropFilter: "blur(12px)",
      }}
    >
      {/* Banner */}
      <div
        className="h-36 flex items-center justify-center relative overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${project.gradientFrom}, ${project.gradientTo})`,
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(56,189,248,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.05) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {project.image ? (
  <img
    src={project.image}
    alt={project.title}
    className="absolute inset-0 w-full h-full object-cover"
  />
) : (
  <div className="flex items-center justify-center w-full h-full">
    <span className="text-6xl">{project.icon}</span>
  </div>
)}
      </div>

      <div className="p-6">
        <h3
          className="text-lg font-bold text-white mb-2"
          style={{ fontFamily: "'Outfit', sans-serif" }}
        >
          {project.title}
        </h3>
        <div className="mb-4">
  <span
    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium"
    style={{
      background: "rgba(56,189,248,0.08)",
      border: "1px solid rgba(56,189,248,0.18)",
      color: "#38bdf8",
      fontFamily: "'JetBrains Mono'",
      transition: "all 0.2s ease"
    }}
  >
    {project.badge}
  </span>
</div>
        <p className="text-slate-400 text-sm leading-relaxed mb-4">{project.description}</p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.features.map(f => (
            <span
              key={f}
              className="text-xs px-2 py-0.5 rounded-full"
              style={{
                background: "rgba(56,189,248,0.04)",
                border: "1px solid rgba(56,189,248,0.1)",
                color: "#64748b",
              }}
            >
              {f}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-1.5 mb-6">
          {project.tech.map(t => (
            <span
              key={t}
              className="text-xs px-2 py-0.5 rounded-lg font-mono"
              style={{
                background: "rgba(139,92,246,0.08)",
                border: "1px solid rgba(139,92,246,0.18)",
                color: "#a78bfa",
                fontFamily: "'JetBrains Mono', monospace",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3">

  {project.githubFrontend && (
  <a
    href={project.githubFrontend}
    target="_blank"
    rel="noopener noreferrer"
  >
    <ProjBtn
      icon={<Github size={12} />}
      color="sky"
    >
      Frontend
    </ProjBtn>
  </a>
)}

{project.githubBackend && (
  <a
    href={project.githubBackend}
    target="_blank"
    rel="noopener noreferrer"
  >
    <ProjBtn
      icon={<Github size={12} />}
      color="violet"
    >
      Backend
    </ProjBtn>
  </a>
)}

  {project.live && (
    <a
      href={project.live}
      target="_blank"
      rel="noopener noreferrer"
    >
      <ProjBtn
        icon={<ExternalLink size={12} />}
        color="violet"
      >
        Live Demo
      </ProjBtn>
    </a>
  )}

</div>
      </div>
    </motion.div>
  )
}

function ProjBtn({ children, icon, color }: { children: React.ReactNode; icon: React.ReactNode; color: "sky" | "violet" }) {
  const c = color === "sky"
    ? { bg: "rgba(56,189,248,0.08)", bgh: "rgba(56,189,248,0.16)", border: "rgba(56,189,248,0.18)", text: "#38bdf8" }
    : { bg: "rgba(139,92,246,0.08)", bgh: "rgba(139,92,246,0.16)", border: "rgba(139,92,246,0.18)", text: "#a78bfa" }
  return (
    <button
      className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium transition-all hover:scale-105 active:scale-95"
      style={{ background: c.bg, border: `1px solid ${c.border}`, color: c.text }}
      onMouseEnter={e => { e.currentTarget.style.background = c.bgh }}
      onMouseLeave={e => { e.currentTarget.style.background = c.bg }}
    >
      {icon}{children}
    </button>
  )
}

// ─── Education ────────────────────────────────────────────────────────────────

function Education() {
  return (
    <RevealSection id="education" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="My academic background">Education</SectionTitle>

        <div className="max-w-2xl mx-auto">
          <div className="relative pl-8 space-y-5">
            <div
              className="absolute left-0 top-0 bottom-0 w-px"
              style={{ background: "linear-gradient(180deg, #38bdf8, #8b5cf6 70%, transparent)" }}
            />
            {EDUCATION.map((edu, i) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: i * 0.12 }}
                className="relative"
              >
                <div
                  className="absolute -left-10 top-5 rounded-full"
                  style={{
                    width: edu.active ? 14 : 10,
                    height: edu.active ? 14 : 10,
                    background: edu.active
                      ? "linear-gradient(135deg, #38bdf8, #8b5cf6)"
                      : "rgba(56,189,248,0.3)",
                    boxShadow: edu.active ? "0 0 14px rgba(56,189,248,0.6)" : "none",
                    border: edu.active ? "none" : "1px solid rgba(56,189,248,0.35)",
                    top: edu.active ? "18px" : "20px",
                  }}
                />
                <GlassCard className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3
                        className="font-bold text-white mb-0.5 text-sm"
                        style={{ fontFamily: "'Outfit', sans-serif" }}
                      >
                        {edu.degree}
                      </h3>
                      <p className="text-sky-400 text-xs">{edu.institution}</p>
                      <p className="text-slate-400 text-xs mt-1">{edu.detail}</p>
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-full text-xs font-mono flex-shrink-0"
                      style={{
                        background: "rgba(56,189,248,0.07)",
                        border: "1px solid rgba(56,189,248,0.14)",
                        color: "#38bdf8",
                        fontFamily: "'JetBrains Mono', monospace",
                      }}
                    >
                      {edu.period}
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </RevealSection>
  )
}

// ─── Contact ─────────────────────────────────────────────────────────────────

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" })
  const [sent, setSent] = useState(false)

 const submit = (e: React.FormEvent) => {
  e.preventDefault();

  const text =
`Hello Prachi,

Name: ${form.name}
Email: ${form.email}

Message:
${form.message}`;

  const url = `https://wa.me/917774033057?text=${encodeURIComponent(text)}`;

  window.open(url, "_blank");

  setForm({
    name: "",
    email: "",
    message: "",
  });
}

  const info = [
  {
    icon: <Mail size={16} />,
    label: "Email",
    value: "prachibhopale2113@gmail.com",
    link: "mailto:prachibhopale2113@gmail.com",
  },
  {
    icon: <Phone size={16} />,
    label: "Phone",
    value: "+91 7774033057",
    link: "tel:+917774033057",
  },
  {
    icon: <Linkedin size={16} />,
    label: "LinkedIn",
    value: "linkedin.com/in/prachi-bhopale-3741a02a7",
    link: "https://www.linkedin.com/in/prachi-bhopale-3741a02a7",
  },
  {
    icon: <Github size={16} />,
    label: "GitHub",
    value: "github.com/prachibhopale02",
    link: "https://github.com/prachibhopale02",
  },
];

  return (
    <RevealSection id="contact" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <SectionTitle subtitle="Get in touch">Contact Me</SectionTitle>

        <div className="grid md:grid-cols-2 gap-8">
          <GlassCard className="p-8">
            <h3
              className="text-xl font-bold text-white mb-2"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {"Let's Build Something Amazing Together"}
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">
              {"I am currently seeking Full Stack Developer opportunities and would love to discuss exciting projects, collaborations, or career opportunities. Feel free to reach out—I look forward to connecting with you."}
            </p>
            <div className="space-y-3">
              {info.map(item => (
                <div
                  key={item.label}
                  className="flex items-center gap-4 p-4 rounded-2xl transition-all cursor-pointer"
                  style={{
                    background: "rgba(56,189,248,0.04)",
                    border: "1px solid rgba(56,189,248,0.1)",
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.background = "rgba(56,189,248,0.08)"
                    e.currentTarget.style.borderColor = "rgba(56,189,248,0.22)"
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.background = "rgba(56,189,248,0.04)"
                    e.currentTarget.style.borderColor = "rgba(56,189,248,0.1)"
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{
                      background: "linear-gradient(135deg, rgba(56,189,248,0.18), rgba(139,92,246,0.18))",
                      color: "#38bdf8",
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-slate-500 text-xs">{item.label}</p>
                    <a
  href={item.link}
  target={item.label === "LinkedIn" || item.label === "GitHub" ? "_blank" : undefined}
  rel={item.label === "LinkedIn" || item.label === "GitHub" ? "noopener noreferrer" : undefined}
  className="text-slate-300 text-sm font-medium hover:text-sky-400 transition-colors break-all"
  style={{ textDecoration: "none" }}
>
  {item.value}
</a>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="p-8">
            <h3
              className="text-xl font-bold text-white mb-6"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              Send a Message
            </h3>
            <form onSubmit={submit} className="space-y-4">
              {[
                { key: "name", label: "Your Name", type: "text", placeholder: "Your Full Name" },
                { key: "email", label: "Email Address", type: "email", placeholder: "Enter Your Email" },
              ].map(f => (
                <div key={f.key}>
                  <label className="block text-slate-400 text-xs mb-2 uppercase tracking-wider">{f.label}</label>
                  <input
                    type={f.type}
                    placeholder={f.placeholder}
                    value={form[f.key as keyof typeof form]}
                    onChange={e => setForm(prev => ({ ...prev, [f.key]: e.target.value }))}
                    required
                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-700 outline-none transition-all"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(56,189,248,0.14)" }}
                    onFocus={e => {
                      e.target.style.borderColor = "rgba(56,189,248,0.45)"
                      e.target.style.boxShadow = "0 0 14px rgba(56,189,248,0.1)"
                    }}
                    onBlur={e => {
                      e.target.style.borderColor = "rgba(56,189,248,0.14)"
                      e.target.style.boxShadow = "none"
                    }}
                  />
                </div>
              ))}
              <div>
                <label className="block text-slate-400 text-xs mb-2 uppercase tracking-wider">Message</label>
                <textarea
                  rows={4}
                  placeholder="Hi Prachi,
I would like to discuss a Full Stack Developer opportunity..."
                  value={form.message}
                  onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                  required
                  className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-slate-700 outline-none transition-all resize-none"
                  style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(56,189,248,0.14)" }}
                  onFocus={e => {
                    e.target.style.borderColor = "rgba(56,189,248,0.45)"
                    e.target.style.boxShadow = "0 0 14px rgba(56,189,248,0.1)"
                  }}
                  onBlur={e => {
                    e.target.style.borderColor = "rgba(56,189,248,0.14)"
                    e.target.style.boxShadow = "none"
                  }}
                />
              </div>
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200"
                style={
                  sent
                    ? {
                        background: "rgba(34,197,94,0.15)",
                        border: "1px solid rgba(34,197,94,0.3)",
                        color: "#86efac",
                      }
                    : {
                        background: "linear-gradient(135deg, #38bdf8, #8b5cf6)",
                        color: "white",
                        boxShadow: "0 4px 20px rgba(56,189,248,0.28)",
                      }
                }
                onMouseEnter={e => {
                  if (!sent) {
                    e.currentTarget.style.transform = "translateY(-2px)"
                    e.currentTarget.style.boxShadow = "0 8px 30px rgba(56,189,248,0.45)"
                  }
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = "translateY(0)"
                  if (!sent) e.currentTarget.style.boxShadow = "0 4px 20px rgba(56,189,248,0.28)"
                }}
              >
                <>
   <FaWhatsapp />
Send on WhatsApp
</>
              </button>
            </form>
          </GlassCard>
        </div>
      </div>
    </RevealSection>
  )
}

// ─── Footer ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer
      className="relative z-10 py-8 px-6"
      style={{ borderTop: "1px solid rgba(56,189,248,0.1)" }}
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-sm">
          Made with ❤️ by{" "}
          <span
            style={{
              background: "linear-gradient(135deg, #38bdf8, #8b5cf6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              fontWeight: 600,
            }}
          >
            Prachi Bhopale
          </span>
        </p>
        <p className="text-slate-500 text-xs mt-1">
  Full Stack Developer • React • Node.js • .NET
</p>
        <div className="flex gap-4">
  {SOCIALS.map((item) => (
    <a
      key={item.label}
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={item.label}
      className="transition-all duration-300"
      style={{ color: "#475569" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = "#38bdf8"
        e.currentTarget.style.transform = "translateY(-3px)"
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = "#475569"
        e.currentTarget.style.transform = "translateY(0)"
      }}
    >
      {item.icon}
    </a>
  ))}
</div>
      </div>
    </footer>
  )
}
function ScrollTop(){

const [show,setShow]=useState(false)

useEffect(()=>{

const handle=()=>{

setShow(window.scrollY>500)

}

window.addEventListener("scroll",handle)

return ()=>window.removeEventListener("scroll",handle)

},[])

return(

show && (

<button

onClick={()=>window.scrollTo({

top:0,

behavior:"smooth"

})}

className="fixed bottom-6 right-6 p-4 rounded-full z-50"

style={{

background:"#38bdf8",

color:"white"

}}

>

<ArrowUp size={20}/>

</button>

)

)

}
// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  const progress = useScrollProgress()
  const [loading, setLoading] = useState(true);

useEffect(() => {
  const timer = setTimeout(() => {
    setLoading(false);
  }, 2300);

  return () => clearTimeout(timer);
}, []);
if (loading) {
  return <LoadingScreen />;
}
  
  return (
    <div style={{ minHeight: "100vh", background: "#050816", fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        @keyframes twinkle {
          from { opacity: 0.15; }
          to   { opacity: 0.75; }
        }
        @keyframes blob1 {
          0%,100% { transform: translate(0,0) scale(1); }
          33%     { transform: translate(40px,-30px) scale(1.1); }
          66%     { transform: translate(-25px,25px) scale(0.92); }
        }
        @keyframes blob2 {
          0%,100% { transform: translate(0,0) scale(1); }
          33%     { transform: translate(-30px,35px) scale(1.07); }
          66%     { transform: translate(25px,-20px) scale(0.95); }
        }
        @keyframes blob3 {
          0%,100% { transform: translate(0,0) scale(1); }
          50%     { transform: translate(20px,-30px) scale(1.1); }
        }
        @keyframes ringRotate {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(56,189,248,0.25); border-radius: 2px; }
        ::-webkit-scrollbar-thumb:hover { background: rgba(56,189,248,0.45); }
        * { box-sizing: border-box; }
        @keyframes pulse{
0%,100%{
transform:scale(1);
}
50%{
transform:scale(1.08);
}
}

@keyframes float1{
0%,100%{
transform:translate(0,0);
}
50%{
transform:translate(-40px,25px);
}
}

@keyframes float2{
0%,100%{
transform:translate(0,0);
}
50%{
transform:translate(35px,-30px);
}
}
@keyframes rotateGlow{
from{
transform:rotate(0deg);
}
to{
transform:rotate(360deg);
}
}
      `}</style>

      <Background />
      <CursorGlow />
      <Navbar progress={progress} />

      <main>
        <Hero />
        <About />
        <Skills />
<Learning />
<Experience />
        <Projects />
        <Education />
        <Contact />
      </main>

      <Footer />
      <ScrollTop />
      <Analytics />
    </div>
  )
}
