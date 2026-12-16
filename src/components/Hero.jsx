import { motion } from 'motion/react';
import {
  ArrowRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { HERO_HIGHLIGHTS, PROFILE } from '../data/portfolioData';
import HeroPortrait from './HeroPortrait';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 sm:pt-28 sm:pb-20 overflow-hidden bg-liquid-blue"
    >
      {/* Abstract flowing liquid-blue outer background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
      >
        <defs>
          <linearGradient id="liquid-wave-1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284c7" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#1d4ed8" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="liquid-wave-2" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.28" />
            <stop offset="60%" stopColor="#0ea5e9" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#020617" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M-80,180 C240,60 440,340 780,220 C1120,100 1280,290 1520,170 L1520,-60 L-80,-60 Z"
          fill="url(#liquid-wave-1)"
        />
        <path
          d="M-80,740 C260,590 520,860 880,710 C1180,585 1340,760 1520,660 L1520,960 L-80,960 Z"
          fill="url(#liquid-wave-2)"
        />
        <path
          d="M-60,460 C290,340 580,590 940,440 C1210,330 1350,480 1500,410"
          fill="none"
          stroke="rgba(56, 189, 248, 0.14)"
          strokeWidth="2"
        />
      </svg>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-50 [mask-image:radial-gradient(ellipse_80%_70%_at_50%_45%,black,transparent)]"
      />

      {/* Centered, rounded rectangular dark navy portfolio panel */}
      <div className="relative max-w-6xl mx-auto px-4 sm:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative rounded-[2rem] bg-gradient-to-br from-[#060E20]/95 via-[#040917]/95 to-[#061126]/95 border border-cyan-400/35 cyan-panel-glow p-6 sm:p-10 lg:p-12 overflow-hidden"
        >
          {/* Subtle inner ambient lighting inside the panel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/12 blur-[100px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-600/15 blur-[110px]"
          />

          {/* Main Split Hero Content */}
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left column: Organic Neon Portrait */}
            <div className="lg:col-span-5 order-1 flex justify-center lg:justify-start">
              <HeroPortrait />
            </div>

            {/* Right column: Introduction, Role, CTAs & Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 order-2 text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/25 text-xs sm:text-sm text-cyan-200 mb-5">
                <MapPin className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
                <span>
                  {PROFILE.institution} &bull; {PROFILE.location}
                </span>
              </div>

              <p className="text-sm sm:text-base font-mono uppercase tracking-[0.2em] text-cyan-300 mb-2">
            Software Engineering &amp; Full-Stack Development
            </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.08]">
                {PROFILE.name}
              </h1>

              <div className="mt-4 space-y-1">
                <p className="text-lg sm:text-xl font-semibold text-slate-100">
                  {PROFILE.roleLines[0]}
                </p>
                <p className="text-base sm:text-lg font-medium bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                  {PROFILE.roleLines[1]}
                </p>
              </div>

              <p className="mt-5 text-base text-slate-300/90 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                {PROFILE.heroIntro}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm sm:text-base bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 text-slate-950 shadow-[0_0_25px_rgba(34,211,238,0.3)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  View My Projects
                  <ArrowRight className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm sm:text-base bg-white/[0.04] hover:bg-cyan-400/10 text-slate-100 border border-cyan-400/30 hover:border-cyan-300/60 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  Contact Me
                </a>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Profile"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm text-slate-300 hover:text-white bg-slate-950/60 border border-cyan-400/20 hover:border-cyan-300/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Github className="w-4 h-4 text-cyan-300" />
                  <span>GitHub</span>
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Profile"
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm text-slate-300 hover:text-white bg-slate-950/60 border border-cyan-400/20 hover:border-cyan-300/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Linkedin className="w-4 h-4 text-sky-300" />
                  <span>LinkedIn</span>
                </a>

                <a
  href={`https://mail.google.com/mail/?view=cm&to=${PROFILE.email}`}
  target="_blank"
  rel="noopener noreferrer"
  aria-label="Send Email"
  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm text-slate-300 hover:text-white bg-slate-950/60 border border-cyan-400/20 hover:border-cyan-300/50 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
>


                  <Mail className="w-4 h-4 text-blue-300" />
                  <span>Email</span>
                </a>
              </div>
            </motion.div>
          </div>

          {/* Bottom Highlight Strip inside Panel */}
          <div className="relative mt-10 pt-8 border-t border-cyan-400/15 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {HERO_HIGHLIGHTS.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-slate-950/55 border border-cyan-400/15 hover:border-cyan-400/35 px-4 py-4 transition-colors"
              >
                <p className="text-sm sm:text-base font-mono font-semibold text-cyan-300">
                  {item.value}
                </p>
                <h2 className="mt-1 text-sm sm:text-base font-semibold text-white">
                  {item.label}
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">{item.caption}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
