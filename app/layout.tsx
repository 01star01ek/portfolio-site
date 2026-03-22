"use client";
import "./globals.css";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [cls, setCls] = useState("");

  useEffect(() => {
    // Only run on fine pointer devices
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let rx = 0, ry = 0, cx = 0, cy = 0;
    let raf: number;

    // Smooth follow
    const loop = () => {
      cx += (rx - cx) * 0.15;
      cy += (ry - cy) * 0.15;
      if (ref.current) {
        ref.current.style.left = cx + "px";
        ref.current.style.top  = cy + "px";
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const move = (e: MouseEvent) => { rx = e.clientX; ry = e.clientY; };
    const over  = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setCls(t.closest("a,button,.card,[data-cursor-big]") ? "big" : "");
    };
    const leave = () => setCls("hide");
    const enter = () => setCls("");

    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, []);

  return <div ref={ref} className={`cursor ${cls}`} />;
}

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <Link href="/" className="f-label" style={{ fontSize: ".72rem", color: "var(--ink)", textDecoration: "none" }}>
        Na Yeon Ryu
      </Link>
      <div style={{ display: "flex", gap: "clamp(1.2rem, 3vw, 2.5rem)" }}>
        {[["Work", "/#work"], ["About", "/#about"], ["Contact", "/#contact"]].map(([l, h]) => (
          <Link key={l} href={h} className="f-label"
            style={{ color: "var(--mid)", textDecoration: "none", transition: "color .2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "var(--ink)")}
            onMouseLeave={e => (e.currentTarget.style.color = "var(--mid)")}
          >{l}</Link>
        ))}
      </div>
    </nav>
  );
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <title>Na Yeon Ryu — Portfolio</title>
        <meta name="description" content="UX/UI · Web · Data Visualization Designer who codes" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body>
        <Cursor />
        <Nav />
        {children}
      </body>
    </html>
  );
}
