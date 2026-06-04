"use client";

import { useState, useEffect } from "react";
import ThreePhaseWave from "@/components/Threephasewave";
import Cursor from "@/components/Cursor";
import F1Button from "@/components/F1button";

// ─── DATA ───────────────────────────────────────────────────────────────────

const navLinks = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

const skillCategories = [
  {
    category: "Frontend",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML & CSS"],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express", "REST APIs"],
  },
  {
    category: "Tools & Others",
    skills: ["Git & GitHub", "Figma", "VS Code"],
  },
];

const projects = [
  {
    title: "Emperor's Lounge & Barbershop",
    thumbnail: "/thumbnails/project-one.png",
    description:
      "Online booking and scheduling",
    tech: ["React", "PHP"],
    liveUrl: "https://emperorsbarber.infinityfreeapp.com/",
    githubUrl: "https://github.com/aquari1/emperorbarbershop",
  },
  {
    title: "DuriaScan",
    thumbnail: "/thumbnails/project-two.png",
    description:
      "Durian leaf disease scanning with diagnosis and recommendation",
    tech: ["Kotlin", "Firebase", "Python"],
    githubUrl: "https://github.com/aquari1/duriascan",
  },
];

const certifications = [
  {
    title: "Introduction to Front End Development",
    issuer: "Simplilearn|SkillUP",
    date: "06/02/26",
    thumbnail: "/thumbnails/cert-one.png",
    credentialUrl: "/certificates/frontend.pdf",
  },
  {
    title: "Full Stack Developer Course",
    issuer: "Simplilearn|SkillUP",
    date: "06/02/26",
    thumbnail: "/thumbnails/cert-two.png",
    credentialUrl: "/certificates/fullstack.pdf",
  },
  {
    title: "Phyton for Beginners",
    issuer: "Simplilearn|SkillUP",
    date: "06/02/26",
    thumbnail: "/thumbnails/cert-three.png",
    credentialUrl: "/certificates/phyton.pdf",
  },
];

const contactLinks = [
  { label: "Email",  value: "you@email.com",          href: "mailto:you@email.com" },
  { label: "GitHub", value: "github.com/yourusername", href: "https://github.com/yourusername" },
];

// ─── SECTION HEADING ────────────────────────────────────────────────────────

function SectionHeading({ title }: { title: string }) {
  return (
    <div className="mb-8">
      <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
      <div className="w-12 h-1 bg-[#ffdb2a]" />
    </div>
  );
}

// ─── NAVBAR ─────────────────────────────────────────────────────────────────

function Navbar() {
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = navLinks.map((l) => l.href.replace("#", ""));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActive(`#${id}`);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#ffdb2a]/90 backdrop-blur-sm border-b border-black">
      <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between font-mono font-light uppercase">
        <a href="#home" className="font-semibold text-[#0e1312] text-lg tracking-tight">
          shelley-bot
        </a>
        <ul className="flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setActive(link.href)}
                className={`text-sm transition-colors duration-150 ${
                  active === link.href
                    ? "text-[#0e1312] font-semibold"
                    : "text-black/50 hover:text-black"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

// ─── HOME ───────────────────────────────────────────────────────────────────

function HomeSection() {
  return (
    <section
      id="home"
      className="flex items-center justify-center px-6 relative overflow-hidden"
      style={{ minHeight: "85vh" }}
    >
      {/* ── F1 background design elements ── */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">

        {/* thick diagonal bar top-left */}
        <div className="absolute bg-[#0e1312]/20" style={{ width: "4px", height: "100%", left: "12%", transform: "skewX(-15deg)" }} />
        <div className="absolute bg-[#0e1312]/15" style={{ width: "1.5px", height: "100%", left: "13.8%", transform: "skewX(-15deg)" }} />

        {/* right side vertical accent lines */}
        <div className="absolute bg-[#0e1312]/20" style={{ width: "1.5px", height: "100%", right: "18%" }} />
        <div className="absolute bg-[#0e1312]/12" style={{ width: "4px", height: "100%", right: "19.8%" }} />

        {/* top horizontal rule */}
        <div className="absolute top-[72px] left-0 right-0 flex items-center px-8 gap-3">
          <div className="h-[2px] w-8 bg-[#0e1312]/50" />
          <div className="h-[1px] flex-1 bg-[#0e1312]/25" />
          <div className="h-[2px] w-8 bg-[#0e1312]/50" />
        </div>

        {/* bottom horizontal rule */}
        <div className="absolute bottom-8 left-0 right-0 flex items-center px-8 gap-2">
          <div className="h-[2px] w-16 bg-[#0e1312]/60" />
          <div className="h-[1px] flex-1 bg-[#0e1312]/25" />
          <div className="h-[2px] w-16 bg-[#0e1312]/60" />
        </div>

        {/* corner bracket — bottom left */}
        <div className="absolute bottom-12 left-8">
          <div className="w-7 h-7 border-b-2 border-l-2 border-[#0e1312]/50" />
        </div>

        {/* corner bracket — top right */}
        <div className="absolute top-20 right-8">
          <div className="w-7 h-7 border-t-2 border-r-2 border-[#0e1312]/50" />
        </div>

        {/* Sector timing labels */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-8 font-mono text-[10px] text-[#0e1312]/55 uppercase tracking-widest whitespace-nowrap">
          <span>Sector 01</span>
          <div className="w-1.5 h-1.5 bg-[#0e1312]/40 rounded-full" />
          <span>Sector 02</span>
          <div className="w-1.5 h-1.5 bg-[#0e1312]/40 rounded-full" />
          <span>Sector 03</span>
        </div>

        {/* LAP indicator */}
        <div className="absolute top-24 right-10 font-mono uppercase tracking-widest text-right">
          <div className="text-[10px] text-[#0e1312]/50">LAP</div>
          <div className="text-lg font-bold text-[#0e1312]/40">01/78</div>
        </div>

        {/* DRS zone tag */}
        <div className="absolute top-24 left-10 flex items-center gap-2">
          <div className="w-2 h-6 bg-[#0e1312]/35" />
          <span className="font-mono text-[10px] text-[#0e1312]/55 uppercase tracking-widest">DRS Zone</span>
        </div>

        {/* Speed ticker */}
        <div className="absolute bottom-20 right-10 font-mono text-[10px] text-[#0e1312]/50 uppercase tracking-widest text-right space-y-1">
          <div>SPD ── 312 km/h</div>
          <div>RPM ── 10,500</div>
          <div>GEAR ── 8</div>
        </div>

      </div>

      {/* ── Main content grid ── */}
      <div className="max-w-6xl mx-auto w-full grid md:grid-cols-2 gap-10 items-center relative z-10">

        {/* LEFT — text */}
        <div className="text-left">

          {/* Decorative line */}
          <div className="w-[65vw] flex items-center mb-16">
            <div className="flex flex-col font-mono text-[#0e1312] text-sm leading-tight uppercase whitespace-nowrap">
              <span>//portfolio</span>
              <span>//website</span>
            </div>
            <div className="flex-1 h-[1px] bg-[#0e1312] mx-6" />
            <div className="font-mono text-[#0e1312] text-sm whitespace-nowrap">V16.2.6</div>
          </div>

          <p className="text-[#0e1312] font-medium font-mono uppercase mb-4">Welcome.</p>

          <h1 className="text-5xl font-bold text-[#0e1312] mb-3">Zac Lauron Palconit</h1>

          <h2 className="text-xl font-light mb-6">Front-end Web Developer</h2>

          {/* F1-style stat bar */}
          <div className="flex items-center gap-4 mb-6">
            <div className="h-[2px] w-10 bg-[#0e1312]" />
            <div className="flex gap-6 font-mono text-[10px] text-[#0e1312]/50 uppercase tracking-widest">
              <span>PHL · 🇵🇭</span>
              <span>·</span>
              <span>Front-End</span>
              <span>·</span>
              <span>Open to Work</span>
            </div>
          </div>

          <p className="text-black/70 font-mono uppercase mb-10">
            I build clean, user-friendly web applications with a focus on performance and simplicity.
          </p>

          {/* F1 Buttons */}
          <div className="flex gap-5">
            <F1Button href="#projects">View Projects</F1Button>
            <F1Button href="#contact">Contact Me</F1Button>
          </div>

          {/* Checkered flag accent */}
          <div className="flex items-center gap-2 mt-10">
            <div className="flex">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="w-3 h-3"
                  style={{ backgroundColor: i % 2 === 0 ? "#0e1312" : "#ffdb2a" }}
                />
              ))}
            </div>
            <div className="h-[1px] w-24 bg-[#0e1312]/30" />
          </div>
        </div>

        {/* RIGHT — 3-phase waveform */}
        <div className="hidden md:flex items-center justify-end">
          <ThreePhaseWave />
        </div>

      </div>
    </section>
  );
}

// ─── ABOUT ──────────────────────────────────────────────────────────────────

function AboutSection() {
  return (
    <section id="about" className="px-6 py-35">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeading title="About Me" />
          <div className="space-y-5 text-white/60 text-base leading-relaxed font-mono">
            <p>Hi! I'm <span className="font-semibold text-white">Zac!</span>, a web developer.</p>
            <p>I enjoy creating modern web applications with clean UI and strong functionality.</p>
          </div>
        </div>
        <div className="flex justify-center md:justify-end">
          <div className="w-64 h-64 border border-white/20 relative">
            <img src="/profile.jpg" alt="Profile" className="w-full h-full object-cover" onError={(e) => { e.currentTarget.style.display = "none"; }} />
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#ffdb2a]" />
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#ffdb2a]" />
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#ffdb2a]" />
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#ffdb2a]" />
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── SKILLS ─────────────────────────────────────────────────────────────────

function SkillsSection() {
  return (
    <section id="skills" className="px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <SectionHeading title="Skills" />
        <div className="space-y-10">
          {skillCategories.map((group) => (
            <div key={group.category}>
              <h3 className="text-sm font-semibold text-white/40 uppercase tracking-widest mb-4">{group.category}</h3>
              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span key={skill} className="bg-[#ffdb2a]/10 border border-[#ffdb2a]/20 text-[#ffdb2a] text-sm font-medium px-4 py-2">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROJECTS ───────────────────────────────────────────────────────────────

function ProjectsSection() {
  return (
    <section id="projects" className="px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Projects" />
        <div className="space-y-6">
          {projects.map((project) => (
            <div key={project.title} className="border border-white/10 hover:border-[#ffdb2a]/40 hover:bg-white/5 transition-all overflow-hidden">
              <div className="flex flex-col md:flex-row">

                {/* Thumbnail */}
                <div className="relative bg-white/5 overflow-hidden" style={{ width: "280px", minWidth: "280px", height: "200px" }}>
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      (e.currentTarget.nextElementSibling as HTMLElement).style.display = "flex";
                    }}
                  />
                  <div className="absolute inset-0 hidden items-center justify-center" style={{ display: "flex" }}>
                    <div className="w-full h-full" style={{ backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 6px, rgba(255,219,42,0.06) 6px, rgba(255,219,42,0.06) 7px)`, backgroundColor: "rgba(255,255,255,0.03)" }} />
                  </div>
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#ffdb2a]/60" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#ffdb2a]/60" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{project.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed mb-4">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((t) => (
                        <span key={t} className="bg-[#ffdb2a]/10 text-[#ffdb2a] text-xs font-medium px-3 py-1 border border-[#ffdb2a]/20">{t}</span>
                      ))}
                    </div>
                  </div>
                  <div className="flex gap-4">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-[#ffdb2a] font-medium hover:underline">Live Demo →</a>
                    )}
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-[#ffdb2a] font-medium hover:underline">GitHub →</a>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CERTIFICATIONS ─────────────────────────────────────────────────────────

function CertificationsSection() {
  return (
    <section id="certifications" className="px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Certifications" />
        <div className="space-y-6">
          {certifications.map((cert) => (
            <div key={cert.title} className="border border-white/10 hover:border-[#ffdb2a]/40 hover:bg-white/5 transition-all overflow-hidden">
              <div className="flex flex-col md:flex-row">

                {/* Thumbnail */}
                <div className="relative bg-white/5 overflow-hidden" style={{ width: "280px", minWidth: "280px", height: "160px" }}>
                  <img
                    src={cert.thumbnail}
                    alt={cert.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                      (e.currentTarget.nextElementSibling as HTMLElement).style.display = "flex";
                    }}
                  />
                  <div className="absolute inset-0 hidden items-center justify-center" style={{ display: "flex" }}>
                    <div className="w-full h-full" style={{ backgroundImage: `repeating-linear-gradient(-45deg, transparent, transparent 6px, rgba(255,219,42,0.06) 6px, rgba(255,219,42,0.06) 7px)`, backgroundColor: "rgba(255,255,255,0.03)" }} />
                  </div>
                  <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#ffdb2a]/60" />
                  <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#ffdb2a]/60" />
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-semibold text-white mb-1">{cert.title}</h3>
                    <p className="text-sm text-white/50 mb-4">{cert.issuer} · {cert.date}</p>
                  </div>
                  <a href={cert.credentialUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-[#ffdb2a] font-medium hover:underline w-fit">View Credential →</a>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ────────────────────────────────────────────────────────────────

function ContactSection() {
  return (
    <section id="contact" className="px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Contact" />

        <p className="text-white/50 text-sm font-mono uppercase tracking-widest mb-12">
          Open to opportunities · Let's build something together
        </p>

        {/* Contact cards grid */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12">

          {/* Email */}
          <a
            href="mailto:zaclauronp@gmail.com"
            className="group border border-white/10 p-6 hover:border-[#ffdb2a]/50 hover:bg-white/5 transition-all"
          >
            <div className="flex items-start gap-4">
              {/* Icon */}
              <div className="w-10 h-10 border border-[#ffdb2a]/30 flex items-center justify-center shrink-0 group-hover:border-[#ffdb2a]/70 transition-colors">
                <svg className="w-4 h-4 text-[#ffdb2a]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0l-9.75 6.75L2.25 6.75" />
                </svg>
              </div>
              <div>
                <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest mb-1">Email</p>
                <p className="text-[#ffdb2a] text-sm font-medium group-hover:underline">zaclauronp@gmail.com</p>
              </div>
            </div>
            {/* corner accent */}
            <div className="flex justify-end mt-4">
              <div className="w-3 h-3 border-b border-r border-[#ffdb2a]/30 group-hover:border-[#ffdb2a]/70 transition-colors" />
            </div>
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/shelley-bot"
            target="_blank"
            rel="noopener noreferrer"
            className="group border border-white/10 p-6 hover:border-[#ffdb2a]/50 hover:bg-white/5 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 border border-[#ffdb2a]/30 flex items-center justify-center shrink-0 group-hover:border-[#ffdb2a]/70 transition-colors">
                <svg className="w-4 h-4 text-[#ffdb2a]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </div>
              <div>
                <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest mb-1">GitHub</p>
                <p className="text-[#ffdb2a] text-sm font-medium group-hover:underline">github.com/shelley-bot</p>
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <div className="w-3 h-3 border-b border-r border-[#ffdb2a]/30 group-hover:border-[#ffdb2a]/70 transition-colors" />
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/zac-lauron-palconit-79344540a/"
            target="_blank"
            rel="noopener noreferrer"
            className="group border border-white/10 p-6 hover:border-[#ffdb2a]/50 hover:bg-white/5 transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 border border-[#ffdb2a]/30 flex items-center justify-center shrink-0 group-hover:border-[#ffdb2a]/70 transition-colors">
                <svg className="w-4 h-4 text-[#ffdb2a]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </div>
              <div>
                <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest mb-1">LinkedIn</p>
                <p className="text-[#ffdb2a] text-sm font-medium group-hover:underline">linkedin.com/in/zac-lauron-palconit</p>
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <div className="w-3 h-3 border-b border-r border-[#ffdb2a]/30 group-hover:border-[#ffdb2a]/70 transition-colors" />
            </div>
          </a>

          {/* Location */}
          <div className="border border-white/10 p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 border border-[#ffdb2a]/30 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-[#ffdb2a]" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </div>
              <div>
                <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest mb-1">Location</p>
                <p className="text-white/70 text-sm font-medium">Philippines 🇵🇭</p>
                <p className="font-mono text-[10px] text-white/30 uppercase tracking-widest mt-2">Available Remotely</p>
              </div>
            </div>
            <div className="flex justify-end mt-4">
              <div className="w-3 h-3 border-b border-r border-white/10" />
            </div>
          </div>

        </div>

        {/* F1 bottom status bar */}
        <div className="border border-white/10 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full bg-[#ffdb2a] animate-pulse" />
            <span className="font-mono text-[10px] text-white/40 uppercase tracking-widest">Status: Open to Work</span>
          </div>
          <div className="flex items-center gap-6 font-mono text-[10px] text-white/25 uppercase tracking-widest">
            <span>Response time · 24h</span>
            <div className="w-1 h-1 bg-white/20 rounded-full" />
            <span>PHL · UTC+8</span>
          </div>
        </div>

      </div>
    </section>
  );
}

// ─── PAGE ───────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div className="w-full bg-[#ffdb2a] relative overflow-hidden">
      <Cursor />
      <div className="relative z-10">
        <Navbar />
        <HomeSection />
        <div className="bg-[#0e1312] border-t-4 border-black"><AboutSection /></div>
        <div className="bg-[#0e1312] border-t-2 border-black"><SkillsSection /></div>
        <div className="bg-[#0e1312] border-t-2 border-black"><ProjectsSection /></div>
        <div className="bg-[#0e1312] border-t-2 border-black"><CertificationsSection /></div>
        <div className="bg-[#0e1312] border-t-2 border-black"><ContactSection /></div>
        <footer className="bg-[#0e1312] text-center py-6 text-sm text-white/30 border-t-2 border-black">
          © {new Date().getFullYear()} Zac Lauron Palconit. All rights reserved.
        </footer>
      </div>
    </div>
  );
}