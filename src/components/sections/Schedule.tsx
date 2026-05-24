"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SCHEDULE_ITEMS = [
  {
    time: "08:00",
    period: "AM",
    title: "Pick-Up Window",
    desc: "Your vehicle is prepped, detailed, and waiting. Our team does a full walkthrough with you before you leave.",
    tag: "Daily",
    accent: "#C17A3A",
  },
  {
    time: "12:00",
    period: "PM",
    title: "Midday Check-In",
    desc: "Optional concierge check-in available for extended rentals. Fuel top-up and any assistance handled on-site.",
    tag: "Optional",
    accent: "#4a8aba",
  },
  {
    time: "06:00",
    period: "PM",
    title: "Return Window",
    desc: "Standard return by 6 PM. After-hours drop-off available for all vehicles with our secure key-box system.",
    tag: "Daily",
    accent: "#C17A3A",
  },
  {
    time: "24/7",
    period: "",
    title: "Roadside Assistance",
    desc: "Every booking includes around-the-clock roadside support. One call and we handle everything — no questions asked.",
    tag: "Always On",
    accent: "#1D9E75",
  },
];

export default function Schedule() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 60,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 80%" },
      });

      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.from(el, {
          opacity: 0,
          y: 50,
          duration: 1,
          ease: "power3.out",
          delay: i * 0.08,
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="schedule"
      ref={sectionRef}
      style={{
        background: "#080d14",
        padding: "140px 48px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(42,58,80,0.13) 1px, transparent 1px), linear-gradient(90deg, rgba(42,58,80,0.13) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: "800px",
          height: "800px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(193,122,58,0.05) 0%, transparent 70%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
        }}
      />

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Heading */}
        <div
          ref={headingRef}
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            marginBottom: "96px",
            flexWrap: "wrap",
            gap: "32px",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "11px",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: "#C17A3A",
                marginBottom: "16px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <span
                style={{
                  width: "28px",
                  height: "1px",
                  background: "#C17A3A",
                  display: "inline-block",
                }}
              />
              05 — Schedule
            </p>
            <h2
              style={{
                fontSize: "clamp(48px, 7vw, 96px)",
                fontWeight: 900,
                letterSpacing: "-0.04em",
                color: "#e8e6e0",
                lineHeight: 1.0,
              }}
            >
              Your day,
              <br />
              <span style={{ color: "#C17A3A" }}>planned.</span>
            </h2>
          </div>
          <p
            style={{
              fontSize: "14px",
              color: "#3a5a74",
              lineHeight: 1.8,
              maxWidth: "320px",
              textAlign: "right",
            }}
          >
            Every rental runs on a clear, simple schedule. No guesswork — just
            seamless handoffs from start to finish.
          </p>
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div
            style={{
              position: "absolute",
              left: "120px",
              top: 0,
              bottom: 0,
              width: "1px",
              background:
                "linear-gradient(to bottom, transparent, #1a2a3a 10%, #1a2a3a 90%, transparent)",
            }}
          />

          <div
            style={{ display: "flex", flexDirection: "column", gap: "0px" }}
          >
            {SCHEDULE_ITEMS.map((item, i) => (
              <div
                key={i}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                style={{
                  display: "grid",
                  gridTemplateColumns: "120px 1fr",
                  gap: "0",
                  padding: "48px 0",
                  borderBottom:
                    i < SCHEDULE_ITEMS.length - 1
                      ? "1px solid #0d1828"
                      : "none",
                  position: "relative",
                }}
                onMouseEnter={(e) => {
                  const card = e.currentTarget.querySelector(
                    ".schedule-card"
                  ) as HTMLElement;
                  if (card) card.style.borderColor = item.accent + "55";
                }}
                onMouseLeave={(e) => {
                  const card = e.currentTarget.querySelector(
                    ".schedule-card"
                  ) as HTMLElement;
                  if (card) card.style.borderColor = "#1a2a3a";
                }}
              >
                {/* Time */}
                <div
                  style={{
                    paddingRight: "40px",
                    paddingTop: "8px",
                    position: "relative",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                      fontSize: "28px",
                      color: item.accent,
                      letterSpacing: "0.04em",
                      lineHeight: 1,
                      display: "block",
                    }}
                  >
                    {item.time}
                  </span>
                  {item.period && (
                    <span
                      style={{
                        fontSize: "10px",
                        color: "#3a5a74",
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.period}
                    </span>
                  )}

                  {/* Dot on line */}
                  <div
                    style={{
                      position: "absolute",
                      right: "-5px",
                      top: "14px",
                      width: "10px",
                      height: "10px",
                      borderRadius: "50%",
                      background: item.accent,
                      boxShadow: `0 0 12px ${item.accent}66`,
                    }}
                  />
                </div>

                {/* Card */}
                <div
                  className="schedule-card"
                  style={{
                    marginLeft: "40px",
                    background: "#0a1020",
                    border: "1px solid #1a2a3a",
                    borderRadius: "16px",
                    padding: "32px 36px",
                    transition: "border-color 0.3s ease",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "flex-start",
                    gap: "32px",
                    flexWrap: "wrap",
                  }}
                >
                  <div style={{ flex: 1, minWidth: "200px" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                        marginBottom: "12px",
                      }}
                    >
                      <h3
                        style={{
                          fontSize: "20px",
                          fontWeight: 700,
                          color: "#e8e6e0",
                          letterSpacing: "-0.02em",
                        }}
                      >
                        {item.title}
                      </h3>
                      <span
                        style={{
                          fontSize: "10px",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                          color: item.accent,
                          border: `1px solid ${item.accent}44`,
                          borderRadius: "999px",
                          padding: "3px 10px",
                        }}
                      >
                        {item.tag}
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: "14px",
                        color: "#3a5a74",
                        lineHeight: 1.75,
                        maxWidth: "480px",
                      }}
                    >
                      {item.desc}
                    </p>
                  </div>

                  {/* Step number */}
                  <span
                    style={{
                      fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                      fontSize: "64px",
                      color: "#0d1828",
                      letterSpacing: "-0.04em",
                      lineHeight: 1,
                      userSelect: "none",
                      flexShrink: 0,
                    }}
                  >
                    0{i + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
