"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/lib/projects";
import {
  ArrowRight,
  ExternalLink,
  Mail,
  MapPin,
  Code,
  Sparkles,
  Layers,
  Database,
  Smartphone,
  Globe,
  MessageSquare,
  Cpu,
  ShoppingCart,
  Map,
  Bot,
  Wrench,
  BarChart3
} from "lucide-react";
import "./portfolio.css";

/* ── Custom GitHub SVG Icon ── */
const GithubIcon = ({ size = 18, ...props }: React.SVGProps<SVGSVGElement> & { size?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2"
    fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

/* ── 3D Interactive Tilt Card ── */
function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const [style, setStyle] = useState<React.CSSProperties>({});
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((rect.height / 2 - y) / rect.height) * 12;
    const rotateY = ((x - rect.width / 2) / rect.width) * 12;
    setStyle({
      transform: `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02,1.02,1.02)`,
      transition: "transform 0.08s ease"
    });
  };
  const handleMouseLeave = () => {
    setStyle({
      transform: "perspective(1200px) rotateX(0) rotateY(0) scale3d(1,1,1)",
      transition: "transform 0.5s cubic-bezier(0.25,1,0.5,1)"
    });
  };
  return (
    <div className={`tilt-wrapper ${className || ""}`}
      onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave} style={style}>
      <div className="tilt-inner">{children}</div>
    </div>
  );
}

/* ── Typing Effect Hook ── */
function useTypingEffect(texts: string[], speed = 80, pause = 2000) {
  const [displayed, setDisplayed] = useState("");
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayed(current.slice(0, charIndex + 1));
        if (charIndex + 1 === current.length) {
          setTimeout(() => setIsDeleting(true), pause);
        } else {
          setCharIndex(charIndex + 1);
        }
      } else {
        setDisplayed(current.slice(0, charIndex));
        if (charIndex === 0) {
          setIsDeleting(false);
          setTextIndex((textIndex + 1) % texts.length);
        } else {
          setCharIndex(charIndex - 1);
        }
      }
    }, isDeleting ? speed / 2 : speed);
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex, texts, speed, pause]);

  return displayed;
}

/* ── Skills Data ── */
const skillCategories = [
  {
    title: "Frontend Development",
    icon: <Code size={20} />,
    skills: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "shadcn/ui", "Responsive Design", "SEO Optimization"]
  },
  {
    title: "Backend & Databases",
    icon: <Database size={20} />,
    skills: ["Node.js", "REST APIs", "Supabase", "Firebase", "Firestore", "PostgreSQL", "Authentication", "Cloud Functions"]
  },
  {
    title: "AI & Automation",
    icon: <Sparkles size={20} />,
    skills: ["Google Gemini API", "OpenAI API", "AI Agents", "AI Chatbots", "Prompt Engineering", "AI SaaS Apps", "Content Generation"]
  },
  {
    title: "Mobile Development",
    icon: <Smartphone size={20} />,
    skills: ["Flutter", "Dart", "Android SDK", "OpenVPN", "WireGuard", "Google AdMob", "Play Store", "In-App Subscriptions"]
  },
  {
    title: "Maps & Geospatial",
    icon: <Map size={20} />,
    skills: ["Leaflet.js", "Mapbox", "Offline Maps", "MBTiles", "QGIS", "MapTiler", "ArcGIS", "Tile Servers"]
  },
  {
    title: "E-Commerce & SaaS",
    icon: <ShoppingCart size={20} />,
    skills: ["Multi-Vendor Platforms", "Shopping Cart", "Payment Gateways", "Dashboards", "Subscriptions", "RBAC", "Admin Panels"]
  },
  {
    title: "DevOps & Tools",
    icon: <Wrench size={20} />,
    skills: ["Git", "GitHub", "Vercel", "Netlify", "DigitalOcean", "Firebase Console", "Google Search Console"]
  },
  {
    title: "Specialized Skills",
    icon: <Cpu size={20} />,
    skills: ["PDF Processing", "Image Tools", "Web Scraping", "Real-Time Apps", "Push Notifications", "Performance Optimization"]
  }
];

/* ── Filter Categories ── */
const filterButtons = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "ai", label: "AI & Automation" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "ecommerce", label: "E-Commerce" },
  { id: "tools", label: "Web Tools" }
];

/* ── Tech pills for hero ── */
const heroTechs = ["Next.js", "React", "TypeScript", "Flutter", "Supabase", "Firebase", "Gemini AI", "OpenAI", "Tailwind CSS", "Node.js", "PostgreSQL", "Leaflet"];

/* ═══════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════ */
export default function PortfolioHome() {
  const [filter, setFilter] = useState("all");
  const typedText = useTypingEffect([
    "Full-Stack Web Applications",
    "AI-Powered SaaS Platforms",
    "Flutter Mobile Apps",
    "E-Commerce Marketplaces",
    "Offline Geospatial Maps",
    "Custom Admin Dashboards"
  ], 70, 1800);
  const [formData, setFormData] = useState({ name: "", email: "", projectType: "web-app", budget: "$1k-$5k", message: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const filteredProjects = filter === "all" ? projects : projects.filter(p => p.category === filter);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Build WhatsApp message
    const whatsappNumber = "923338579651";
    const msg = `🚀 *New Project Inquiry*\n\n👤 *Name:* ${formData.name}\n📧 *Email:* ${formData.email}\n📦 *Project Type:* ${formData.projectType}\n💰 *Budget:* ${formData.budget}\n\n📝 *Details:*\n${formData.message}`;
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`;

    // Small delay for visual feedback
    await new Promise(r => setTimeout(r, 800));
    window.open(whatsappUrl, "_blank");

    setSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", projectType: "web-app", budget: "$1k-$5k", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div className="portfolio-bg-wrapper">
      <div className="portfolio-cybergrid" />

      {/* Animated Glow Blobs */}
      <motion.div className="glow-blob glow-blob--indigo"
        animate={{ x: [0, 80, -60, 0], y: [0, -90, 70, 0], scale: [1, 1.2, 0.85, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="glow-blob glow-blob--violet"
        animate={{ x: [0, -70, 90, 0], y: [0, 80, -100, 0], scale: [1, 0.8, 1.15, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="glow-blob glow-blob--cyan"
        animate={{ x: [0, 50, -60, 0], y: [0, 60, 50, 0], scale: [1, 1.1, 0.9, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }} />

      <div className="portfolio-container">

        {/* ═══════════ HERO ═══════════ */}
        <motion.section className="portfolio-hero"
          initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 1, 0.5, 1] }}>
          <div className="portfolio-hero__content">
            <motion.div className="portfolio-hero__badge"
              initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}>
              <span /> Available for Hire &amp; Freelance
            </motion.div>

            <motion.h1 className="portfolio-hero__title"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}>
              I Build<br />
              <span className="hero-gradient-text">{typedText}</span>
              <span className="typing-cursor" />
            </motion.h1>

            <motion.p className="portfolio-hero__desc"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}>
              Hi, I&apos;m <strong>Mubashir Shah</strong> — a Full-Stack Developer, AI Engineer &amp; Mobile App Specialist
              who has shipped <strong>22+ production projects</strong> across web, mobile, AI, and geospatial platforms.
            </motion.p>

            <motion.div className="portfolio-hero__buttons"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.5 }}>
              <a href="#contact" className="btn-primary">Start a Project <ArrowRight size={18} /></a>
              <a href="#projects" className="btn-secondary">Explore My Work</a>
            </motion.div>

            <motion.div className="hero-tech-orbit"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 0.6 }}>
              {heroTechs.map((t, i) => (
                <motion.span key={t} className="hero-tech-pill"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 + i * 0.06 }}>
                  {t}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </motion.section>

        {/* ═══════════ STATS ═══════════ */}
        <motion.section className="portfolio-stats"
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.1 } } }}>
          {[
            { num: "22+", label: "Completed Projects" },
            { num: "50+", label: "Tools & Utilities Built" },
            { num: "5+", label: "Years Experience" },
            { num: "100%", label: "Client Satisfaction" }
          ].map((s, i) => (
            <motion.div key={i} className="stat-card"
              variants={{
                hidden: { opacity: 0, y: 40 },
                visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 120 } }
              }}>
              <div className="stat-card__number">{s.num}</div>
              <div className="stat-card__label">{s.label}</div>
            </motion.div>
          ))}
        </motion.section>

        {/* ═══════════ PROJECTS ═══════════ */}
        <section id="projects" style={{ scrollMarginTop: "100px" }}>
          <motion.div className="portfolio-sec-header"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <span className="portfolio-sec-header__subtitle">Portfolio</span>
            <h2 className="portfolio-sec-header__title">Featured Projects</h2>
          </motion.div>

          <motion.div className="projects-filter"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }}
            viewport={{ once: true }} transition={{ delay: 0.2 }}>
            {filterButtons.map(btn => (
              <button key={btn.id}
                className={`filter-btn ${filter === btn.id ? "filter-btn--active" : ""}`}
                onClick={() => setFilter(btn.id)}>
                {btn.label}
              </button>
            ))}
          </motion.div>

          <motion.div className="projects-grid" layout>
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <motion.div key={project.id} layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.35 }}>
                  <TiltCard>
                    <article className="project-card">
                      <div className="project-card__img-wrap">
                        <img src={project.image} alt={project.title}
                          className="project-card__img" loading="lazy" />
                        <span className="project-card__badge">{project.categoryLabel}</span>
                        {project.featured && <span className="project-card__featured">★ Featured</span>}
                      </div>
                      <div className="project-card__content">
                        <h3 className="project-card__title">{project.title}</h3>
                        <p className="project-card__desc">{project.description}</p>
                        <div className="project-card__tags">
                          {project.technologies.slice(0, 4).map(t => (
                            <span key={t} className="project-card__tag">{t}</span>
                          ))}
                          {project.technologies.length > 4 && (
                            <span className="project-card__tag">+{project.technologies.length - 4}</span>
                          )}
                        </div>
                        <div className="project-card__links">
                          {project.liveLink !== "#" ? (
                            <Link href={project.liveLink} className="project-card__link">
                              <ExternalLink size={15} /> Live Demo
                            </Link>
                          ) : (
                            <span className="project-card__link" style={{ opacity: 0.4, cursor: "default" }}>
                              <ExternalLink size={15} /> Private
                            </span>
                          )}
                          {project.githubLink && (
                            <a href={project.githubLink} target="_blank" rel="noopener noreferrer"
                              className="project-card__link">
                              <GithubIcon size={15} /> GitHub
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* ═══════════ SKILLS ═══════════ */}
        <section id="skills" style={{ scrollMarginTop: "100px" }}>
          <motion.div className="portfolio-sec-header"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            <span className="portfolio-sec-header__subtitle">Expertise</span>
            <h2 className="portfolio-sec-header__title">Technical Skills</h2>
          </motion.div>

          <div className="skills-mega-grid">
            {skillCategories.map((cat, i) => (
              <motion.div key={i} className="skill-category-card"
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                <div className="skill-category-card__header">
                  <div className="skill-category-card__icon">{cat.icon}</div>
                  <h3 className="skill-category-card__title">{cat.title}</h3>
                </div>
                <div className="skill-tags-wrap">
                  {cat.skills.map(s => (
                    <span key={s} className="skill-tag">{s}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══════════ SERVICES ═══════════ */}
        <section id="services" style={{ scrollMarginTop: "100px" }}>
          <motion.div className="portfolio-sec-header"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}>
            <span className="portfolio-sec-header__subtitle">Capabilities</span>
            <h2 className="portfolio-sec-header__title">What I Deliver</h2>
          </motion.div>

          <div className="services-grid">
            {[
              { icon: <Globe />, title: "Full-Stack Web Applications", desc: "End-to-end web platforms with modern UI, real-time data, authentication, and production-grade architecture." },
              { icon: <Bot />, title: "AI & Automation Solutions", desc: "Integrating Gemini, OpenAI, and custom AI agents into products for intelligent content generation, chatbots, and workflows." },
              { icon: <Smartphone />, title: "Flutter Mobile Applications", desc: "Native Android apps including VPN clients, location tools, subscription systems, and Play Store deployment." },
              { icon: <ShoppingCart />, title: "E-Commerce & Marketplaces", desc: "Multi-vendor marketplaces, social commerce, product management, cart systems, and payment integrations." },
              { icon: <Map />, title: "Maps & Geospatial Systems", desc: "Offline mapping solutions with vector tiles, local routing, coordinate indexing, and custom tile servers." },
              { icon: <BarChart3 />, title: "SaaS & Admin Dashboards", desc: "Analytics dashboards, admin panels, role-based access, user management, and subscription billing." }
            ].map((srv, i) => (
              <motion.div key={i} className="service-card"
                initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <div className="service-card__icon">{srv.icon}</div>
                <h3 className="service-card__title">{srv.title}</h3>
                <p className="service-card__desc">{srv.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ═══════════ CONTACT ═══════════ */}
        <motion.section id="contact" className="contact-section" style={{ scrollMarginTop: "100px" }}
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="contact-info">
            <div>
              <h2 className="contact-info__title">Let&apos;s Build Something Amazing</h2>
              <p className="contact-info__desc">
                Have a project in mind? Whether it&apos;s a web app, mobile application, AI integration, or a complete SaaS platform — I&apos;m ready to bring your vision to life.
              </p>
            </div>
            <div className="contact-details">
              <a href="https://wa.me/923338579651" target="_blank" rel="noopener noreferrer" className="contact-detail-card" style={{ cursor: "pointer", textDecoration: "none" }}>
                <div className="contact-detail-card__icon" style={{ background: "linear-gradient(135deg, rgba(37,211,102,0.15), rgba(37,211,102,0.08))", color: "#25d366" }}>
                  <MessageSquare size={20} />
                </div>
                <div className="contact-detail-card__content">
                  <div>WhatsApp (Direct)</div><div>+92 333 857 9651</div>
                </div>
              </a>
              <div className="contact-detail-card">
                <div className="contact-detail-card__icon"><Mail size={20} /></div>
                <div className="contact-detail-card__content">
                  <div>Email</div><div>mubashirshah4112@gmail.com</div>
                </div>
              </div>
              <div className="contact-detail-card">
                <div className="contact-detail-card__icon"><MapPin size={20} /></div>
                <div className="contact-detail-card__content">
                  <div>Location</div><div>Pakistan (Available Globally)</div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-wrap">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form__group">
                <label htmlFor="name" className="contact-form__label">Your Name</label>
                <input type="text" id="name" name="name" className="contact-form__input"
                  placeholder="John Doe" value={formData.name} onChange={handleInputChange} required />
              </div>
              <div className="contact-form__group">
                <label htmlFor="email" className="contact-form__label">Your Email</label>
                <input type="email" id="email" name="email" className="contact-form__input"
                  placeholder="john@example.com" value={formData.email} onChange={handleInputChange} required />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                <div className="contact-form__group">
                  <label htmlFor="projectType" className="contact-form__label">Project Type</label>
                  <select id="projectType" name="projectType" className="contact-form__select"
                    value={formData.projectType} onChange={handleInputChange}>
                    <option value="web-app">Web Application</option>
                    <option value="mobile-app">Mobile App</option>
                    <option value="ai-tool">AI Integration</option>
                    <option value="ecommerce">E-Commerce</option>
                    <option value="saas">SaaS Platform</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="contact-form__group">
                  <label htmlFor="budget" className="contact-form__label">Budget Range</label>
                  <select id="budget" name="budget" className="contact-form__select"
                    value={formData.budget} onChange={handleInputChange}>
                    <option value="under-$1k">Under $1k</option>
                    <option value="$1k-$5k">$1k - $5k</option>
                    <option value="$5k-$10k">$5k - $10k</option>
                    <option value="$10k+">$10k+</option>
                  </select>
                </div>
              </div>
              <div className="contact-form__group">
                <label htmlFor="message" className="contact-form__label">Project Details</label>
                <textarea id="message" name="message" className="contact-form__textarea"
                  placeholder="Describe your project goals, timeline, and requirements..."
                  value={formData.message} onChange={handleInputChange} required />
              </div>
              <button type="submit" className="contact-form__btn" disabled={submitting}>
                {submitting ? "Sending..." : "Send Message →"}
              </button>
            </form>
            {submitted && (
              <div className="contact-form__success">
                ✓ Message sent successfully! I&apos;ll review your requirements and respond within 24 hours.
              </div>
            )}
          </div>
        </motion.section>
      </div>
    </div>
  );
}
