"use client";

import React, { useEffect, useRef, useState } from "react";
import { portfolioConfig } from "@/config/portfolio";
import { GitHub, LinkedIn } from "@/components/BrandIcons";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Check,
  Copy,
  FileText,
  Mail,
  Menu,
  Minus,
  Phone,
  Plus,
  X,
} from "lucide-react";
import { gsap } from "gsap";
import MonochromeWaveField from "@/components/MonochromeWaveField";

const NAV_ITEMS = [
  { id: "profile", index: "01", label: "Profile" },
  { id: "experience", index: "02", label: "Experience" },
  { id: "work", index: "03", label: "Work" },
  { id: "stack", index: "04", label: "Stack" },
  { id: "background", index: "05", label: "Background" },
  { id: "contact", index: "06", label: "Contact" },
];

export default function MonochromePortfolio() {
  const {
    personalInfo,
    metrics,
    experience,
    projects,
    skillGroups,
    education,
    achievements,
    contact,
  } = portfolioConfig;

  const [expandedRoleId, setExpandedRoleId] = useState(experience[0]?.id ?? null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProjectId, setSelectedProjectId] = useState(projects[0]?.id ?? 1);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [istTime, setIstTime] = useState("");
  const [activeSection, setActiveSection] = useState("top");

  const heroScopeRef = useRef(null);

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const activeProject =
    filteredProjects.find((p) => p.id === selectedProjectId) || filteredProjects[0];

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("IST");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, heroScopeRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ids = ["top", ...NAV_ITEMS.map((n) => n.id)];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    const nextList =
      category === "All" ? projects : projects.filter((p) => p.category === category);
    if (nextList.length > 0 && !nextList.some((p) => p.id === selectedProjectId)) {
      setSelectedProjectId(nextList[0].id);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      window.location.href = `mailto:${contact.email}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-[#FAFAFA] selection:bg-white selection:text-black">
      {/* ---------------- FIXED HEADER ---------------- */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-neutral-800">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a
            href="#top"
            className="flex items-center gap-3 group focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
          >
            <span className="inline-flex items-center justify-center w-8 h-8 border border-white text-xs font-mono font-semibold tracking-tighter bg-white text-black group-hover:bg-black group-hover:text-white transition-colors">
              {personalInfo.monogram}
            </span>
            <div className="flex flex-col">
              <span className="font-display text-sm font-semibold tracking-tight uppercase leading-none">
                {personalInfo.name}
              </span>
              <span className="text-[10px] font-mono text-neutral-400 tracking-widest uppercase mt-1">
                {personalInfo.location}
              </span>
            </div>
          </a>

          <nav className="hidden lg:flex items-center gap-1 font-mono text-[11px] tracking-wider uppercase">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`px-3 py-1.5 transition-colors border ${
                    isActive
                      ? "border-white bg-white text-black font-semibold"
                      : "border-transparent text-neutral-400 hover:text-white hover:border-neutral-700"
                  }`}
                >
                  <span className="opacity-50 mr-1.5">{item.index}</span>
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={personalInfo.resumes.updated}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 border border-white bg-white text-black font-mono text-[11px] font-semibold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 border border-neutral-700 text-white hover:border-white transition-colors"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-neutral-800 bg-[#0A0A0A] px-5 py-6">
            <div className="flex flex-col divide-y divide-neutral-800">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3.5 flex items-center justify-between font-mono text-xs uppercase tracking-widest text-neutral-200 hover:text-white"
                >
                  <span>
                    <span className="text-neutral-500 mr-3">{item.index}</span>
                    {item.label}
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                </a>
              ))}
              <div className="pt-4 flex flex-wrap gap-3">
                <a
                  href={personalInfo.resumes.updated}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white text-black font-mono text-xs font-semibold uppercase tracking-wider"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Resume (1-Page)</span>
                </a>
                <a
                  href={personalInfo.resumes.detailed}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 border border-neutral-700 text-white font-mono text-xs uppercase tracking-wider"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Detailed CV</span>
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ---------------- HERO SECTION (BLACK) ---------------- */}
      <section
        id="top"
        ref={heroScopeRef}
        className="relative overflow-hidden pt-24 sm:pt-28 pb-12 sm:pb-16 architectural-grid border-b border-neutral-800"
      >
        <MonochromeWaveField />
        <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8">
          {/* Top Metadata Strip */}
          <div className="hero-stagger flex flex-wrap items-center justify-between gap-y-2 gap-x-6 py-3 border-y border-neutral-800 font-mono text-[11px] uppercase tracking-[0.16em] text-neutral-400">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
              <span className="text-white">{personalInfo.role}</span>
              <span>{personalInfo.specialization}</span>
              <span>{personalInfo.degreeLine}</span>
            </div>
            <div className="flex items-center gap-4 tabular-nums">
              <span>{personalInfo.location}</span>
              {istTime && <span className="text-white">{istTime}</span>}
            </div>
          </div>

          {/* Monumental Monochrome Typography */}
          <div className="py-12 sm:py-16 lg:py-20">
            <h1 className="hero-stagger font-display font-bold uppercase tracking-[-0.045em] leading-[0.88] text-[clamp(3.3rem,11vw,9.5rem)] text-white">
              Savanth
              <br />
              <span className="inline-flex items-baseline gap-4 sm:gap-8">
                <span>Sanju</span>
                <span className="hidden md:inline-block font-serif italic font-normal lowercase tracking-normal text-[clamp(1.75rem,3.4vw,3.4rem)] text-neutral-400">
                  — full-stack &amp; cloud engineer.
                </span>
              </span>
            </h1>

            <p className="md:hidden hero-stagger mt-3 font-serif italic text-2xl text-neutral-400">
              — full-stack &amp; cloud engineer.
            </p>

            {/* Asymmetric Two-Column Hero Brief & Actions */}
            <div className="hero-stagger mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-7">
                <p className="text-base sm:text-xl text-neutral-300 leading-relaxed max-w-2xl font-normal">
                  {personalInfo.shortDescription}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col xl:flex-row lg:items-end xl:items-center justify-end gap-3">
                <a
                  href="#work"
                  className="inline-flex items-center justify-between gap-4 px-6 py-3.5 bg-white text-black font-mono text-xs font-semibold uppercase tracking-widest hover:bg-neutral-200 transition-colors"
                >
                  <span>Selected Work</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.resumes.updated}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-4 px-6 py-3.5 border border-neutral-600 text-white font-mono text-xs uppercase tracking-widest hover:bg-white hover:text-black hover:border-white transition-colors"
                >
                  <span>Updated Resume</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom 4-Column Architectural Metrics Ledger */}
          <div className="hero-stagger grid grid-cols-2 lg:grid-cols-4 border-t border-neutral-800">
            {metrics.map((m, idx) => (
              <div
                key={m.label}
                className={`py-5 sm:py-6 ${
                  idx % 2 === 1 ? "pl-5 sm:pl-6 border-l border-neutral-800" : "pr-5 sm:pr-6"
                } ${idx >= 2 ? "border-t lg:border-t-0 lg:border-l lg:pl-6 border-neutral-800" : ""}`}
              >
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
                  {m.label}
                </div>
                <div className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                  {m.value}
                </div>
                <div className="mt-1 text-xs text-neutral-400">{m.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 01 / PROFILE (PAPER WHITE) ---------------- */}
      <section
        id="profile"
        className="bg-[#F7F7F5] text-[#0A0A0A] border-b border-neutral-900 py-20 sm:py-28"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex items-center justify-between pb-4 border-b border-neutral-900 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="font-semibold">01 / Profile</span>
            <span className="text-neutral-600">Engineering Summary</span>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.05]">
                Production systems built for{" "}
                <span className="font-serif italic font-normal">real traffic,</span>{" "}
                payments, and scale.
              </h2>

              <div className="mt-8 flex flex-wrap gap-4 font-mono text-xs uppercase tracking-wider">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 pb-1 border-b border-neutral-900 hover:opacity-60 transition-opacity"
                >
                  <GitHub className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 pb-1 border-b border-neutral-900 hover:opacity-60 transition-opacity"
                >
                  <LinkedIn className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <a
                  href={personalInfo.resumes.detailed}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 pb-1 border-b border-neutral-900 hover:opacity-60 transition-opacity"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Detailed CV (2-Page)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-between gap-10">
              <p className="text-base sm:text-lg text-neutral-800 leading-relaxed">
                {personalInfo.aboutText}
              </p>

              {/* Hairline Specification Table */}
              <div className="border-t border-neutral-900 divide-y divide-neutral-300">
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                    Current Role
                  </span>
                  <span className="sm:col-span-2 font-medium text-[#0A0A0A]">
                    Software Engineer (Part-Time) · Bloombloom Dreambiz Pvt. Ltd.
                  </span>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                    Freelance Lead
                  </span>
                  <span className="sm:col-span-2 font-medium text-[#0A0A0A]">
                    Lead Full-Stack Developer · SAGA Jewellery (shopsaga.store)
                  </span>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                    University
                  </span>
                  <span className="sm:col-span-2 font-medium text-[#0A0A0A]">
                    CUCEK – CUSAT · B.Tech Information Technology (2024 – 2028)
                  </span>
                </div>
                <div className="py-3.5 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm">
                  <span className="font-mono text-[11px] uppercase tracking-widest text-neutral-500">
                    Core Focus
                  </span>
                  <span className="sm:col-span-2 font-medium text-[#0A0A0A]">
                    Django REST Framework, Next.js 14, TypeScript, PostgreSQL, Celery/RabbitMQ, AWS
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 02 / EXPERIENCE (BLACK) ---------------- */}
      <section
        id="experience"
        className="bg-[#0A0A0A] text-[#FAFAFA] border-b border-neutral-800 py-20 sm:py-28"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-neutral-800 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="text-white font-semibold">02 / Engineering Experience</span>
            <span className="text-neutral-500">Select any entry to inspect scope</span>
          </div>

          <div className="mt-8 divide-y divide-neutral-800 border-b border-neutral-800">
            {experience.map((item) => {
              const isOpen = expandedRoleId === item.id;
              return (
                <article key={item.id} className="group">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedRoleId(isOpen ? null : item.id)}
                    className="w-full py-6 sm:py-8 text-left grid grid-cols-12 gap-4 items-center hover:bg-neutral-950/60 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-white"
                  >
                    <div className="col-span-2 sm:col-span-1 font-mono text-xs text-neutral-500">
                      {item.index}
                    </div>

                    <div className="col-span-10 sm:col-span-6">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-white">
                          {item.company}
                        </h3>
                        <span className="font-mono text-[10px] uppercase tracking-widest px-2 py-0.5 border border-neutral-700 text-neutral-300">
                          {item.type}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-neutral-400">{item.role}</p>
                    </div>

                    <div className="col-span-6 sm:col-span-2 font-mono text-xs text-neutral-500 sm:text-neutral-400 pl-0 sm:pl-2">
                      {item.location}
                    </div>

                    <div className="col-span-4 sm:col-span-2 font-mono text-xs text-neutral-300 tabular-nums">
                      {item.period}
                    </div>

                    <div className="col-span-2 sm:col-span-1 flex justify-end">
                      <span className="inline-flex items-center justify-center w-8 h-8 border border-neutral-700 text-neutral-300 group-hover:border-white group-hover:text-white transition-colors">
                        {isOpen ? (
                          <Minus className="w-3.5 h-3.5" />
                        ) : (
                          <Plus className="w-3.5 h-3.5" />
                        )}
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="pb-8 sm:pb-10 grid grid-cols-12 gap-4">
                      <div className="hidden sm:block sm:col-span-1" />
                      <div className="col-span-12 sm:col-span-11 border-t border-neutral-800/80 pt-6">
                        <p className="text-sm sm:text-base text-neutral-300 leading-relaxed max-w-3xl">
                          {item.summary}
                        </p>

                        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
                          {item.highlights.map((h) => (
                            <div
                              key={h.area}
                              className="border-l border-neutral-700 pl-4 py-0.5"
                            >
                              <div className="font-mono text-[11px] uppercase tracking-widest text-white">
                                {h.area}
                              </div>
                              <p className="mt-1.5 text-sm text-neutral-400 leading-relaxed">
                                {h.detail}
                              </p>
                            </div>
                          ))}
                        </div>

                        <div className="mt-6 pt-5 border-t border-neutral-900 flex flex-wrap gap-2">
                          {item.stack.map((tech) => (
                            <span
                              key={tech}
                              className="font-mono text-[11px] px-2.5 py-1 border border-neutral-800 text-neutral-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------------- 03 / SELECTED WORK (PAPER WHITE) ---------------- */}
      <section
        id="work"
        className="bg-[#F7F7F5] text-[#0A0A0A] border-b border-neutral-900 py-20 sm:py-28 architectural-grid-light"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-neutral-900">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] font-semibold">
              03 / Selected Work
            </span>

            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider border transition-colors ${
                      active
                        ? "bg-[#0A0A0A] text-white border-[#0A0A0A]"
                        : "bg-transparent text-neutral-700 border-neutral-400 hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Project Index List */}
            <div className="lg:col-span-5 border-t border-neutral-900 divide-y divide-neutral-300">
              {filteredProjects.map((project) => {
                const isSelected = activeProject?.id === project.id;
                return (
                  <div key={project.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedProjectId(project.id)}
                      className={`w-full text-left p-5 sm:p-6 transition-colors flex items-start justify-between gap-4 ${
                        isSelected
                          ? "bg-[#0A0A0A] text-white"
                          : "bg-white/70 hover:bg-white text-[#0A0A0A]"
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-widest opacity-70">
                          <span>{project.index}</span>
                          <span>/</span>
                          <span>{project.category}</span>
                        </div>
                        <h3 className="mt-2 font-display text-2xl font-bold tracking-tight">
                          {project.name}
                        </h3>
                        <p
                          className={`mt-1 text-xs ${
                            isSelected ? "text-neutral-300" : "text-neutral-600"
                          }`}
                        >
                          {project.subtitle}
                        </p>
                      </div>
                      <ArrowUpRight
                        className={`w-4 h-4 shrink-0 mt-1 transition-transform ${
                          isSelected ? "translate-x-0.5 -translate-y-0.5" : "opacity-40"
                        }`}
                      />
                    </button>

                    {/* Mobile / Tablet Inline Details */}
                    {isSelected && (
                      <div className="lg:hidden bg-white border border-t-0 border-neutral-900 p-5">
                        <ProjectDossier project={project} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Desktop Sticky Case Study Dossier */}
            <div className="hidden lg:block lg:col-span-7 lg:sticky lg:top-24 bg-white border border-neutral-900 p-8 xl:p-10">
              {activeProject && <ProjectDossier project={activeProject} />}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 04 / TECHNICAL STACK (PURE WHITE) ---------------- */}
      <section
        id="stack"
        className="bg-white text-[#0A0A0A] border-b border-neutral-900 py-20 sm:py-28"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-neutral-900 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span className="font-semibold">04 / Technical Stack</span>
            <span className="text-neutral-600">Languages, Cloud &amp; Architecture</span>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-neutral-900">
            {skillGroups.map((group) => (
              <div
                key={group.code}
                className="border-r border-b border-neutral-900 p-6 sm:p-8 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-500">
                    {group.code}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-bold tracking-tight">
                    {group.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="font-mono text-[11px] px-2.5 py-1 border border-neutral-300 text-neutral-800 hover:bg-[#0A0A0A] hover:text-white hover:border-[#0A0A0A] transition-colors"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- 05 / EDUCATION & HONORS (PAPER WHITE) ---------------- */}
      <section
        id="background"
        className="bg-[#F7F7F5] text-[#0A0A0A] border-b border-neutral-900 py-20 sm:py-28"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16">
          {/* Education Column */}
          <div className="lg:col-span-6">
            <div className="pb-4 border-b border-neutral-900 font-mono text-[11px] uppercase tracking-[0.2em] font-semibold">
              05 / Education
            </div>

            <div className="divide-y divide-neutral-300">
              {education.map((edu) => (
                <div key={edu.institution} className="py-7">
                  <div className="font-mono text-xs uppercase tracking-wider text-neutral-600">
                    {edu.period}
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight leading-snug">
                    {edu.degree}
                  </h3>
                  <div className="mt-1 text-sm font-medium text-neutral-800">
                    {edu.institution}
                  </div>
                  <p className="mt-3 text-sm text-neutral-600 leading-relaxed">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Honors Column */}
          <div className="lg:col-span-6">
            <div className="pb-4 border-b border-neutral-900 font-mono text-[11px] uppercase tracking-[0.2em] font-semibold">
              06 / Honors &amp; Recognition
            </div>

            <div className="divide-y divide-neutral-300">
              {achievements.map((ach) => (
                <div key={ach.id} className="py-7">
                  <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-wider text-neutral-600">
                    <span>{ach.organization}</span>
                    <span>{ach.year}</span>
                  </div>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight leading-snug">
                    {ach.title}
                  </h3>
                  <p className="mt-3 text-sm text-neutral-700 leading-relaxed">
                    {ach.description}
                  </p>
                  {ach.credentialLink && (
                    <a
                      href={ach.credentialLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider border-b border-neutral-900 pb-0.5 hover:opacity-60 transition-opacity"
                    >
                      <span>Verify Credential</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- 06 / CONTACT & FOOTER (BLACK) ---------------- */}
      <footer id="contact" className="bg-[#0A0A0A] text-[#FAFAFA] pt-20 sm:pt-28 pb-10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
          <div className="pb-4 border-b border-neutral-800 font-mono text-[11px] uppercase tracking-[0.2em] text-neutral-400">
            07 / Contact &amp; Documents
          </div>

          <div className="py-12 sm:py-16 border-b border-neutral-800">
            <p className="font-mono text-xs uppercase tracking-widest text-neutral-400">
              {personalInfo.availability}
            </p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,6.5vw,5.5rem)] font-bold uppercase tracking-[-0.04em] leading-[0.95]">
              Let&apos;s build something{" "}
              <span className="font-serif italic font-normal lowercase tracking-normal text-neutral-400">
                dependable.
              </span>
            </h2>

            {/* Primary Click-to-Copy Email */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-3 px-6 py-4 bg-white text-black font-mono text-sm sm:text-base font-semibold hover:bg-neutral-200 transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{contact.email}</span>
                {copiedEmail ? (
                  <span className="inline-flex items-center gap-1 text-xs uppercase tracking-wider pl-2 border-l border-neutral-400">
                    <Check className="w-3.5 h-3.5" /> Copied
                  </span>
                ) : (
                  <Copy className="w-4 h-4 opacity-60 group-hover:opacity-100" />
                )}
              </button>

              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 px-6 py-4 border border-neutral-700 font-mono text-xs uppercase tracking-widest text-white hover:bg-white hover:text-black hover:border-white transition-colors"
              >
                <span>Open Mail Client</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* 3-Column Directory */}
          <div className="py-12 grid grid-cols-1 md:grid-cols-3 gap-10 border-b border-neutral-800">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                Direct Channels
              </div>
              <ul className="mt-4 space-y-3 font-mono text-sm">
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2.5 text-neutral-200 hover:text-white"
                  >
                    <Mail className="w-4 h-4 text-neutral-500" />
                    <span>{contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2.5 text-neutral-200 hover:text-white"
                  >
                    <Phone className="w-4 h-4 text-neutral-500" />
                    <span>{contact.phone}</span>
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                Engineering Profiles
              </div>
              <ul className="mt-4 space-y-3 font-mono text-sm">
                <li>
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-neutral-200 hover:text-white"
                  >
                    <GitHub className="w-4 h-4 text-neutral-500" />
                    <span>{contact.githubHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                  </a>
                </li>
                <li>
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-neutral-200 hover:text-white"
                  >
                    <LinkedIn className="w-4 h-4 text-neutral-500" />
                    <span>{contact.linkedinHandle}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                Resume PDFs (Latest)
              </div>
              <ul className="mt-4 space-y-3 font-mono text-sm">
                <li>
                  <a
                    href={personalInfo.resumes.updated}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-neutral-200 hover:text-white"
                  >
                    <FileText className="w-4 h-4 text-neutral-500" />
                    <span>Updated Resume (1-Page)</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                  </a>
                </li>
                <li>
                  <a
                    href={personalInfo.resumes.detailed}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 text-neutral-200 hover:text-white"
                  >
                    <FileText className="w-4 h-4 text-neutral-500" />
                    <span>Detailed Technical CV (2-Page)</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Minimal Bottom Strip */}
          <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
            <span>© {new Date().getFullYear()} {personalInfo.name} · {personalInfo.location}</span>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-white transition-colors"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProjectDossier({ project }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-neutral-200 font-mono text-[11px] uppercase tracking-widest text-neutral-500">
        <span>Project {project.index}</span>
        <span>
          {project.category} · {project.year}
        </span>
      </div>

      <h3 className="mt-6 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A]">
        {project.name}
      </h3>
      <p className="mt-1 font-serif italic text-xl text-neutral-600">
        {project.subtitle}
      </p>

      <p className="mt-6 text-sm sm:text-base text-neutral-800 leading-relaxed">
        {project.description}
      </p>

      <div className="mt-6 pt-6 border-t border-neutral-200">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
          Architecture &amp; Delivery
        </div>
        <ul className="mt-3 space-y-2.5 text-sm text-neutral-700 leading-relaxed">
          {project.highlights.map((line) => (
            <li key={line} className="flex items-start gap-3">
              <span className="font-mono text-neutral-400 select-none">—</span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 pt-6 border-t border-neutral-200">
        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
          Technology Stack
        </div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] px-2.5 py-1 border border-neutral-900 text-[#0A0A0A]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        {project.demoLink && project.demoLink !== "#" && (
          <a
            href={project.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 bg-[#0A0A0A] text-white font-mono text-xs uppercase tracking-widest hover:bg-neutral-800 transition-colors"
          >
            <span>Live Deployment</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
        <a
          href={project.link}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-5 py-3 border border-[#0A0A0A] text-[#0A0A0A] font-mono text-xs uppercase tracking-widest hover:bg-[#0A0A0A] hover:text-white transition-colors"
        >
          <GitHub className="w-3.5 h-3.5" />
          <span>Source Code</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
