import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight, Download, FileText, Mail, MapPin, Phone, Send, Globe, Linkedin } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import ProjectCard from "./components/ProjectCard.jsx";
import ProjectModal from "./components/ProjectModal.jsx";
import CVModal from "./components/CVModal.jsx";
import Footer from "./components/Footer.jsx";
import {
  profile,
  projects,
  experience,
  coCurricular,
  competencies,
  education,
  certifications,
  references,
  socialLinks
} from "./data.js";

function SectionHeader({ number, title, subtitle, meta }) {
  return (
    <div className="mb-10 border-b border-hairline pb-5">
      <div className="flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs text-accent tabular-nums">{number}</span>
          <h2 className="font-display text-3xl sm:text-4xl font-normal tracking-tight text-ink">
            {title}
          </h2>
        </div>
        {meta && (
          <span className="hidden sm:inline-block font-mono text-xs text-ink-muted tabular-nums">
            {meta}
          </span>
        )}
      </div>
      {subtitle && (
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
          {subtitle}
        </p>
      )}
    </div>
  );
}

function HeroPortrait({ className = "" }) {
  return (
    <figure className={`rounded-2xl border border-hairline bg-surface p-2 ${className}`}>
      <div className="overflow-hidden rounded-lg bg-raised aspect-[4/4.4]">
        <img
          src={profile.portrait}
          alt={`Studio portrait of ${profile.name}`}
          className="h-full w-full object-cover object-top"
        />
      </div>
      <figcaption className="flex items-center justify-between gap-2 px-2 pt-3 pb-1.5 font-mono text-xs text-ink-muted">
        <span>Jagannath University</span>
        <span className="tabular-nums">BBA Finance · 2023–Present</span>
      </figcaption>
    </figure>
  );
}

function useActiveSection(ids) {
  const [activeSection, setActiveSection] = useState(ids[0]);

  useEffect(() => {
    const observers = ids.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0.01 }
      );

      observer.observe(element);
      return observer;
    });

    return () => observers.forEach((observer) => observer?.disconnect());
  }, [ids]);

  return activeSection;
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem("portfolio-theme") || "light");
  const [selectedProject, setSelectedProject] = useState(null);
  const [isCVModalOpen, setIsCVModalOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [formStatus, setFormStatus] = useState("");

  const sectionIds = useMemo(
    () => ["home", "about", "projects", "experience", "competencies", "education", "contact"],
    []
  );
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    localStorage.setItem("portfolio-theme", theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#161513" : "#f7f4ee");
    }
  }, [theme]);

  const filteredCompetencies = useMemo(() => {
    if (activeCategory === "All") return competencies;
    return competencies.filter((group) => group.category === activeCategory);
  }, [activeCategory]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const senderName = String(formData.get("name") || "").trim();
    const org = String(formData.get("company") || "").trim();
    const senderEmail = String(formData.get("email") || "").trim();
    const body = String(formData.get("message") || "").trim();

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${senderName}${org ? ` (${org})` : ""}`
    );
    const fullBody = encodeURIComponent(
      `Name: ${senderName}\nOrganization: ${org || "Not specified"}\nEmail: ${senderEmail}\n\n${body}`
    );

    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${fullBody}`;
    setFormStatus(`Email draft prepared for ${profile.email}`);
    event.currentTarget.reset();
  };

  return (
    <div className="min-h-screen bg-page text-ink transition-colors duration-150 print:bg-white print:text-black print:min-h-0">
      <Navbar
        activeSection={activeSection}
        theme={theme}
        onThemeToggle={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
        onOpenCV={() => setIsCVModalOpen(true)}
      />

      <main className="print:hidden">
        {/* HERO SECTION */}
        <section
          id="home"
          className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20 lg:pb-20"
        >
          <motion.div
            className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Left Content */}
            <div>
              <p className="font-mono text-xs text-accent">{profile.title}</p>

              <h1 className="mt-3 font-display text-[40px] sm:text-[52px] lg:text-[60px] font-normal leading-[1.04] tracking-[-0.025em] text-ink">
                {profile.name}
              </h1>

              <p className="mt-3 max-w-[36rem] text-lg sm:text-xl leading-7 text-ink-secondary">
                {profile.heroHeadline}
              </p>

              {/* Mobile Portrait — Positioned directly above Career Objective / Intro on phones */}
              <div className="my-6 block lg:hidden max-w-sm">
                <HeroPortrait />
              </div>

              {/* Homepage Intro / Career Objective */}
              <div className="mt-6 rounded-xl border border-hairline bg-surface p-5">
                <p className="text-sm leading-relaxed text-ink-secondary text-pretty">
                  {profile.heroIntro}
                </p>
              </div>

              {/* Primary, Secondary Actions & Quiet Contact Link */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-white dark:bg-ink dark:text-page transition-colors duration-150 hover:opacity-90 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <span>View My Work</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                </a>

                <a
                  href={profile.cvPdf}
                  download="Md-Rafatullah-CV.pdf"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-lg border border-hairline bg-raised px-5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  <Download className="h-4 w-4 text-ink-secondary" strokeWidth={1.5} />
                  <span>Download CV</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex h-12 items-center px-3 text-sm font-medium text-ink-secondary transition-colors duration-150 hover:text-ink"
                >
                  Contact Me
                </a>
              </div>

              {/* Direct Meta Row */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  <span>{profile.location}</span>
                </span>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-ink"
                >
                  <Mail className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  <span>{profile.email}</span>
                </a>
                <a
                  href={`tel:${profile.phoneHref}`}
                  className="inline-flex items-center gap-1.5 font-mono transition-colors duration-150 hover:text-ink tabular-nums"
                >
                  <Phone className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  <span>{profile.phone}</span>
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors duration-150 hover:text-ink"
                >
                  <Linkedin className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Desktop Portrait */}
            <div className="hidden lg:block">
              <HeroPortrait />
            </div>
          </motion.div>

          {/* Key Numbers Ledger (8 Stats from Updated Document) */}
          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-6 border-y border-hairline py-6 md:grid-cols-4">
            {profile.keyNumbers.map((stat) => (
              <div key={stat.label}>
                <dd className="font-mono text-2xl sm:text-3xl font-medium text-ink tabular-nums">
                  {stat.value}
                </dd>
                <dt className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </section>

        {/* 01 ABOUT & WHAT I DO */}
        <section id="about" className="border-t border-hairline bg-surface/60">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <SectionHeader
              number="01"
              title="About me"
              subtitle="Where finance meets data reporting and practical digital brand building"
              meta="Jagannath University"
            />

            <div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
              {/* About Paragraphs */}
              <div className="space-y-4 text-sm sm:text-[15px] leading-relaxed text-ink-secondary">
                {profile.aboutParagraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* What I Do */}
              <div>
                <h3 className="text-sm font-medium text-ink pb-3 border-b border-hairline">
                  What I do
                </h3>
                <div className="divide-y divide-hairline border-b border-hairline">
                  {profile.whatIDo.map((item) => (
                    <div key={item.area} className="py-4">
                      <h4 className="text-sm font-medium text-ink">{item.area}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-ink-secondary">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 02 PROJECTS */}
        <section id="projects" className="border-t border-hairline">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <SectionHeader
              number="02"
              title="Projects"
              subtitle="Corporate valuation modeling and interactive Power BI reporting with live source links"
              meta="2026"
            />

            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpenDetails={(item) => setSelectedProject(item)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 03 EXPERIENCE & LEADERSHIP */}
        <section id="experience" className="border-t border-hairline bg-surface/60">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <SectionHeader
              number="03"
              title="Experience and leadership"
              subtitle="Building an online handcrafted brand, consulting data operations, and student leadership"
              meta="2023–Present"
            />

            {/* Work Experience Ledger */}
            <div className="divide-y divide-hairline border-b border-hairline">
              {experience.map((item) => (
                <div
                  key={item.organization}
                  className="grid gap-4 py-6 md:grid-cols-[240px_1fr]"
                >
                  <div>
                    <p className="font-mono text-xs text-ink-muted tabular-nums">
                      {item.period}
                    </p>
                    <p className="mt-1 text-base font-medium text-ink">
                      {item.organization}
                    </p>
                    <p className="mt-0.5 text-xs text-ink-secondary">{item.subtitle}</p>
                    <p className="mt-0.5 text-xs text-ink-muted">{item.location}</p>
                  </div>

                  <div>
                    <h3 className="text-base font-medium text-ink">{item.role}</h3>
                    {item.summary && (
                      <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                        {item.summary}
                      </p>
                    )}

                    <ul className="mt-3 space-y-2 text-sm leading-relaxed text-ink-secondary">
                      {item.highlights.map((bullet, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {item.skillsUsed && (
                      <div className="mt-4 flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-medium text-ink-muted mr-1">
                          Skills used:
                        </span>
                        {item.skillsUsed.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md border border-hairline bg-surface px-2 py-0.5 font-mono text-xs text-ink-secondary"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Leadership & Co-curricular Activities */}
            <div className="mt-10 rounded-2xl border border-hairline bg-surface p-6">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between border-b border-hairline pb-4">
                <div>
                  <span className="font-mono text-xs text-accent">
                    Leadership and co-curricular activities
                  </span>
                  <h3 className="mt-1 text-lg font-medium text-ink">
                    {coCurricular.role}
                  </h3>
                  <p className="text-sm text-ink-secondary">{coCurricular.organization}</p>
                </div>
                <span className="font-mono text-xs text-ink-muted tabular-nums">
                  {coCurricular.period}
                </span>
              </div>

              <div className="mt-5 grid gap-6 md:grid-cols-2">
                {coCurricular.initiatives.map((init) => (
                  <div key={init.name}>
                    <h4 className="text-sm font-medium text-ink">{init.name}</h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                      {init.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 SKILLS */}
        <section id="competencies" className="border-t border-hairline">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <SectionHeader
              number="04"
              title="Skills"
              subtitle="Financial analysis, data reporting, digital marketing, software tools, and languages"
              meta="5 categories"
            />

            {/* Category Filter */}
            <div className="mb-8 flex flex-wrap gap-2">
              {["All", ...competencies.map((c) => c.category)].map((tab) => {
                const isActive = activeCategory === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveCategory(tab)}
                    className={`h-9 rounded-lg px-3.5 text-xs font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                      isActive
                        ? "border border-ink/20 bg-raised text-ink"
                        : "border border-hairline bg-surface text-ink-secondary hover:bg-raised hover:text-ink"
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Specification Ledger */}
            <div className="divide-y divide-hairline border-y border-hairline">
              {filteredCompetencies.map((group) => (
                <div
                  key={group.category}
                  className="grid gap-3 py-5 sm:grid-cols-[240px_1fr] sm:items-baseline"
                >
                  <h3 className="text-sm font-medium text-ink">{group.category}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-hairline bg-surface px-2.5 py-1 text-xs text-ink-secondary"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 05 EDUCATION, CERTIFICATIONS & CAREER GOALS */}
        <section id="education" className="border-t border-hairline bg-surface/60">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <SectionHeader
              number="05"
              title="Education, certifications and goals"
              subtitle="Academic degrees, analytics and digital marketing training, and long-term direction"
              meta="2019–2026"
            />

            <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr]">
              {/* Education + Career Goals */}
              <div>
                <h3 className="text-sm font-medium text-ink-secondary pb-3 border-b border-hairline">
                  Education
                </h3>
                <div className="divide-y divide-hairline border-b border-hairline">
                  {education.map((edu) => (
                    <div key={edu.institution} className="py-5">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="text-base font-medium text-ink">{edu.degree}</h4>
                        <span className="font-mono text-xs text-ink-muted tabular-nums shrink-0">
                          {edu.period}
                        </span>
                      </div>
                      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                        <p className="text-sm text-ink-secondary">
                          {edu.displayInstitution || edu.institution}
                        </p>
                        <span className="font-mono text-xs font-medium text-accent tabular-nums">
                          {edu.result}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Career Goals */}
                <div className="mt-8 rounded-2xl border border-hairline bg-surface p-6">
                  <span className="font-mono text-xs text-accent">Career goals</span>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {profile.careerGoals}
                  </p>
                </div>
              </div>

              {/* Certifications */}
              <div>
                <h3 className="text-sm font-medium text-ink-secondary pb-3 border-b border-hairline">
                  Certifications
                </h3>
                <div className="divide-y divide-hairline border-b border-hairline">
                  {certifications.map((cert) => (
                    <div key={cert.title} className="py-5">
                      <div className="flex items-baseline justify-between gap-4">
                        <h4 className="text-base font-medium text-ink">{cert.title}</h4>
                        <span className="font-mono text-xs text-ink-muted tabular-nums shrink-0">
                          {cert.year}
                        </span>
                      </div>
                      <p className="mt-0.5 text-sm text-accent font-medium">{cert.issuer}</p>
                      {cert.description && (
                        <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                          {cert.description}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 06 REFERENCES & CONTACT */}
        <section id="contact" className="border-t border-hairline">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
            <SectionHeader
              number="06"
              title="References and contact"
              subtitle="Available for internship and entry-level roles in finance, accounts, data analysis, and digital marketing"
              meta={profile.fullLocation}
            />

            {/* Academic References */}
            <div className="mb-12">
              <h3 className="text-sm font-medium text-ink-secondary pb-3 border-b border-hairline">
                References
              </h3>
              <div className="mt-4 grid gap-6 md:grid-cols-2">
                {references.map((ref) => (
                  <div
                    key={ref.email}
                    className="rounded-xl border border-hairline bg-surface p-5"
                  >
                    <h4 className="text-base font-medium text-ink">{ref.name}</h4>
                    <p className="mt-1 text-sm text-ink-secondary">{ref.title}</p>
                    <div className="mt-3 pt-3 border-t border-hairline flex flex-wrap gap-x-4 gap-y-1 text-xs font-mono text-ink-muted">
                      <a
                        href={`mailto:${ref.email}`}
                        className="transition-colors duration-150 hover:text-ink"
                      >
                        {ref.email}
                      </a>
                      <a
                        href={`tel:${ref.phoneHref}`}
                        className="transition-colors duration-150 hover:text-ink tabular-nums"
                      >
                        {ref.phone}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
              {/* Direct Contact Details */}
              <div>
                <div className="divide-y divide-hairline border-y border-hairline">
                  {socialLinks.map((link) => {
                    const isExternal = link.href.startsWith("http");
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noreferrer" : undefined}
                        className="flex items-center justify-between gap-4 py-4 text-sm transition-colors duration-150 hover:text-accent"
                      >
                        <span className="text-ink-muted w-24 shrink-0">{link.label}</span>
                        <span className="font-mono text-xs sm:text-sm text-ink truncate flex-1">
                          {link.value}
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-ink-muted shrink-0" strokeWidth={1.5} />
                      </a>
                    );
                  })}
                  <div className="flex items-center justify-between gap-4 py-4 text-sm">
                    <span className="text-ink-muted w-24 shrink-0">Location</span>
                    <span className="font-mono text-xs sm:text-sm text-ink flex-1">
                      {profile.fullLocation}
                    </span>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setIsCVModalOpen(true)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-white dark:bg-ink dark:text-page transition-colors duration-150 hover:opacity-90"
                  >
                    <FileText className="h-4 w-4" strokeWidth={1.5} />
                    <span>Open 1-page CV</span>
                  </button>

                  <a
                    href={profile.cvPdf}
                    download="Md-Rafatullah-CV.pdf"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-hairline bg-raised px-5 text-sm font-medium text-ink transition-colors duration-150 hover:bg-surface"
                  >
                    <Globe className="h-4 w-4 text-ink-secondary" strokeWidth={1.5} />
                    <span>Download PDF</span>
                  </a>
                </div>
              </div>

              {/* Inquiry Form */}
              <form
                onSubmit={handleSubmit}
                className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8"
              >
                <h3 className="text-lg font-medium text-ink">Contact me</h3>
                <p className="mt-1 text-xs text-ink-muted">
                  Direct to {profile.email}
                </p>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-ink-secondary">
                      Name
                    </span>
                    <input
                      type="text"
                      name="name"
                      placeholder="Name"
                      required
                      className="h-10 w-full rounded-lg border border-hairline bg-page px-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs font-medium text-ink-secondary">
                      Organization
                    </span>
                    <input
                      type="text"
                      name="company"
                      placeholder="Organization"
                      className="h-10 w-full rounded-lg border border-hairline bg-page px-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                    />
                  </label>
                </div>

                <label className="mt-4 block">
                  <span className="mb-1.5 block text-xs font-medium text-ink-secondary">
                    Email
                  </span>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                    className="h-10 w-full rounded-lg border border-hairline bg-page px-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                </label>

                <label className="mt-4 block">
                  <span className="mb-1.5 block text-xs font-medium text-ink-secondary">
                    Message
                  </span>
                  <textarea
                    name="message"
                    placeholder="Role details or interview availability"
                    required
                    className="min-h-28 w-full resize-y rounded-lg border border-hairline bg-page p-3 text-sm text-ink placeholder:text-ink-muted focus:border-accent focus:outline-none"
                  />
                </label>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-accent px-5 text-sm font-medium text-white dark:bg-ink dark:text-page transition-colors duration-150 hover:opacity-90 active:scale-[0.98]"
                  >
                    <Send className="h-4 w-4" strokeWidth={1.5} />
                    <span>Send inquiry</span>
                  </button>

                  {formStatus ? (
                    <p className="font-mono text-xs text-accent">{formStatus}</p>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted tabular-nums">
                      <Phone className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>{profile.phone}</span>
                    </span>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer onOpenCV={() => setIsCVModalOpen(true)} />

      <ProjectModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
      />

      <CVModal isOpen={isCVModalOpen} onClose={() => setIsCVModalOpen(false)} />
    </div>
  );
}

export default App;
