"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { projects } from "./data";

/* ─── Fade reveal ──────────────────────────── */
function Reveal({
  children, delay = 0, y = 28, className = "",
}: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div ref={ref} className={className}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: .75, delay, ease: [.22, 1, .36, 1] }}
    >{children}</motion.div>
  );
}

/* ─── Hero ─────────────────────────────────── */
function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY   = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fadeOut = useTransform(scrollYProgress, [0, .65], [1, 0]);

  return (
    <section ref={ref} className="hero">
      {/* BG image */}
      <motion.div className="hero-bg" style={{ y: imgY }}>
        <Image src="/images/hero-bg.jpg" alt="" fill priority
          style={{ objectFit: "cover", filter: "grayscale(25%) brightness(.42)" }}
          onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
        />
      </motion.div>

      {/* Content */}
      <motion.div className="hero-content container" style={{ opacity: fadeOut }}>

        {/* Keywords */}
        <motion.div
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .7, delay: .15, ease: [.22, 1, .36, 1] }}
          style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", marginBottom: "1.8rem" }}
        >
          {["UX/UI Design", "Web Dev", "Data Visualization", "AI-Assisted"].map(k => (
            <span key={k} className="pill pill-lit" style={{ background: "rgba(255,255,255,.06)", backdropFilter: "blur(6px)" }}>{k}</span>
          ))}
        </motion.div>

        {/* Name */}
        <motion.h1
          className="f-display"
          style={{ fontSize: "clamp(3.8rem,13vw,11rem)", marginBottom: "2rem", color: "var(--white)" }}
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: .25, ease: [.22, 1, .36, 1] }}
        >
          Na Yeon<br />
          <span className="f-italic">Ryu.</span>
        </motion.h1>

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ duration: .6, delay: .6 }}
          style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1.5rem" }}
        >
          <p style={{ fontSize: "clamp(.85rem,2vw,1rem)", color: "var(--mid)", maxWidth: "30rem", lineHeight: 1.7 }}>
            Designer who codes — from Figma to production.<br />
            Based in Chuncheon, Korea.
          </p>
          <div style={{ display: "flex", gap: "clamp(1.5rem,4vw,3rem)" }}>
            {[["6+", "Projects"], ["3×", "Awards"], ["2", "Countries"]].map(([n, l]) => (
              <div key={l} style={{ textAlign: "right" }}>
                <p className="f-display" style={{ fontSize: "clamp(1.8rem,4vw,2.8rem)", color: "var(--white)", lineHeight: 1 }}>{n}</p>
                <p className="f-label" style={{ marginTop: ".3rem" }}>{l}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: .6 }}
          style={{ display: "flex", alignItems: "center", gap: ".6rem", marginTop: "2.5rem" }}
        >
          <div style={{ width: "1px", height: "2.2rem", background: "var(--border)", position: "relative", overflow: "hidden" }}>
            <motion.div
              style={{ position: "absolute", top: 0, left: 0, width: "100%", background: "var(--mid)" }}
              animate={{ height: ["0%", "100%", "100%", "0%"], top: ["0%", "0%", "100%", "100%"] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            />
          </div>
          <span className="f-label">Scroll</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─── Work card ────────────────────────────── */
function WorkCard({ p, i }: { p: typeof projects[0]; i: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: .6, delay: i * .05, ease: [.22, 1, .36, 1] }}
    >
      <Link href={`/work/${p.slug}`} className="card">
        {/* Image area */}
        <div className="card-img">
          <div className="card-placeholder">
            <span className="f-display" style={{ fontSize: "5rem", opacity: .07, color: "var(--ink)" }}>{p.num}</span>
          </div>
          <Image src={p.image} alt={p.name} fill style={{ objectFit: "cover" }}
            onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
          />
          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            transition={{ duration: .28 }}
            style={{
              position: "absolute", inset: 0,
              background: "rgba(12,12,12,.88)",
              padding: "1.6rem",
              display: "flex", flexDirection: "column", justifyContent: "flex-end",
            }}
          >
            {p.award && <p style={{ fontSize: ".72rem", color: "var(--mid)", marginBottom: ".6rem" }}>{p.award}</p>}
            <p className="f-display" style={{ fontSize: "1.5rem", color: "var(--white)", marginBottom: ".6rem", lineHeight: 1.1 }}>{p.name}</p>
            <p style={{ fontSize: ".78rem", color: "var(--mid)", lineHeight: 1.5, marginBottom: "1rem" }}>{p.tagline}</p>
            <div style={{ display: "flex", gap: ".4rem", flexWrap: "wrap" }}>
              {p.stack.map(t => <span key={t} className="pill pill-lit">{t}</span>)}
            </div>
          </motion.div>
        </div>

        {/* Body */}
        <div className="card-body">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: ".7rem" }}>
            <span className="f-label">{p.num}</span>
            <span className="f-label">{p.year}</span>
          </div>
          <h3 className="f-display" style={{ fontSize: "clamp(1.2rem,2.5vw,1.5rem)", marginBottom: ".5rem", lineHeight: 1.15 }}>
            {p.name}
          </h3>
          <p style={{ fontSize: ".8rem", color: "var(--mid)", lineHeight: 1.6, flex: 1 }}>{p.tagline}</p>
          {p.award && (
            <p style={{ fontSize: ".7rem", color: "var(--mid)", marginTop: ".8rem" }}>{p.award}</p>
          )}
          <span className="pill" style={{ marginTop: ".9rem", alignSelf: "flex-start" }}>{p.type}</span>
        </div>
      </Link>
    </motion.div>
  );
}

/* ─── About ────────────────────────────────── */
function About() {
  const skills = [
    { cat: "Design",    list: "Figma · Illustrator · Photoshop" },
    { cat: "Frontend",  list: "React · Next.js · HTML / CSS / JS" },
    { cat: "Backend",   list: "Flask · Python" },
    { cat: "Data",      list: "Power BI · Python" },
    { cat: "AI / Dev",  list: "Claude · Git · Vercel · Naver Cloud" },
  ];

  return (
    <section id="about">
      <div className="container">
        <div className="about-grid">
          {/* Left */}
          <Reveal>
            <p className="f-label" style={{ marginBottom: "1.8rem" }}>About</p>
            <h2 className="f-display" style={{ fontSize: "clamp(2.6rem,6vw,4.5rem)", marginBottom: "2rem" }}>
              I design<br /><span className="f-italic">and build.</span>
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "1.1rem",
              fontSize: ".92rem", color: "var(--mid)", lineHeight: 1.75 }}>
              <p>Most designers hand off to developers. I do both — Figma wireframe to deployed product, solo.</p>
              <p>I use AI tools (Claude) to move faster without cutting corners on craft. Every project here went from idea to production.</p>
              <p>Currently exploring Dark Pattern UX as a grad researcher at Kangwon National University.</p>
            </div>
          </Reveal>

          {/* Right */}
          <Reveal delay={.12}>
            <p className="f-label" style={{ marginBottom: "1.8rem" }}>Tools & Languages</p>
            <div style={{ borderTop: "1px solid var(--border)" }}>
              {skills.map((s) => (
                <div key={s.cat} style={{
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  padding: ".9rem 0", borderBottom: "1px solid var(--border)",
                  gap: "1rem", flexWrap: "wrap",
                }}>
                  <span className="f-label">{s.cat}</span>
                  <span style={{ fontSize: ".82rem", color: "var(--mid)", textAlign: "right" }}>{s.list}</span>
                </div>
              ))}
            </div>

            {/* Certs */}
            <div style={{ marginTop: "2rem", display: "flex", flexDirection: "column", gap: ".6rem" }}>
              {[
                "Microsoft Azure AI Fundamentals — Dec 2023",
                "Google AI Essentials — Nov 2025",
                "TOEIC Speaking IH — Aug 2025",
              ].map((c, i) => (
                <p key={i} style={{ fontSize: ".8rem", color: "var(--mid)", display: "flex", gap: ".6rem" }}>
                  <span style={{ color: "var(--muted)" }}>—</span>{c}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ─── Contact ──────────────────────────────── */
function Contact() {
  const links = [
    { label: "Email",  val: "01star01ek@gmail.com",  href: "mailto:01star01ek@gmail.com" },
    { label: "GitHub", val: "github.com/01star01ek", href: "https://github.com/01star01ek" },
    { label: "Blog",   val: "codinghaza.tistory.com",href: "https://codinghaza.tistory.com" },
  ];
  return (
    <section id="contact">
      <div className="container">
        <Reveal>
          <h2 className="f-display"
            style={{ fontSize: "clamp(3rem,10vw,8rem)", marginBottom: "3.5rem", lineHeight: .9 }}>
            Let's build<br /><span className="f-italic">something real.</span>
          </h2>
        </Reveal>
        <Reveal delay={.1}>
          <div className="contact-grid">
            {links.map((c, i) => (
              <a key={i} href={c.href} target="_blank" rel="noopener noreferrer"
                style={{
                  display: "block",
                  padding: "1.8rem 0",
                  paddingLeft: i > 0 ? "2rem" : 0,
                  paddingRight: "2rem",
                  borderLeft: i > 0 ? "1px solid var(--border)" : "none",
                  textDecoration: "none", color: "inherit",
                  transition: "opacity .2s",
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = ".45")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
              >
                <p className="f-label" style={{ marginBottom: ".5rem" }}>{c.label}</p>
                <p style={{ fontSize: ".88rem" }}>{c.val}</p>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ─── Page ─────────────────────────────────── */
export default function Home() {
  return (
    <main>
      <Hero />

      {/* Work */}
      <section id="work" style={{ paddingTop: "5rem", paddingBottom: "5rem" }}>
        <div className="container" style={{ marginBottom: "2.5rem" }}>
          <Reveal>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
              <h2 className="f-display" style={{ fontSize: "clamp(2.5rem,6vw,4rem)" }}>
                Selected <span className="f-italic">Work</span>
              </h2>
              <p className="f-label">6 projects</p>
            </div>
          </Reveal>
        </div>
        <div className="work-grid">
          {projects.map((p, i) => <WorkCard key={p.slug} p={p} i={i} />)}
        </div>
      </section>

      <About />
      <Contact />

      <footer>
        <div className="container" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem", width: "100%" }}>
          <span className="f-label">Na Yeon Ryu © 2025</span>
          <span className="f-label">Chuncheon, Korea</span>
        </div>
      </footer>
    </main>
  );
}
