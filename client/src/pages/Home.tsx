/*
 * DESIGN: Editorial Magazine / Brutalist-lite
 * Fonts: Syne (headings) + Space Grotesk (body) + Space Mono (labels/dates)
 * Colors: #FFFFFF bg | #0D0D0D text | #00B4A6 teal accent | #0D1117 sidebar
 * Layout: Fixed 240px left sidebar + scrollable main content
 * Feature: EN / ZH language toggle
 */

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ChevronRight,
  BookOpen,
  GraduationCap,
  ExternalLink,
  Languages,
} from "lucide-react";
import {
  type Lang,
  content,
  experiences,
  certifications,
  skillsData,
  awardsData,
  paperData,
  contactData,
} from "@/lib/i18n";

// ─── Skill Bar ────────────────────────────────────────────────────────────────

function SkillBar({ name, level }: { name: string; level: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="mb-4">
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium text-gray-700" style={{ fontFamily: "var(--font-body)" }}>
          {name}
        </span>
        <span className="text-xs text-gray-400" style={{ fontFamily: "var(--font-mono)" }}>
          {level}%
        </span>
      </div>
      <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: "var(--teal)" }}
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
        />
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [activeSection, setActiveSection] = useState("about");
  const t = content[lang];
  const exps = experiences[lang];
  const certs = certifications[lang];
  const skills = skillsData[lang];
  const awardsList = awardsData[lang];
  const paper = paperData[lang];
  const contacts = contactData[lang];

  const toggleLang = () => setLang((l) => (l === "en" ? "zh" : "en"));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    t.nav.ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [lang]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const contactIcons = [
    <Phone size={18} />,
    <Mail size={18} />,
    <MapPin size={18} />,
    <Globe size={18} />,
  ];

  return (
    <div className="flex min-h-screen bg-white">
      {/* ── Sidebar ── */}
      <aside
        className="hidden lg:flex flex-col fixed left-0 top-0 h-screen w-60 z-50 py-10 px-8"
        style={{ background: "var(--sidebar-bg)" }}
      >
        {/* Name block */}
        <div className="mb-10">
          <div
            className="text-xs tracking-widest uppercase mb-3"
            style={{ color: "var(--teal)", fontFamily: "var(--font-mono)" }}
          >
            {t.nav.portfolio}
          </div>
          <h1
            className="text-white text-xl font-bold leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {lang === "en" ? (
              <>
                Chung Yiu Wing
                <br />
                <span style={{ color: "var(--teal)" }}>Brian</span>
              </>
            ) : (
              <>
                鍾耀榮
                <br />
                <span style={{ color: "var(--teal)" }}>Brian</span>
              </>
            )}
          </h1>
          <p className="text-gray-400 text-xs mt-2" style={{ fontFamily: "var(--font-body)" }}>
            {t.nav.tagline}
          </p>
        </div>

        {/* Nav */}
        <nav className="flex-1">
          <ul className="space-y-1">
            {t.nav.items.map((label, i) => {
              const id = t.nav.ids[i];
              return (
                <li key={id}>
                  <button
                    onClick={() => scrollTo(id)}
                    className="w-full text-left px-4 py-2.5 rounded text-sm transition-all duration-200"
                    style={{
                      fontFamily: "var(--font-body)",
                      color: activeSection === id ? "#ffffff" : "#9ca3af",
                      fontWeight: activeSection === id ? 600 : 400,
                      background: activeSection === id ? "rgba(0,180,166,0.12)" : "transparent",
                      borderLeft: activeSection === id ? "3px solid var(--teal)" : "3px solid transparent",
                    }}
                  >
                    {label}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Lang toggle */}
        <button
          onClick={toggleLang}
          className="flex items-center gap-2 mt-4 px-4 py-2 rounded text-sm font-medium transition-all"
          style={{
            fontFamily: "var(--font-mono)",
            color: "var(--teal)",
            border: "1px solid rgba(0,180,166,0.3)",
            background: "rgba(0,180,166,0.06)",
          }}
        >
          <Languages size={14} />
          {t.nav.langSwitch}
        </button>

        {/* Contact quick links */}
        <div className="mt-4 space-y-2 pt-4 border-t border-white/10">
          <a
            href="mailto:yiuwing16781678@gmail.com"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-xs"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <Mail size={12} />
            <span className="truncate">yiuwing16781678@gmail.com</span>
          </a>
          <a
            href="tel:+85297699995"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-xs"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <Phone size={12} />
            +852 9769 9995
          </a>
          <a
            href="https://chungyiuwing.github.io/yiuwingBrian/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors text-xs"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <Globe size={12} />
            {t.nav.githubPages}
          </a>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="flex-1 lg:ml-60 pb-20 lg:pb-0">
        {/* Hero */}
        <div
          className="relative h-[420px] lg:h-[480px] flex items-end overflow-hidden"
          style={{
            backgroundImage: `url(https://d2xsxph8kpxj0f.cloudfront.net/310519663578211032/W54raVh2tiAkUHTEQ4skVY/brian_hero_bg-5tTRD4SVHYwXjU8zE7oR9W.webp)`,
            backgroundSize: "cover",
            backgroundPosition: "center top",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

          {/* Mobile lang toggle */}
          <button
            onClick={toggleLang}
            className="lg:hidden absolute top-4 right-4 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-medium"
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--teal)",
              border: "1px solid rgba(0,180,166,0.4)",
              background: "rgba(13,17,23,0.7)",
            }}
          >
            <Languages size={12} />
            {t.nav.langSwitch}
          </button>

          <div className="relative z-10 px-8 lg:px-16 pb-12 w-full">
            <motion.div
              key={lang}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            >
              <div
                className="text-xs tracking-widest uppercase mb-3"
                style={{ color: "var(--teal)", fontFamily: "var(--font-mono)" }}
              >
                {t.hero.location}
              </div>
              <h1
                className="text-white text-4xl lg:text-6xl font-extrabold leading-none mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {t.hero.title1}
                <br />
                <span style={{ color: "var(--teal)" }}>{t.hero.title2}</span>
              </h1>
              <p
                className="text-gray-300 text-base lg:text-lg max-w-xl"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {t.hero.subtitle}
              </p>
            </motion.div>
          </div>
        </div>

        {/* Content Sections */}
        <div className="px-8 lg:px-16 max-w-4xl">

          {/* About */}
          <section id="about" className="py-16 border-b border-gray-100 scroll-mt-8">
            <motion.div
              key={`about-${lang}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-2">{t.about.sectionLabel}</div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900" style={{ fontFamily: "var(--font-heading)" }}>
                {t.about.sectionTitle}
              </h2>
              <p className="text-gray-600 text-base leading-relaxed max-w-2xl" style={{ fontFamily: "var(--font-body)" }}>
                {t.about.p1a}
                <span style={{ color: "var(--teal)" }} className="font-semibold">{t.about.p1b}</span>
                {t.about.p1c}
              </p>
              <p className="text-gray-600 text-base leading-relaxed max-w-2xl mt-4" style={{ fontFamily: "var(--font-body)" }}>
                {t.about.p2a}
                <span style={{ color: "var(--teal)" }} className="font-semibold">{t.about.p2b}</span>
                {t.about.p2c}
              </p>
            </motion.div>
          </section>

          {/* Experience */}
          <section id="experience" className="py-16 border-b border-gray-100 scroll-mt-8">
            <motion.div
              key={`exp-${lang}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-2">{t.experience.sectionLabel}</div>
              <h2 className="text-3xl font-bold mb-10 text-gray-900" style={{ fontFamily: "var(--font-heading)" }}>
                {t.experience.sectionTitle}
              </h2>

              <div className="space-y-8">
                {exps.map((exp, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07, duration: 0.4 }}
                    className="job-card bg-white border border-gray-100 rounded-lg p-6 shadow-sm"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-lg font-bold text-gray-900" style={{ fontFamily: "var(--font-heading)" }}>
                            {exp.role}
                          </h3>
                          {exp.type === "current" && (
                            <span
                              className="text-xs px-2 py-0.5 rounded-full font-medium"
                              style={{ background: "rgba(0,180,166,0.1)", color: "var(--teal)", fontFamily: "var(--font-mono)" }}
                            >
                              {t.experience.current}
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mt-0.5" style={{ fontFamily: "var(--font-body)" }}>
                          {exp.company}
                          {exp.product && <span className="text-gray-400"> · {exp.product}</span>}
                        </p>
                      </div>
                      <span className="text-xs text-gray-400 whitespace-nowrap" style={{ fontFamily: "var(--font-mono)" }}>
                        {exp.period}
                      </span>
                    </div>

                    {exp.description && (
                      <p
                        className="text-gray-500 text-sm leading-relaxed mb-4 border-l-2 border-gray-100 pl-3"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {exp.description}
                      </p>
                    )}

                    <div className="space-y-3">
                      {exp.highlights.map((h, j) => (
                        <div key={j} className="flex gap-3">
                          <ChevronRight size={14} className="mt-0.5 flex-shrink-0" style={{ color: "var(--teal)" }} />
                          <div>
                            <span className="text-sm font-semibold text-gray-800" style={{ fontFamily: "var(--font-body)" }}>
                              {h.title}:{" "}
                            </span>
                            <span className="text-sm text-gray-600" style={{ fontFamily: "var(--font-body)" }}>
                              {h.detail}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Education */}
          <section id="education" className="py-16 border-b border-gray-100 scroll-mt-8">
            <motion.div
              key={`edu-${lang}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-2">{t.education.sectionLabel}</div>
              <h2 className="text-3xl font-bold mb-8 text-gray-900" style={{ fontFamily: "var(--font-heading)" }}>
                {t.education.sectionTitle}
              </h2>

              <div className="job-card bg-white border border-gray-100 rounded-lg p-6 shadow-sm mb-8">
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(0,180,166,0.1)" }}
                  >
                    <GraduationCap size={22} style={{ color: "var(--teal)" }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap justify-between gap-2">
                      <h3 className="text-lg font-bold text-gray-900" style={{ fontFamily: "var(--font-heading)" }}>
                        {t.education.uniName}
                      </h3>
                      <span className="text-xs text-gray-400" style={{ fontFamily: "var(--font-mono)" }}>
                        {t.education.uniPeriod}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: "var(--font-body)" }}>
                      {t.education.uniDegree}
                    </p>
                    <div className="mt-3">
                      <span
                        className="text-xs px-2.5 py-1 rounded-full font-semibold"
                        style={{ background: "rgba(0,180,166,0.1)", color: "var(--teal)", fontFamily: "var(--font-mono)" }}
                      >
                        GPA 3.5 / 4.0
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <h3 className="text-lg font-bold text-gray-800 mb-4" style={{ fontFamily: "var(--font-heading)" }}>
                {t.education.certTitle}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {certs.map((cert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg border border-gray-100"
                  >
                    <span className="text-xl">{cert.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-gray-800" style={{ fontFamily: "var(--font-body)" }}>
                        {cert.name}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5" style={{ fontFamily: "var(--font-body)" }}>
                        {cert.issuer}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Skills */}
          <section id="skills" className="py-16 border-b border-gray-100 scroll-mt-8">
            <motion.div
              key={`skills-${lang}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-2">{t.skills.sectionLabel}</div>
              <h2 className="text-3xl font-bold mb-8 text-gray-900" style={{ fontFamily: "var(--font-heading)" }}>
                {t.skills.sectionTitle}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12">
                {skills.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                ))}
              </div>
            </motion.div>
          </section>

          {/* Awards */}
          <section id="awards" className="py-16 border-b border-gray-100 scroll-mt-8">
            <motion.div
              key={`awards-${lang}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-2">{t.awards.sectionLabel}</div>
              <h2 className="text-3xl font-bold mb-8 text-gray-900" style={{ fontFamily: "var(--font-heading)" }}>
                {t.awards.sectionTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {awardsList.map((award, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="job-card p-5 bg-white border border-gray-100 rounded-lg shadow-sm"
                  >
                    <div className="text-2xl mb-3">{award.icon}</div>
                    <h3 className="text-sm font-bold text-gray-900 mb-1" style={{ fontFamily: "var(--font-heading)" }}>
                      {award.title}
                    </h3>
                    <p className="text-xs text-gray-400 mb-2" style={{ fontFamily: "var(--font-body)" }}>
                      {award.org}
                    </p>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{ background: "rgba(0,180,166,0.1)", color: "var(--teal)", fontFamily: "var(--font-mono)" }}
                    >
                      {award.result}
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Conference Paper */}
              <div className="p-5 bg-gray-950 rounded-lg">
                <div className="flex items-start gap-3">
                  <BookOpen size={18} className="mt-0.5 flex-shrink-0" style={{ color: "var(--teal)" }} />
                  <div>
                    <div className="text-xs mb-2" style={{ color: "var(--teal)", fontFamily: "var(--font-mono)" }}>
                      {t.awards.paperLabel}
                    </div>
                    <p className="text-white text-sm font-medium leading-relaxed mb-2" style={{ fontFamily: "var(--font-body)" }}>
                      {paper.title}
                    </p>
                    <p className="text-gray-400 text-xs" style={{ fontFamily: "var(--font-body)" }}>
                      {paper.conference}
                    </p>
                    <span
                      className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full"
                      style={{ background: "rgba(0,180,166,0.15)", color: "var(--teal)", fontFamily: "var(--font-mono)" }}
                    >
                      {paper.status}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Contact */}
          <section id="contact" className="py-16 scroll-mt-8">
            <motion.div
              key={`contact-${lang}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-2">{t.contact.sectionLabel}</div>
              <h2 className="text-3xl font-bold mb-8 text-gray-900" style={{ fontFamily: "var(--font-heading)" }}>
                {t.contact.sectionTitle}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contacts.map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                  >
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel="noreferrer"
                        className="flex items-center gap-4 p-5 bg-white border border-gray-100 rounded-lg shadow-sm hover:border-teal-300 hover:shadow-md transition-all group"
                      >
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform"
                          style={{ background: "rgba(0,180,166,0.1)", color: "var(--teal)" }}
                        >
                          {contactIcons[i]}
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-gray-400" style={{ fontFamily: "var(--font-mono)" }}>
                            {item.label}
                          </p>
                          <p className="text-sm font-medium text-gray-800 truncate" style={{ fontFamily: "var(--font-body)" }}>
                            {item.value}
                          </p>
                        </div>
                        <ExternalLink size={14} className="ml-auto flex-shrink-0 text-gray-300 group-hover:text-teal-400 transition-colors" />
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-5 bg-white border border-gray-100 rounded-lg shadow-sm">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: "rgba(0,180,166,0.1)", color: "var(--teal)" }}
                        >
                          {contactIcons[i]}
                        </div>
                        <div>
                          <p className="text-xs text-gray-400" style={{ fontFamily: "var(--font-mono)" }}>
                            {item.label}
                          </p>
                          <p className="text-sm font-medium text-gray-800" style={{ fontFamily: "var(--font-body)" }}>
                            {item.value}
                          </p>
                        </div>
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>
        </div>

        {/* Footer */}
        <footer
          className="px-8 lg:px-16 py-8 border-t border-gray-100"
          style={{ background: "var(--sidebar-bg)" }}
        >
          <p className="text-gray-500 text-xs text-center" style={{ fontFamily: "var(--font-mono)" }}>
            {t.footer}
          </p>
        </footer>
      </main>

      {/* Mobile bottom nav */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around py-3 px-2"
        style={{ background: "var(--sidebar-bg)", borderTop: "1px solid rgba(255,255,255,0.08)" }}
      >
        {t.nav.items.slice(0, 5).map((label, i) => {
          const id = t.nav.ids[i];
          return (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className="text-xs py-1 px-2 rounded transition-colors"
              style={{
                color: activeSection === id ? "var(--teal)" : "#6b7280",
                fontWeight: activeSection === id ? 600 : 400,
                fontFamily: "var(--font-body)",
              }}
            >
              {label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
