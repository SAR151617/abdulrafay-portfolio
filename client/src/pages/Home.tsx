"use client";

/* Signal Noir design: neo-brutalist digital editorialism, asymmetric technical dossier layout, graphite/cyan/amber palette, Space Grotesk + IBM Plex Mono, purposeful motion. */
import { useEffect, useState, type FormEvent, type MouseEvent } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  MessageSquareText,
  MonitorCog,
  MoveUpRight,
  ScanFace,
  Send,
  X,
} from "lucide-react";

const resumeUrl = "/portfolio-assets/AbdulRafay_Resume.pdf";
const phoneNumber = "+923353997106";
const whatsappUrl = "https://wa.me/923353997106?text=Assalamualaikum%20Abdul%2C%20I%20would%20like%20to%20discuss%20a%20project%20opportunity.";

const navItems = ["about", "skills", "projects", "education", "journey", "contact"];
const skills = [
  { title: "Front-end systems", icon: Code2, items: ["HTML5", "CSS3", "JavaScript ES6+", "React.js", "Bootstrap", "Tailwind CSS"] },
  { title: "Applied development", icon: MonitorCog, items: ["Node.js", "Python", "REST API Integration", "Responsive Web Design", "Visual Studio Code", "Microsoft Office"] },
  { title: "AI direction", icon: ScanFace, items: ["Computer Vision", "Facial Recognition", "Suspicious Activity Detection", "AI-powered monitoring"] },
];
const experience = [
  { date: "OCT 2025 — MAR 2026", role: "Web Developer", company: "Scroll-N-Shop", copy: "Built responsive e-commerce websites, integrated third-party APIs and payment gateways, and improved performance across devices." },
  { date: "JUL 2025 — SEP 2025", role: "Web Developer", company: "Pakistan International Airlines", copy: "Developed and maintained web applications with senior developers, contributing to clean code, debugging, testing, and deployment." },
  { date: "APR 2024 — MAY 2025", role: "Sales Executive", company: "The Perfect Stitches Pvt. Ltd.", copy: "Worked with international clients, translated requirements for design teams, and built long-term client relationships." },
  { date: "NOV 2023 — MAR 2024", role: "Sales Agent", company: "Futunix", copy: "Sold graphic design services through international outreach and achieved the highest company-wide sales for two consecutive months." },
  { date: "AUG 2023 — NOV 2023", role: "Sales Agent (Marketing)", company: "A-Forward", copy: "Supported lead generation, customer acquisition, and prospect follow-ups in a target-oriented environment." },
];

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6, delay, ease: [0.23, 1, 0.32, 1] }}>
      {children}
    </motion.div>
  );
}

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [resumeLoading, setResumeLoading] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    const timer = window.setTimeout(() => setIntroDone(true), 2850);
    return () => { window.removeEventListener("scroll", onScroll); window.clearTimeout(timer); };
  }, []);

  useEffect(() => {
    const sections = ["home", ...navItems];
    const observers = sections.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;
      const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setActiveSection(id); }, { rootMargin: "-30% 0px -55% 0px", threshold: 0 });
      observer.observe(element);
      return observer;
    });
    return () => observers.forEach((observer) => observer?.disconnect());
  }, []);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => setCursor({ x: event.clientX, y: event.clientY });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, []);

  const skipIntro = () => setIntroDone(true);

  const downloadResume = async (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    if (resumeLoading) return;
    setResumeLoading(true);
    try {
      const response = await fetch(resumeUrl);
      if (!response.ok) throw new Error("Resume request failed");
      const blob = await response.blob();
      const blobUrl = URL.createObjectURL(blob);
      const downloadLink = document.createElement("a");
      downloadLink.href = blobUrl;
      downloadLink.download = "AbdulRafay_Resume.pdf";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
    } catch {
      window.open(resumeUrl, "_blank", "noopener,noreferrer");
    } finally {
      setResumeLoading(false);
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const subject = String(data.get("subject") || "Portfolio enquiry").trim();
    const message = String(data.get("message") || "").trim();
    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\\n");
    window.location.href = `mailto:srafayabdul03@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    event.currentTarget.reset();
  };

  const goTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <main className={`portfolio-shell ${introDone ? "intro-complete" : "intro-active"}`}>
      <motion.div className="intro-curtain" initial={{ opacity: 1 }} animate={{ opacity: introDone ? 0 : 1 }} transition={{ duration: 0.35, delay: introDone ? 0.42 : 0 }} aria-hidden={introDone}>
        <div className="intro-grid" />
        <motion.div className="intro-photo-frame" initial={{ y: 36, opacity: 0, scale: .92 }} animate={{ y: introDone ? -36 : 0, opacity: introDone ? 0 : 1, scale: introDone ? .98 : 1 }} transition={{ duration: .9, delay: .25, ease: [0.23, 1, .32, 1] }}>
          <img src="/portfolio-assets/abdul-rafay-project-photo.jpeg" alt="Abdul Rafay presenting his AI-Powered Online Invigilation Assistant project" />
          <span className="intro-photo-shade" /><span className="intro-photo-scan" /><span className="intro-corner corner-tl" /><span className="intro-corner corner-br" />
          <span className="intro-photo-label">FIELD PROOF / 001</span>
        </motion.div>
        <motion.div className="intro-copy" initial={{ y: 20, opacity: 0 }} animate={{ y: introDone ? 8 : 0, opacity: introDone ? 0 : 1 }} transition={{ duration: .7, delay: .65, ease: [0.23, 1, .32, 1] }}><span className="intro-kicker">ABDUL RAFAY / PORTFOLIO SYSTEM</span><h2>Built with<br /><em>intent.</em></h2><p>Web developer · AI direction · Karachi</p></motion.div>
        <button className="intro-skip" onClick={skipIntro} aria-label="Skip portfolio introduction">SKIP INTRO <ArrowUpRight size={13} /></button>
      </motion.div>
      <motion.div className="cursor-orb" animate={{ x: cursor.x, y: cursor.y }} transition={{ type: "spring", stiffness: 500, damping: 30 }} aria-hidden="true" />
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <a className="floating-whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat with Abdul Rafay on WhatsApp"><MessageCircle size={20} /><span>WhatsApp</span></a>
      <aside className="dossier-rail" aria-label="Portfolio orientation"><span className="brand-symbol" aria-hidden="true">AR</span><div className="rail-spine" /><span>AR / 2026</span></aside>
      <header className={`topbar ${scrolled ? "topbar-scrolled" : ""}`}>
        <button className="brand-lockup" onClick={() => goTo("home")} aria-label="Back to home">
          <span className="brand-symbol" aria-hidden="true">AR</span>
          <span className="brand-name-secondary">ABDUL RAFAY<span className="brand-dot">.</span></span>
        </button>
        <nav className={`desktop-nav ${menuOpen ? "mobile-nav-open" : ""}`} aria-label="Primary navigation">
          {navItems.map((item, index) => <button key={item} className={activeSection === item ? "nav-active" : ""} onClick={() => goTo(item)}><span>0{index + 1}</span>{item}</button>)}
        </nav>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
      </header>

      <section id="home" className="hero-section">
        <div className="hero-art" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" /><div className="hero-scan" aria-hidden="true" /><div className="hero-orbit orbit-one" aria-hidden="true" /><div className="hero-orbit orbit-two" aria-hidden="true" />
        <div className="hero-content page-pad">
          <Reveal><p className="eyebrow">WEB DEVELOPER <span>/</span> FRONT-END ENGINEER</p></Reveal>
          <Reveal delay={0.06}><h1><motion.span className="hero-line" initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: introDone ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }} transition={{ duration: .9, delay: .2, ease: [0.23, 1, .32, 1] }}>Interfaces for</motion.span><br /><motion.span className="hero-line hero-line-accent" initial={{ clipPath: "inset(0 100% 0 0)" }} animate={{ clipPath: introDone ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" }} transition={{ duration: .9, delay: .38, ease: [0.23, 1, .32, 1] }}><em>ideas that work.</em></motion.span></h1></Reveal>
          <Reveal delay={0.12}><p className="hero-copy">Computer Science graduate building responsive, user-friendly web solutions with a growing focus on AI, computer vision, and intelligent digital systems.</p></Reveal>
          <Reveal delay={0.18} className="hero-actions"><button className="button button-primary" onClick={() => goTo("projects")}>View my work <ArrowUpRight size={16} /></button><a className="button button-ghost" href={resumeUrl} onClick={downloadResume} aria-busy={resumeLoading}>{resumeLoading ? "Preparing CV..." : "Download CV"} <Download size={15} /></a></Reveal>
          <Reveal delay={0.24} className="hero-meta"><span>BASED IN KARACHI, PAKISTAN</span><span className="meta-line" /><span>AVAILABLE FOR THE NEXT CHALLENGE</span></Reveal>
        </div>
        <div className="hero-side-note">SCROLL TO EXPLORE <ChevronDown size={14} /></div>
      </section>

      <section id="about" className="about-section page-pad section-pad">
        <div className="section-intro"><SectionLabel number="01">PROFILE</SectionLabel><h2>Technical craft,<br /><span>human context.</span></h2></div>
        <div className="about-layout">
          <Reveal className="about-copy"><p className="lead-copy">I’m Abdul Rafay, a Computer Science graduate and web developer focused on turning requirements into clear, useful digital experiences.</p><p>My journey spans front-end development, responsive design, API and payment gateway integration, performance optimization, and client communication. I enjoy the point where technical detail meets the experience a person actually has with a product.</p><p>Now, I’m extending that foundation into AI and computer vision through practical, purpose-built systems.</p><button className="text-link" onClick={() => goTo("contact")}>Let’s talk <MoveUpRight size={15} /></button></Reveal>
          <Reveal delay={0.12} className="about-visual"><div className="css-evidence about-art" role="img" aria-label="Abstract technical signal field diagram"><span className="evidence-node node-a" /><span className="evidence-node node-b" /><span className="evidence-node node-c" /><span className="evidence-path path-a" /><span className="evidence-path path-b" /></div><div className="evidence-overlay"><span>TRACE / PROFILE-001</span><span>STATUS: ACTIVE</span></div><div className="visual-caption"><span>FIELD NOTE / 001</span><strong>Curiosity becomes<br />useful when shipped.</strong></div></Reveal>
        </div>
      </section>

      <section id="skills" className="skills-section section-pad page-pad">
        <div className="section-intro"><SectionLabel number="02">CAPABILITIES</SectionLabel><h2>Tools for building<br /><span>the next layer.</span></h2></div>
        <div className="skills-grid">{skills.map((skill, index) => { const Icon = skill.icon; return <Reveal key={skill.title} delay={index * 0.08} className="skill-card"><div className="card-index">0{index + 1}</div><Icon size={23} strokeWidth={1.5} /><h3>{skill.title}</h3><div className="skill-list">{skill.items.map(item => <span key={item}>{item}</span>)}</div></Reveal>; })}</div>
        <div className="tool-strip"><span>LANGUAGES</span><strong>ENGLISH — PROFESSIONAL</strong><strong>URDU — NATIVE</strong></div>
      </section>

      <section id="projects" className="projects-section section-pad page-pad">
        <div className="section-intro project-heading"><SectionLabel number="03">CASE FILES</SectionLabel><h2>One project.<br /><span>Real intent.</span></h2><p>Selected work from the experience documented in my CV. No filler—just a closer look at what was built and why.</p></div>
        <Reveal className="project-feature"><div className="project-image"><div className="css-evidence project-art" role="img" aria-label="Computer vision detection diagram"><span className="camera-frame" /><span className="face-frame" /><span className="phone-frame" /><span className="scan-line" /></div><div className="image-stamp">AI / COMPUTER VISION</div><div className="evidence-overlay project-evidence"><span>CASE FILE / 001</span><span>DETECTION LOOP: READY</span></div></div><div className="project-details"><div className="project-kicker">FINAL YEAR PROJECT <span>2022 — 2026</span></div><h3>AI-Powered Online<br /><em>Invigilation Assistant</em></h3><p>An AI-powered online examination monitoring system designed to monitor candidates, support suspicious-activity detection, and help protect examination integrity in remote assessments.</p><div className="project-features"><span><Check size={14} /> Facial recognition</span><span><Check size={14} /> Suspicious activity detection</span><span><Check size={14} /> Responsive web interface</span></div><div className="tag-row"><span>AI MONITORING</span><span>COMPUTER VISION</span><span>RESPONSIVE WEB</span></div></div></Reveal>
      </section>

      <section id="education" className="education-section section-pad page-pad"><div className="section-intro"><SectionLabel number="04">EDUCATION</SectionLabel><h2>Built on a<br /><span>solid foundation.</span></h2></div><div className="education-card"><div className="edu-year">2022 <span>—</span> 2026</div><div><p className="eyebrow">BACHELOR OF SCIENCE</p><h3>Computer Science</h3><p>Dawood University of Engineering &amp; Technology</p></div><div className="edu-icon"><Code2 size={27} /></div></div></section>

      <section id="journey" className="journey-section section-pad page-pad"><div className="section-intro"><SectionLabel number="05">EXPERIENCE</SectionLabel><h2>A learning journey<br /><span>in motion.</span></h2></div><div className="timeline">{experience.map((item, index) => <Reveal key={item.company} delay={index * 0.05} className="timeline-item"><div className="timeline-node" /><div className="timeline-date">{item.date}</div><div className="timeline-content"><h3>{item.role}</h3><p className="timeline-company">{item.company}</p><p>{item.copy}</p></div></Reveal>)}</div></section>


      <section id="contact" className="contact-section section-pad page-pad"><div className="contact-head"><SectionLabel number="06">CONTACT</SectionLabel><h2>Let’s make the<br /><em>next thing useful.</em></h2><p>For roles, collaborations, or a conversation about building thoughtful web experiences, reach out directly.</p></div><div className="contact-layout"><div className="contact-links"><a href="mailto:srafayabdul03@gmail.com"><Mail size={18} /> <span><small>EMAIL</small>srafayabdul03@gmail.com</span><ArrowUpRight size={16} /></a><a href={`tel:${phoneNumber}`}><Phone size={18} /> <span><small>PHONE</small>+92 335 3997106</span><ArrowUpRight size={16} /></a><a className="whatsapp-link" href={whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={18} /> <span><small>WHATSAPP</small>Message me directly</span><ArrowUpRight size={16} /></a><div className="contact-note"><BriefcaseBusiness size={17} /><span>Open to opportunities where front-end craft and technical curiosity can meet.</span></div><a className="cv-link" href={resumeUrl} onClick={downloadResume} aria-busy={resumeLoading}><Download size={17} /> {resumeLoading ? "Preparing the full resume..." : "Download the full resume"}</a></div><form className="contact-form" onSubmit={handleContactSubmit}><label>Name<input required name="name" placeholder="Your name" /></label><label>Email<input required type="email" name="email" placeholder="you@company.com" /></label><label>Subject<input required name="subject" placeholder="What would you like to build?" /></label><label>Message<textarea required name="message" rows={4} placeholder="A little context goes a long way." /></label><button type="submit" className="button button-primary">{sent ? <>Email draft opened <Check size={16} /></> : <>Open email draft <Send size={15} /></>}</button>{sent && <p className="form-success" role="status">Your email app should now contain a prefilled draft. If it did not open, email srafayabdul03@gmail.com directly.</p>}</form></div></section>

      <footer className="footer page-pad"><div className="footer-brand"><span className="brand-symbol" aria-hidden="true">AR</span><span>ABDUL RAFAY<span className="brand-dot">.</span></span></div><p>Designed &amp; built with curiosity, clarity, and care.</p><div className="footer-end"><span>© 2026 ABDUL RAFAY · ALL RIGHTS RESERVED</span><button onClick={() => goTo("home")}>BACK TO TOP <ChevronDown size={14} className="rotate-180" /></button></div></footer>
    </main>
  );
}
