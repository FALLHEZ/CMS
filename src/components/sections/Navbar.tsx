"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function Navbar() {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let lastY = 0;

    const handleScroll = () => {
      if (!navRef.current) return;
      const currentY = window.scrollY;

      if (currentY > lastY && currentY > 80) {
        // scrolling down — hide
        navRef.current.style.transform = "translateY(-110%)";
        navRef.current.style.opacity = "0";
      } else {
        // scrolling up — show
        navRef.current.style.transform = "translateY(0)";
        navRef.current.style.opacity = "1";
      }

      lastY = currentY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 w-full z-50 px-10 py-4 transition-all duration-700"
      style={{
        background: "linear-gradient(135deg, rgba(232,237,242,0.7) 0%, rgba(240,244,248,0.7) 40%, rgba(228,238,233,0.7) 100%)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderBottom: "1px solid rgba(255,255,255,0.5)",
        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.75), 0 1px 0 rgba(200,215,210,0.2)",
        transition: "transform 0.5s cubic-bezier(0.4,0,0.2,1), opacity 0.5s ease",
      }}
    >
      {/* top shine */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none" style={{ height: "1.5px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,1) 25%, rgba(255,255,255,1) 75%, transparent)" }} />

      {/* glass reflection band */}
      <div className="absolute inset-0 pointer-events-none" style={{ background: "linear-gradient(180deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 60%, transparent 100%)" }} />

      <div className="relative max-w-7xl mx-auto flex justify-between items-center">

        <h1 className="font-black tracking-[5px] uppercase text-sm" style={{ color: "#0F2318" }}>CMS</h1>

        <div className="flex gap-10 text-xs tracking-widest uppercase" style={{ color: "#5a6a65" }}>
          <a href="/features" style={{ position: "relative", transition: "color 0.3s" }} onMouseEnter={e => (e.currentTarget.style.color = "#1D9E75")} onMouseLeave={e => (e.currentTarget.style.color = "#5a6a65")}>Features</a>
          <a href="/dashboard" style={{ position: "relative", transition: "color 0.3s" }} onMouseEnter={e => (e.currentTarget.style.color = "#1D9E75")} onMouseLeave={e => (e.currentTarget.style.color = "#5a6a65")}>Dashboard</a>
          <a href="/about" style={{ position: "relative", transition: "color 0.3s" }} onMouseEnter={e => (e.currentTarget.style.color = "#1D9E75")} onMouseLeave={e => (e.currentTarget.style.color = "#5a6a65")}>About</a>
        </div>

        <a href="/bookings" className="text-xs tracking-widest uppercase font-semibold px-6 py-2.5 transition-all duration-300" style={{ background: "rgba(255,255,255,0.35)", border: "1px solid rgba(255,255,255,0.7)", borderRadius: "6px", color: "#0F6E56", backdropFilter: "blur(12px)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.8), 0 2px 8px rgba(29,158,117,0.08)" }} onMouseEnter={e => { e.currentTarget.style.background = "#1D9E75"; e.currentTarget.style.color = "#fff"; e.currentTarget.style.borderColor = "#1D9E75"; }} onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.35)"; e.currentTarget.style.color = "#0F6E56"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.7)"; }}>Get Started</a>



      </div>
    </nav>
  );
}