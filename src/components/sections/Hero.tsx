"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cmsRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=2500",
          scrub: 1.4,
          pin: true,
        },
      });
      tl.to(cmsRef.current, { scale: 6, opacity: 0, duration: 1, ease: "power2.in" })
        .to(subtitleRef.current, { opacity: 0, y: -40, duration: 0.5 }, 0)
        .fromTo(taglineRef.current, { opacity: 0, y: 60, scale: 0.95 }, { opacity: 1, y: 0, scale: 1, duration: 1 }, 0.8);
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-screen overflow-hidden flex items-center justify-center"
      style={{ background: "linear-gradient(135deg, #e8edf2 0%, #f0f4f8 40%, #e4eee9 100%)" }}
    >
      {/* large blurred glass orbs for depth */}
      <div className="absolute pointer-events-none" style={{ width: "700px", height: "700px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.05) 70%)", top: "-100px", left: "-150px", filter: "blur(2px)" }} />
      <div className="absolute pointer-events-none" style={{ width: "500px", height: "500px", borderRadius: "50%", background: "radial-gradient(circle, rgba(29,158,117,0.10) 0%, transparent 70%)", bottom: "-80px", right: "-80px" }} />
      <div className="absolute pointer-events-none" style={{ width: "400px", height: "400px", borderRadius: "50%", background: "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)", bottom: "10%", left: "20%" }} />

      {/* dot grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ opacity: 0.35, backgroundImage: "radial-gradient(circle, #9aacb8 1px, transparent 1px)", backgroundSize: "28px 28px" }} />

    

      {/* horizontal reflection streak */}
      <div className="absolute pointer-events-none" style={{ width: "60%", height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.8) 30%, rgba(255,255,255,0.8) 70%, transparent)", top: "38%", left: "20%" }} />

      {/* CMS block */}
      <div className="absolute z-20 text-center">
        <p ref={subtitleRef} className="uppercase tracking-[14px] mb-10 text-sm" style={{ color: "#7a9090" }}>
          Car Management System
        </p>
        <h1 ref={cmsRef} className="font-black leading-none" style={{ fontSize: "16vw", color: "#0f1f18", letterSpacing: "-2px" }}>
          CMS
        </h1>
        <p className="mt-8 text-xs tracking-[6px] uppercase" style={{ color: "#a0b0aa" }}>
          Scroll to enter
        </p>
      </div>

      {/* Tagline */}
      <div ref={taglineRef} className="absolute z-30 text-center px-10" style={{ opacity: 0 }}>
        <h2 className="font-black leading-tight tracking-tight" style={{ fontSize: "6vw", color: "#0f1f18" }}>
          Manage.{" "}
          <span style={{ color: "#1D9E75" }}>Track.</span>{" "}
          <span style={{ color: "#b0c0ba" }}>Optimize.</span>
        </h2>
        <p className="mt-6 text-xs tracking-[8px] uppercase" style={{ color: "#8aa09a" }}>
          Everything in one system
        </p>
      </div>
    </section>
  );
}