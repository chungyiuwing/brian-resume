/*
 * DESIGN: Editorial Magazine / Brutalist-lite
 * Fonts: Syne (headings) + Space Grotesk (body) + Space Mono (labels/dates)
 * Colors: #FFFFFF bg | #0D0D0D text | #00B4A6 teal accent | #0D1117 sidebar
 * Layout: Fixed 240px left sidebar + scrollable main content
 */

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ChevronRight,
  Award,
  BookOpen,
  Briefcase,
  GraduationCap,
  Code2,
  Star,
  ExternalLink,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];

const STATS = [
  { value: 6, suffix: "+", label: "Merchants Secured" },
  { value: 15, suffix: "%", label: "User Growth Driven" },
  { value: 10, suffix: "%", label: "AHT Reduction" },
  { value: 50, suffix: "%", label: "Monitoring Accuracy ↑" },
];

const EXPERIENCES = [
  {
    company: "Konew Capital International Limited (康業信貸快遞)",
    companyShort: "Konew Capital",
    role: "Manager, Partnership & Growth",
    product: "Paykool",
    period: "Jun 2025 – Present",
    type: "current",
    description:
      "Paykool is a VISA credit card product under Konew Capital International Limited, offering flexible self-managed installment plans targeting Hong Kong's young consumer market.",
    highlights: [
      {
        title: "Group Streamline Project (K Cash)",
        detail:
          "Appointed to lead the group-level Streamline Project for parent company K Cash (HKEX: 2483.HK) while stationed at Paykool. Conducted deep restructuring of the group's overall business operations model, driving significant structural changes that enhanced resource allocation efficiency and market responsiveness.",
      },
      {
        title: "Business Development & Merchant Acquisition",
        detail:
          "Independently secured contracts with over 6 key merchant partners, introducing a stable pipeline of new customers to the platform and expanding Paykool's footprint in the BNPL and credit installment market.",
      },
      {
        title: "Partnership Scheme Design",
        detail:
          "Designed customised installment plans and partnership models tailored to the specific needs of different merchants, significantly improving merchant willingness to partner and customer conversion rates.",
      },
      {
        title: "Merchant Relations & Growth",
        detail:
          "Maintained long-term strategic partnerships, monitored performance metrics, and successfully drove a ~15% increase in new user application rates.",
      },
    ],
  },
  {
    company: "Konew Capital International Limited (康業信貸快遞)",
    companyShort: "Konew Capital",
    role: "Operations Officer",
    product: "Paykool",
    period: "Apr 2025 – Jun 2025",
    type: "past",
    description: "",
    highlights: [
      {
        title: "Team Leadership & Management",
        detail:
          "Managed a 15-member operations team, overseeing daily supervision and resource allocation. Optimised team workflows and successfully reduced average handling time (AHT) by ~10%.",
      },
      {
        title: "Emergency Response & Cross-functional Collaboration",
        detail:
          "Handled various urgent incidents, closely coordinating between frontline and IT departments. Responsible for App QA testing to optimise software stability and user experience.",
      },
      {
        title: "Card Loan Operations Setup",
        detail:
          "Established the initial operational framework for the Card Loan business, laying a solid foundation for subsequent business expansion.",
      },
    ],
  },
  {
    company: "Konew Capital International Limited (康業信貸快遞)",
    companyShort: "Konew Capital",
    role: "Management Trainee — Credit Intelligence & Risk Control",
    product: null,
    period: "Jul 2024 – Apr 2025",
    type: "past",
    description:
      "Konew Capital is a leading licensed money lender in Hong Kong under Konew Fintech Corporation Limited, specialising in property mortgage loans and personal finance with over 200 employees across Hong Kong, Taiwan, and China.",
    highlights: [
      {
        title: "Credit Approval & Risk Assessment",
        detail:
          "Assessed and approved credit card and mortgage loan (Mortgage Loan) applications, rigorously reviewing applicants' credit status to balance business growth with risk control.",
      },
      {
        title: "AI Model Development Support",
        detail:
          "Assisted in developing an AI automated approval model, leveraging statistical data and machine learning to enhance credit scoring accuracy and effectively reduce potential non-performing loan rates.",
      },
      {
        title: "Risk Control Process Standardisation",
        detail:
          "Formulated comprehensive risk control strategies, monitored Key Risk Indicators (KRIs), and ensured all approval processes met the company's high standards and compliance requirements.",
      },
    ],
  },
  {
    company: "HKSAR Government — Digital Policy Office (前 OGCIO)",
    companyShort: "OGCIO / DPO",
    role: "Governance & Resources Division (G&R) Intern",
    product: null,
    period: "Jul 2023 – Aug 2023",
    type: "past",
    description:
      "The Office of the Government Chief Information Officer (now Digital Policy Office) drives Hong Kong's digital transformation, overseeing government IT infrastructure, innovation initiatives, and smart city development.",
    highlights: [
      {
        title: "Technology Showcase Management",
        detail:
          "Set up and managed 8+ advanced technology showcase zones, featuring 4D CAVE, Virtual Reality (VR), Internet of Things (IoT), and robotics.",
      },
      {
        title: "AI Video Behaviour Analytics",
        detail:
          "Implemented an AI human behaviour detection system for security monitoring, enhancing real-time alert and monitoring accuracy by 50%.",
      },
    ],
  },
  {
    company: "China Unicom (中國聯通)",
    companyShort: "China Unicom",
    role: "Information Management Intern",
    product: null,
    period: "Nov 2022 – Feb 2023",
    type: "past",
    description: "",
    highlights: [
      {
        title: "Sensitive Data Management",
        detail:
          "Strictly maintained confidentiality and security of 2,000+ customer sensitive records, ensuring full data privacy compliance.",
      },
      {
        title: "Information Value Analysis",
        detail:
          "Identified and classified 3,000+ pieces of information, evaluating their potential impact on company business operations.",
      },
    ],
  },
  {
    company: "Wizpresso (濃說科技)",
    companyShort: "Wizpresso",
    role: "Summer Intern",
    product: null,
    period: "Jun 2022 – Sep 2022",
    type: "past",
    description:
      "Wizpresso is a leading Hong Kong-based RegTech and AI company, powering thousands of professionals in enterprise workflows with AI-driven compliance, ESG reporting, and market intelligence solutions.",
    highlights: [
      {
        title: "ESG AI Data Analysis",
        detail:
          "Utilised AI language models to analyse ESG reports of Hong Kong-listed companies, contributing to the development of quantitative ESG scoring models.",
      },
      {
        title: "Model Training & Quantification",
        detail:
          "Assisted in training models to quantitatively score ESG performance for various enterprises, identifying and classifying 3,000+ pieces of information and assessing their potential business impact.",
      },
    ],
  },
];

const CERTIFICATIONS = [
  {
    name: "Certified ESG Planner (CEP®)",
    issuer: "International Chamber of Sustainable Development",
    icon: "🌱",
  },
  {
    name: "PCI DSS v4.0 Awareness Training",
    issuer: "Evolution",
    icon: "🔒",
  },
  {
    name: "Data Science Professional Certificate",
    issuer: "Itronixsolution",
    icon: "📊",
  },
  {
    name: "Computer Hardware & Networking Certificate",
    issuer: "The Digital Adda",
    icon: "💻",
  },
];

const SKILLS = [
  { name: "Python", level: 75 },
  { name: "HTML / Web", level: 70 },
  { name: "Financial Analysis", level: 85 },
  { name: "Risk Control", level: 80 },
  { name: "Business Development", level: 90 },
  { name: "ESG Analysis", level: 78 },
  { name: "Project Management", level: 82 },
  { name: "Data Analytics", level: 72 },
];

const AWARDS = [
  {
    title: "HK Undergraduate Financial Planners of the Year Award 2022",
    org: "HKRFP",
    result: "Certificate of Excellent",
    icon: "🏆",
  },
  {
    title: "Outstanding Interdisciplinary Research Proposal Award",
    org: "CIEBPR",
    result: "Winner",
    icon: "🥇",
  },
];

const PAPER = {
  title:
    "The Impacts of Social Media Influencers on Followers' Responses to Crisis across the Five Stage of Grief: A Case Study of JPEX Scandal in Hong Kong",
  conference: "International Conference on Acceptance Information Systems (ICIS) WeB 2024",
  status: "Acceptance",
};

// ─── Animated Counter ─────────────────────────────────────────────────────────

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1200;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
      else setCount(value);
    };
    requestAnimationFrame(step);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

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
        <span className="text-xs font-mono-custom text-gray-400">{level}%</span>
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

// ─── Section Wrapper ──────────────────────────────────────────────────────────

function Section({
  id,
  label,
  title,
  children,
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="py-16 border-b border-gray-100 scroll-mt-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className="section-label mb-2">{label}</div>
        <h2
          className="text-3xl font-bold mb-10 text-gray-900"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          {title}
        </h2>
        {children}
      </motion.div>
    </section>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Home() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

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
            Portfolio
          </div>
          <h1
            className="text-white text-xl font-bold leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Chung Yiu Wing
            <br />
            <span style={{ color: "var(--teal)" }}>Brian</span>
          </h1>
          <p className="text-gray-400 text-xs mt-2" style={{ fontFamily: "var(--font-body)" }}>
            CEP® · FinTech · Growth
          </p>
        </div>

        {/* Nav */}
        <nav className="flex-1">
          <ul className="space-y-1">
            {NAV_ITEMS.map(({ id, label }) => (
              <li key={id}>
                <button
                  onClick={() => scrollTo(id)}
                  className={`w-full text-left px-4 py-2.5 rounded text-sm transition-all duration-200 ${
                    activeSection === id
                      ? "text-white font-semibold"
                      : "text-gray-400 hover:text-gray-200"
                  }`}
                  style={{
                    fontFamily: "var(--font-body)",
                    background: activeSection === id ? "rgba(0,180,166,0.12)" : "transparent",
                    borderLeft: activeSection === id ? "3px solid var(--teal)" : "3px solid transparent",
                  }}
                >
                  {label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact quick links */}
        <div className="mt-auto space-y-2 pt-6 border-t border-white/10">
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
            GitHub Pages
          </a>
        </div>
      </aside>

      {/* ── Main Content ── */}
      <main className="flex-1 lg:ml-60">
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
          <div className="relative z-10 px-8 lg:px-16 pb-12 w-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <div
                className="text-xs tracking-widest uppercase mb-3"
                style={{ color: "var(--teal)", fontFamily: "var(--font-mono)" }}
              >
                Hong Kong · FinTech Professional
              </div>
              <h1
                className="text-white text-4xl lg:text-6xl font-extrabold leading-none mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Chung Yiu Wing
                <br />
                <span style={{ color: "var(--teal)" }}>Brian</span>
              </h1>
              <p className="text-gray-300 text-base lg:text-lg max-w-xl" style={{ fontFamily: "var(--font-body)" }}>
                Manager, Partnership & Growth · Certified ESG Planner (CEP®)
              </p>
            </motion.div>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="bg-gray-950 px-8 lg:px-16 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="text-center"
              >
                <div
                  className="text-3xl font-bold"
                  style={{ color: "var(--teal)", fontFamily: "var(--font-heading)" }}
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-gray-400 text-xs mt-1" style={{ fontFamily: "var(--font-body)" }}>
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Content Sections */}
        <div className="px-8 lg:px-16 max-w-4xl">
          {/* About */}
          <section id="about" className="py-16 border-b border-gray-100 scroll-mt-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-2">01 — Introduction</div>
              <h2
                className="text-3xl font-bold mb-6 text-gray-900"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                About Me
              </h2>
              <p
                className="text-gray-600 text-base leading-relaxed max-w-2xl"
                style={{ fontFamily: "var(--font-body)" }}
              >
                A results-driven professional with a background in financial technology, frontline
                operations, and strategic partnership growth. Currently serving as Manager of
                Partnership & Growth at{" "}
                <span style={{ color: "var(--teal)" }} className="font-semibold">
                  Paykool
                </span>{" "}
                — a VISA credit card product under Konew Capital International Limited — where I lead
                the group-level Streamline Project for parent company K Cash (HKEX: 2483.HK) and
                drive merchant acquisition across Hong Kong's BNPL market.
              </p>
              <p
                className="text-gray-600 text-base leading-relaxed max-w-2xl mt-4"
                style={{ fontFamily: "var(--font-body)" }}
              >
                I hold a Bachelor of Commerce (Hons) in Financial Technology from Hong Kong Shue Yan
                University (GPA 3.5/4.0) and am a{" "}
                <span style={{ color: "var(--teal)" }} className="font-semibold">
                  Certified ESG Planner (CEP®)
                </span>
                , reflecting my commitment to integrating sustainable development with modern finance.
                My experience spans AI model development, risk control, government technology
                showcasing, and ESG data analytics.
              </p>
            </motion.div>
          </section>

          {/* Experience */}
          <section id="experience" className="py-16 border-b border-gray-100 scroll-mt-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-2">02 — Career</div>
              <h2
                className="text-3xl font-bold mb-10 text-gray-900"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Work Experience
              </h2>

              <div className="space-y-8">
                {EXPERIENCES.map((exp, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.45 }}
                    className="job-card bg-white border border-gray-100 rounded-lg p-6 shadow-sm"
                  >
                    {/* Header */}
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3
                            className="text-lg font-bold text-gray-900"
                            style={{ fontFamily: "var(--font-heading)" }}
                          >
                            {exp.role}
                          </h3>
                          {exp.type === "current" && (
                            <span
                              className="text-xs px-2 py-0.5 rounded-full font-medium"
                              style={{
                                background: "rgba(0,180,166,0.1)",
                                color: "var(--teal)",
                                fontFamily: "var(--font-mono)",
                              }}
                            >
                              Current
                            </span>
                          )}
                        </div>
                        <p className="text-gray-600 text-sm mt-0.5" style={{ fontFamily: "var(--font-body)" }}>
                          {exp.company}
                          {exp.product && (
                            <span className="text-gray-400"> · {exp.product}</span>
                          )}
                        </p>
                      </div>
                      <span
                        className="text-xs text-gray-400 whitespace-nowrap"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {exp.period}
                      </span>
                    </div>

                    {exp.description && (
                      <p
                        className="text-gray-500 text-sm leading-relaxed mb-4 pl-0 border-l-2 border-gray-100 pl-3"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {exp.description}
                      </p>
                    )}

                    {/* Highlights */}
                    <div className="space-y-3">
                      {exp.highlights.map((h, j) => (
                        <div key={j} className="flex gap-3">
                          <ChevronRight
                            size={14}
                            className="mt-0.5 flex-shrink-0"
                            style={{ color: "var(--teal)" }}
                          />
                          <div>
                            <span
                              className="text-sm font-semibold text-gray-800"
                              style={{ fontFamily: "var(--font-body)" }}
                            >
                              {h.title}:{" "}
                            </span>
                            <span
                              className="text-sm text-gray-600"
                              style={{ fontFamily: "var(--font-body)" }}
                            >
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
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-2">03 — Academic</div>
              <h2
                className="text-3xl font-bold mb-8 text-gray-900"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Education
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
                      <h3
                        className="text-lg font-bold text-gray-900"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        Hong Kong Shue Yan University
                      </h3>
                      <span
                        className="text-xs text-gray-400"
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        2020 – 2024
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm mt-1" style={{ fontFamily: "var(--font-body)" }}>
                      Bachelor of Commerce (Honors) in Financial Technology
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <span
                        className="text-xs px-2.5 py-1 rounded-full font-semibold"
                        style={{
                          background: "rgba(0,180,166,0.1)",
                          color: "var(--teal)",
                          fontFamily: "var(--font-mono)",
                        }}
                      >
                        GPA 3.5 / 4.0
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <h3
                className="text-lg font-bold text-gray-800 mb-4"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Professional Certifications
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {CERTIFICATIONS.map((cert, i) => (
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
                      <p
                        className="text-sm font-semibold text-gray-800"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
                        {cert.name}
                      </p>
                      <p
                        className="text-xs text-gray-400 mt-0.5"
                        style={{ fontFamily: "var(--font-body)" }}
                      >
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
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-2">04 — Capabilities</div>
              <h2
                className="text-3xl font-bold mb-8 text-gray-900"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Skills
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12">
                {SKILLS.map((skill) => (
                  <SkillBar key={skill.name} name={skill.name} level={skill.level} />
                ))}
              </div>
            </motion.div>
          </section>

          {/* Awards */}
          <section id="awards" className="py-16 border-b border-gray-100 scroll-mt-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-2">05 — Recognition</div>
              <h2
                className="text-3xl font-bold mb-8 text-gray-900"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Awards & Publications
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {AWARDS.map((award, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="job-card p-5 bg-white border border-gray-100 rounded-lg shadow-sm"
                  >
                    <div className="text-2xl mb-3">{award.icon}</div>
                    <h3
                      className="text-sm font-bold text-gray-900 mb-1"
                      style={{ fontFamily: "var(--font-heading)" }}
                    >
                      {award.title}
                    </h3>
                    <p
                      className="text-xs text-gray-400 mb-2"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {award.org}
                    </p>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{
                        background: "rgba(0,180,166,0.1)",
                        color: "var(--teal)",
                        fontFamily: "var(--font-mono)",
                      }}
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
                    <div
                      className="text-xs mb-2"
                      style={{ color: "var(--teal)", fontFamily: "var(--font-mono)" }}
                    >
                      Conference Paper
                    </div>
                    <p
                      className="text-white text-sm font-medium leading-relaxed mb-2"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {PAPER.title}
                    </p>
                    <p
                      className="text-gray-400 text-xs"
                      style={{ fontFamily: "var(--font-body)" }}
                    >
                      {PAPER.conference}
                    </p>
                    <span
                      className="inline-block mt-2 text-xs px-2 py-0.5 rounded-full"
                      style={{
                        background: "rgba(0,180,166,0.15)",
                        color: "var(--teal)",
                        fontFamily: "var(--font-mono)",
                      }}
                    >
                      {PAPER.status}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </section>

          {/* Contact */}
          <section id="contact" className="py-16 scroll-mt-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="section-label mb-2">06 — Connect</div>
              <h2
                className="text-3xl font-bold mb-8 text-gray-900"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                Get in Touch
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: <Phone size={18} />, label: "Phone", value: "+852 9769 9995", href: "tel:+85297699995" },
                  { icon: <Mail size={18} />, label: "Email", value: "yiuwing16781678@gmail.com", href: "mailto:yiuwing16781678@gmail.com" },
                  { icon: <MapPin size={18} />, label: "Location", value: "Hong Kong", href: null },
                  { icon: <Globe size={18} />, label: "GitHub Pages", value: "chungyiuwing.github.io/yiuwingBrian", href: "https://chungyiuwing.github.io/yiuwingBrian/" },
                ].map((item, i) => (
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
                          {item.icon}
                        </div>
                        <div>
                          <p className="text-xs text-gray-400" style={{ fontFamily: "var(--font-mono)" }}>
                            {item.label}
                          </p>
                          <p className="text-sm font-medium text-gray-800 break-all" style={{ fontFamily: "var(--font-body)" }}>
                            {item.value}
                          </p>
                        </div>
                        <ExternalLink size={14} className="ml-auto text-gray-300 group-hover:text-teal-400 transition-colors" />
                      </a>
                    ) : (
                      <div className="flex items-center gap-4 p-5 bg-white border border-gray-100 rounded-lg shadow-sm">
                        <div
                          className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ background: "rgba(0,180,166,0.1)", color: "var(--teal)" }}
                        >
                          {item.icon}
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
          className="lg:ml-0 px-8 lg:px-16 py-8 border-t border-gray-100"
          style={{ background: "var(--sidebar-bg)" }}
        >
          <p
            className="text-gray-500 text-xs text-center"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            © 2025 Chung Yiu Wing Brian · All rights reserved
          </p>
        </footer>
      </main>

      {/* Mobile bottom nav */}
      <nav
        className="lg:hidden fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around py-3 px-2"
        style={{ background: "var(--sidebar-bg)", borderTop: "1px solid rgba(255,255,255,0.08)" }}
      >
        {NAV_ITEMS.slice(0, 5).map(({ id, label }) => (
          <button
            key={id}
            onClick={() => scrollTo(id)}
            className={`text-xs py-1 px-2 rounded transition-colors ${
              activeSection === id ? "font-semibold" : "text-gray-500"
            }`}
            style={{
              color: activeSection === id ? "var(--teal)" : undefined,
              fontFamily: "var(--font-body)",
            }}
          >
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
