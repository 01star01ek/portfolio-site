"use client";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { use } from "react";
import { motion } from "framer-motion";
import { projects } from "../../data";

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: .75, delay, ease: [.22, 1, .36, 1] }}
    >{children}</motion.div>
  );
}

export default function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const p = projects.find(x => x.slug === slug);
  if (!p) notFound();

  const idx  = projects.findIndex(x => x.slug === slug);
  const next = projects[(idx + 1) % projects.length];

  return (
    <main style={{ paddingTop: "5rem" }}>

      {/* Back */}
      <div className="container" style={{ paddingTop: "2rem", paddingBottom: "0" }}>
        <Reveal>
          <Link href="/#work"
            style={{ textDecoration: "none", color: "var(--mid)", fontSize: ".72rem",
              letterSpacing: ".16em", textTransform: "uppercase",
              display: "inline-flex", alignItems: "center", gap: ".5rem", transition: "color .2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--ink)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--mid)")}
          >← All Work</Link>
        </Reveal>
      </div>

      {/* Header */}
      <div className="container" style={{ paddingTop: "2.5rem", paddingBottom: "3rem" }}>
        <Reveal>
          <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap", marginBottom: "1.5rem" }}>
            {[p.num, p.type, p.year].map(t => <span key={t} className="pill">{t}</span>)}
            {p.award && <span className="pill" style={{ borderColor: "rgba(240,237,232,.4)", color: "var(--ink)" }}>{p.award}</span>}
          </div>
        </Reveal>
        <Reveal delay={.08}>
          <h1 className="f-display"
            style={{ fontSize: "clamp(2.8rem,8vw,6.5rem)", marginBottom: "1.2rem", lineHeight: .92 }}>
            {p.name}
          </h1>
        </Reveal>
        <Reveal delay={.15}>
          <p style={{ fontSize: "clamp(.92rem,2vw,1.05rem)", color: "var(--mid)", maxWidth: "38rem", lineHeight: 1.7 }}>
            {p.tagline}
          </p>
        </Reveal>
      </div>

      {/* Hero image */}
      <Reveal delay={.22}>
        <div className="container">
          <div style={{
            width: "100%", aspectRatio: "16/9", maxHeight: "65vh",
            overflow: "hidden", borderRadius: "8px",
            background: "linear-gradient(135deg, var(--surface), var(--muted) 300%)",
            position: "relative",
          }}>
            <Image src={p.image} alt={p.name} fill
              style={{ objectFit: "cover", filter: "grayscale(10%) brightness(.9)" }}
              onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
            />
            {/* Fallback number */}
            <div style={{ position: "absolute", inset: 0, display: "flex",
              alignItems: "center", justifyContent: "center", pointerEvents: "none" }}>
              <span className="f-display" style={{ fontSize: "10rem", opacity: .06, color: "var(--ink)" }}>{p.num}</span>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Detail content */}
      <section>
        <div className="container">
          <div className="detail-grid">

            {/* Background + Outcome */}
            <Reveal>
              <p className="f-label" style={{ marginBottom: "1.2rem" }}>Background</p>
              <p style={{ fontSize: ".95rem", color: "var(--mid)", lineHeight: 1.8, marginBottom: "2.5rem" }}>
                {p.background}
              </p>
              {p.outcome && (
                <>
                  <p className="f-label" style={{ marginBottom: "1rem" }}>Outcome</p>
                  <p style={{ fontSize: ".95rem", color: "var(--mid)", lineHeight: 1.8 }}>{p.outcome}</p>
                </>
              )}
            </Reveal>

            {/* Role + Stack */}
            <Reveal delay={.1}>
              <p className="f-label" style={{ marginBottom: "1.2rem" }}>What I Did</p>
              <ul style={{ listStyle: "none", marginBottom: "2.5rem" }}>
                {p.role.map((r, i) => (
                  <li key={i} style={{
                    display: "flex", gap: ".8rem", alignItems: "flex-start",
                    padding: ".9rem 0", borderBottom: "1px solid var(--border)",
                    fontSize: ".9rem", lineHeight: 1.6,
                  }}>
                    <span style={{
                      marginTop: ".55rem", width: "4px", height: "4px",
                      borderRadius: "50%", background: "var(--mid)", flexShrink: 0,
                    }} />
                    {r}
                  </li>
                ))}
              </ul>
              <p className="f-label" style={{ marginBottom: "1rem" }}>Stack</p>
              <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
                {p.stack.map(t => (
                  <span key={t} className="pill"
                    style={{ borderColor: "rgba(240,237,232,.3)", color: "var(--ink)" }}>{t}</span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Screens */}
          {p.screens && p.screens.length > 0 && (
            <div style={{ marginTop: "4rem" }}>
              <p className="f-label" style={{ marginBottom: "1.5rem" }}>Screens</p>
              <div className="screens-grid">
                {p.screens.map((src, i) => (
                  <motion.div key={i}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: .6, delay: i * .08, ease: [.22, 1, .36, 1] }}
                    style={{ borderRadius: "6px", overflow: "hidden",
                      aspectRatio: "4/3", background: "var(--surface)", position: "relative" }}
                  >
                    <Image src={src} alt={`${p.name} screen ${i + 2}`} fill
                      style={{ objectFit: "cover" }}
                      onError={e => { (e.target as HTMLImageElement).style.display = "none"; }}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Next project */}
      <div style={{ borderTop: "1px solid var(--border)", marginTop: "2rem" }}>
        <div className="container" style={{ paddingTop: "3rem", paddingBottom: "3rem" }}>
          <p className="f-label" style={{ marginBottom: "1.2rem" }}>Next Project</p>
          <Link href={`/work/${next.slug}`}
            style={{ textDecoration: "none", color: "inherit",
              display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem",
              transition: "opacity .2s" }}
            onMouseEnter={e => (e.currentTarget.style.opacity = ".5")}
            onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
          >
            <h3 className="f-display" style={{ fontSize: "clamp(1.8rem,5vw,3.2rem)" }}>{next.name}</h3>
            <span style={{ fontSize: "1.8rem", color: "var(--mid)", flexShrink: 0 }}>→</span>
          </Link>
        </div>
      </div>

      <footer>
        <div className="container" style={{ display: "flex", justifyContent: "space-between",
          flexWrap: "wrap", gap: "1rem", width: "100%" }}>
          <span className="f-label">Na Yeon Ryu © 2025</span>
          <Link href="/" className="f-label"
            style={{ textDecoration: "none", color: "var(--mid)", transition: "color .2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--ink)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--mid)")}
          >Back to home</Link>
        </div>
      </footer>
    </main>
  );
}
