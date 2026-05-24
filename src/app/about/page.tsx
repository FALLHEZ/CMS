"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";

// ─── Theme Tokens ─────────────────────────────────────────────────────────────
const T = {
  bg:        "#F2F0EB",   // stone base
  bgAlt:     "#ECEAE4",   // slightly darker stone surface
  bgDeep:    "#E4E1DA",   // card / inset surfaces
  ink:       "#141410",   // near-black type
  inkMid:    "#141410CC", // 80% type
  inkFaint:  "#14141066", // 40% type
  accent:    "#91e3ec",   // cyan
  accentDim: "#00B4C820", // cyan 12%
  accentMid: "#00B4C840", // cyan 25%
  border:    "#141410",
  borderFaint: "#14141018",
};

// ─── Types ────────────────────────────────────────────────────────────────────
interface StatItem  { value: string; label: string }
interface TimelineEntry { year: string; title: string; body: string }
interface ValueItem { glyph: string; title: string; body: string }

// ─── Hook: Intersection Reveal ────────────────────────────────────────────────
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

// ─── Hook: Parallax (scroll-driven translateY) ────────────────────────────────
function useParallax(speed = 0.2) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2 - window.innerHeight / 2;
      el.style.transform = `translateY(${center * speed}px)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [speed]);
  return ref;
}

// ─── Hook: Custom Cursor ──────────────────────────────────────────────────────
function useCustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const dot = dotRef.current; const ring = ringRef.current;
    if (!dot || !ring) return;
    let mx = 0, my = 0, rx = 0, ry = 0, raf = 0;
    const onMove = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx - 5}px,${my - 5}px)`;
    };
    const tick = () => {
      rx += (mx - rx) * 0.1; ry += (my - ry) * 0.1;
      ring.style.transform = `translate(${rx - 18}px,${ry - 18}px)`;
      raf = requestAnimationFrame(tick);
    };
    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(tick);
    return () => { window.removeEventListener("mousemove", onMove); cancelAnimationFrame(raf); };
  }, []);
  return { dotRef, ringRef };
}

// ─── Data ─────────────────────────────────────────────────────────────────────
const stats: StatItem[] = [
  { value: "50K+",  label: "Vehicles managed"     },
  { value: "120+",  label: "Fleet partners"        },
  { value: "99.9%", label: "Uptime reliability"    },
  { value: "4.2s",  label: "Avg. incident response"},
];

const timeline: TimelineEntry[] = [
  { year: "2018", title: "The spark",           body: "Two engineers frustrated by spreadsheet chaos in a rental lot asked one question: what if the car knew its own story?" },
  { year: "2020", title: "First fleet goes live",body: "Our MVP launched with 40 vehicles. Within six months we were tracking 800. The dashboard had three colours and zero sleep." },
  { year: "2022", title: "Intelligence layer",   body: "Predictive maintenance, dynamic routing, and real-time telemetry merged into a single operational brain for fleets of any size." },
  { year: "2024", title: "Platform era",         body: "Open APIs, white-label tools, and an ecosystem of integrations — turning every partner into an operator of the future." },
];

const values: ValueItem[] = [
  { glyph: "◈", title: "Precision",     body: "Every data point matters. We obsess over milliseconds and metres so operators never have to." },
  { glyph: "⬡", title: "Transparency",  body: "No black boxes. Every decision our platform makes can be traced, explained, and challenged." },
  { glyph: "⟳", title: "Momentum",      body: "We ship fast, listen faster. Your fleet's reality shapes our roadmap, not the other way around." },
];

// ─── Sub-components ───────────────────────────────────────────────────────────
function RevealBlock({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const { ref, visible } = useReveal();
  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(36px)", transition: `opacity .85s cubic-bezier(.16,1,.3,1) ${delay}ms, transform .85s cubic-bezier(.16,1,.3,1) ${delay}ms`, ...style }}>
      {children}
    </div>
  );
}

function StatCard({ value, label, index }: StatItem & { index: number }) {
  const { ref, visible } = useReveal();
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!visible) return;
    const numeric = parseFloat(value.replace(/[^0-9.]/g, ""));
    const suffix  = value.replace(/[0-9.]/g, "");
    let start = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / 1400, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay((eased * numeric).toFixed(suffix === "s" ? 1 : 0) + suffix);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [visible, value]);

  return (
    <div ref={ref} style={{ opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(28px)", transition: `all .75s cubic-bezier(.16,1,.3,1) ${index * 110}ms`, borderTop: `1px solid ${T.borderFaint}`, paddingTop: "1.8rem" }}>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "clamp(2.8rem,5vw,4.2rem)", lineHeight: 1, color: T.accent, marginBottom: ".4rem", letterSpacing: "-.01em" }}>{display}</div>
      <div style={{ fontSize: ".72rem", letterSpacing: ".2em", textTransform: "uppercase", color: T.inkFaint }}>{label}</div>
    </div>
  );
}

function TimelineItem({ entry, index }: { entry: TimelineEntry; index: number }) {
  const { ref, visible } = useReveal();
  const isEven = index % 2 === 0;
  const content = (
    <div>
      <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "3.2rem", lineHeight: 1, color: T.accent, letterSpacing: ".02em" }}>{entry.year}</div>
      <div style={{ fontSize: "1rem", fontWeight: 600, color: T.ink, marginBottom: ".35rem", marginTop: ".1rem" }}>{entry.title}</div>
      <div style={{ fontSize: ".83rem", color: T.inkFaint, lineHeight: 1.78 }}>{entry.body}</div>
    </div>
  );
  return (
    <div ref={ref} style={{ display: "grid", gridTemplateColumns: "1fr 52px 1fr", alignItems: "start", gap: "0 1rem", opacity: visible ? 1 : 0, transform: visible ? "none" : isEven ? "translateX(-32px)" : "translateX(32px)", transition: `all .85s cubic-bezier(.16,1,.3,1) ${index * 140}ms` }}>
      <div style={{ textAlign: "right", paddingTop: ".2rem" }}>{isEven ? content : null}</div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: ".55rem" }}>
        <div style={{ width: 11, height: 11, borderRadius: "50%", background: T.accent, flexShrink: 0, boxShadow: `0 0 0 3px ${T.bg}, 0 0 0 4px ${T.accent}` }} />
        {index < timeline.length - 1 && <div style={{ width: 1, height: 110, background: `linear-gradient(to bottom, ${T.accent}60, ${T.accent}08)`, marginTop: 5 }} />}
      </div>
      <div style={{ paddingTop: ".2rem" }}>{!isEven ? content : null}</div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  const router = useRouter();
  const { dotRef, ringRef } = useCustomCursor();
  const [scrollY, setScrollY] = useState(0);

  // Parallax layers
  const pxWordmark  = useParallax(0.22);
  const pxGridBg    = useParallax(0.10);
  const pxSpotlight = useParallax(0.18);
  const pxManifBg   = useParallax(0.15);
  const pxBreakBg   = useParallax(0.12);

  useEffect(() => {
    const fn = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      {/* ── Fonts ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,600;1,9..40,300&display=swap');
        *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
        html{scroll-behavior:smooth}
        body{
          background:${T.bg};
          color:${T.ink};
          font-family:'DM Sans',system-ui,sans-serif;
          overflow-x:hidden;
          cursor:none;
        }
        body *{cursor:none !important}
        ::-webkit-scrollbar{width:3px}
        ::-webkit-scrollbar-track{background:${T.bgAlt}}
        ::-webkit-scrollbar-thumb{background:${T.accent};border-radius:2px}

        /* Grain overlay */
        body::after{
          content:'';
          position:fixed;inset:0;
          background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.04'/%3E%3C/svg%3E");
          pointer-events:none;z-index:9999;opacity:.55
        }

        .marquee-wrap{overflow:hidden}
        .marquee-track{display:flex;width:max-content;animation:marquee 24s linear infinite}
        @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}

        @keyframes charUp{from{opacity:0;transform:translateY(55px)}to{opacity:1;transform:translateY(0)}}
        @keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}

        .value-card{
          border:1px solid ${T.borderFaint};
          background:${T.bgAlt};
          padding:2.4rem;
          position:relative;
          overflow:hidden;
          transition:border-color .35s,transform .35s,background .35s;
        }
        .value-card::after{
          content:'';position:absolute;inset:0;
          background:linear-gradient(135deg,${T.accentDim},transparent);
          opacity:0;transition:opacity .35s
        }
        .value-card:hover{border-color:${T.accent};transform:translateY(-5px);background:${T.bgDeep}}
        .value-card:hover::after{opacity:1}

        .cta-btn{
          display:inline-flex;align-items:center;gap:10px;
          padding:.9rem 2rem;
          background:${T.ink};color:${T.bg};
          font-weight:600;font-size:.8rem;letter-spacing:.1em;text-transform:uppercase;
          border:none;border-radius:1px;text-decoration:none;
          font-family:'DM Sans',sans-serif;transition:all .3s;cursor:pointer
        }
        .cta-btn:hover{background:${T.accent};color:${T.ink};transform:translateX(4px)}
        .cta-btn-outline{
          background:transparent;color:${T.ink};
          border:1px solid ${T.ink}33;
        }
        .cta-btn-outline:hover{background:${T.ink}08;border-color:${T.ink}66;color:${T.ink};transform:translateX(4px)}

        @keyframes ringPulse{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.06);opacity:.55}}

        @media(max-width:768px){body{cursor:auto}body *{cursor:auto !important}}

        .back-btn{
          display:inline-flex;align-items:center;gap:7px;
          padding:.45rem .9rem .45rem .7rem;
          background:transparent;
          border:1px solid ${T.borderFaint};
          border-radius:1px;
          font-family:'DM Sans',sans-serif;
          font-size:.72rem;font-weight:600;
          letter-spacing:.08em;text-transform:uppercase;
          color:${T.inkFaint};
          transition:all .25s ease;
        }
        .back-btn:hover{
          border-color:${T.accent};
          color:${T.accent};
          transform:translateX(-3px);
        }
        .back-btn svg{transition:transform .25s ease}
        .back-btn:hover svg{transform:translateX(-2px)}
      `}</style>

      {/* ── Cursor ── */}
      <div ref={dotRef}  style={{ position:"fixed",top:0,left:0,width:10,height:10,borderRadius:"50%",background:T.accent,pointerEvents:"none",zIndex:99999,mixBlendMode:"multiply" }} />
      <div ref={ringRef} style={{ position:"fixed",top:0,left:0,width:36,height:36,borderRadius:"50%",border:`1.5px solid ${T.accent}`,pointerEvents:"none",zIndex:99998,opacity:.6 }} />

      {/* ══════════ HERO ══════════ */}
      <section style={{ minHeight:"100vh",display:"flex",flexDirection:"column",justifyContent:"flex-end",padding:"0 clamp(1.5rem,5vw,6rem) clamp(4rem,8vh,7rem)",position:"relative",overflow:"hidden",background:T.bg }}>

        {/* Parallax: dot-grid bg */}
        <div ref={pxGridBg} style={{ position:"absolute",inset:"-20%",backgroundImage:`radial-gradient(circle, ${T.ink}12 1px, transparent 1px)`,backgroundSize:"40px 40px",pointerEvents:"none" }} />

        {/* Parallax: cyan spotlight */}
        <div ref={pxSpotlight} style={{ position:"absolute",top:"-10%",right:"-5%",width:"55vw",height:"55vw",borderRadius:"50%",background:`radial-gradient(ellipse, ${T.accent}14 0%, transparent 68%)`,pointerEvents:"none" }} />

        {/* Parallax: big wordmark */}
        <div ref={pxWordmark} style={{ position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(110px,20vw,240px)",lineHeight:1,letterSpacing:"-.02em",color:`${T.ink}07`,whiteSpace:"nowrap",userSelect:"none",pointerEvents:"none" }}>
          CLARITY
        </div>

        {/* Nav */}
        <div style={{ position:"absolute",top:"2.5rem",left:"clamp(1.5rem,5vw,6rem)",right:"clamp(1.5rem,5vw,6rem)",display:"flex",justifyContent:"space-between",alignItems:"center" }}>
          <div style={{ display:"flex",alignItems:"center",gap:"1.2rem" }}>
            <button
              className="back-btn"
              onClick={() => router.back()}
              aria-label="Go back"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 2L4 7l5 5"/>
              </svg>
              Back
            </button>
            <div style={{ width:1,height:16,background:T.borderFaint }} />
            <div style={{ fontFamily:"'Bebas Neue',sans-serif",fontSize:"1.5rem",letterSpacing:".12em",color:T.ink }}>CMS</div>
          </div>
          <div style={{ fontSize:".7rem",letterSpacing:".2em",textTransform:"uppercase",color:T.inkFaint }}>Our Story</div>
        </div>

        {/* Hero copy */}
        <div style={{ position:"relative",zIndex:2,maxWidth:"920px" }}>
          <div style={{ fontSize:".7rem",letterSpacing:".28em",textTransform:"uppercase",color:T.accent,marginBottom:"1.4rem",animation:"fadeUp .6s .2s both" }}>About CMS</div>
          <h1 id="cms-hero" style={{ fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(3.5rem,10vw,9rem)",lineHeight:.93,letterSpacing:"-.01em",marginBottom:"2.2rem" }} />
          <p style={{ maxWidth:"460px",fontSize:"clamp(.9rem,1.4vw,1.05rem)",color:T.inkMid,lineHeight:1.8,fontWeight:300,animation:"fadeUp .8s 1.3s both",opacity:0 }}>
            From a single vehicle to ten thousand — CMS gives fleet managers the clarity, speed, and intelligence to run operations that never sleep.
          </p>
        </div>

        {/* Scroll indicator */}
        <div style={{ position:"absolute",bottom:"3rem",right:"clamp(1.5rem,5vw,6rem)",display:"flex",flexDirection:"column",alignItems:"center",gap:".5rem",animation:"fadeUp .8s 1.9s both",opacity:0 }}>
          <div style={{ fontSize:".62rem",letterSpacing:".25em",textTransform:"uppercase",color:T.inkFaint,writingMode:"vertical-rl" }}>Scroll</div>
          <div style={{ width:1,height:55,background:`linear-gradient(to bottom, ${T.ink}30, transparent)` }} />
        </div>
      </section>

      {/* ══════════ MARQUEE ══════════ */}
      <div style={{ borderTop:`1px solid ${T.borderFaint}`,borderBottom:`1px solid ${T.borderFaint}`,padding:".85rem 0",overflow:"hidden",background:T.bgAlt }} className="marquee-wrap">
        <div className="marquee-track" id="mq-track" />
      </div>

      {/* ══════════ MANIFESTO ══════════ */}
      <section style={{ padding:"clamp(5rem,11vh,9rem) clamp(1.5rem,5vw,6rem)",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:"4rem",alignItems:"center",position:"relative",overflow:"hidden" }}>
        <div ref={pxManifBg} style={{ position:"absolute",inset:0,background:`radial-gradient(ellipse at 80% 50%, ${T.accent}09, transparent 60%)`,pointerEvents:"none" }} />
        <div style={{ position:"relative" }}>
          <RevealBlock>
            <div style={{ fontSize:".7rem",letterSpacing:".25em",textTransform:"uppercase",color:T.accent,marginBottom:"1.2rem" }}>Why we exist</div>
          </RevealBlock>
          <RevealBlock delay={100}>
            <h2 style={{ fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(2.4rem,5vw,3.8rem)",lineHeight:1.04,letterSpacing:"-.01em" }}>
              Cars are not assets.<br />
              <span style={{ color:T.accent }}>They&apos;re promises.</span>
            </h2>
          </RevealBlock>
        </div>
        <div style={{ position:"relative" }}>
          <RevealBlock delay={180}>
            <p style={{ fontSize:"1.05rem",color:T.inkMid,lineHeight:1.88,fontWeight:300,borderLeft:`2px solid ${T.accent}`,paddingLeft:"1.4rem",marginBottom:"1.8rem" }}>
              A promise to arrive on time. A promise that the vehicle is safe. A promise that when a part starts to fail, someone already knows — before the driver does.
            </p>
          </RevealBlock>
          <RevealBlock delay={280}>
            <p style={{ fontSize:".88rem",color:T.inkFaint,lineHeight:1.82,fontWeight:300 }}>
              We built CMS to close the gap between vehicles on the road and the people responsible for them — replacing guesswork with certainty, and spreadsheets with a living, breathing system that thinks alongside you.
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* ══════════ STATS ══════════ */}
      <section id="stats-sec" style={{ padding:"clamp(4rem,7vh,6rem) clamp(1.5rem,5vw,6rem)",background:T.bgAlt,borderTop:`1px solid ${T.borderFaint}`,borderBottom:`1px solid ${T.borderFaint}` }}>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:"2rem 3rem" }}>
          {stats.map((s, i) => <StatCard key={s.label} {...s} index={i} />)}
        </div>
      </section>

      {/* ══════════ TIMELINE ══════════ */}
      <section style={{ padding:"clamp(5rem,11vh,9rem) clamp(1.5rem,5vw,6rem)" }}>
        <RevealBlock>
          <div style={{ marginBottom:"4.5rem" }}>
            <div style={{ fontSize:".7rem",letterSpacing:".25em",textTransform:"uppercase",color:T.accent,marginBottom:".8rem" }}>Our journey</div>
            <h2 style={{ fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(2.4rem,5vw,3.8rem)",lineHeight:1.04 }}>
              A story built in<br /><span style={{ color:T.accent }}>real time</span>
            </h2>
          </div>
        </RevealBlock>
        <div style={{ display:"flex",flexDirection:"column",gap:".5rem",maxWidth:"800px",margin:"0 auto" }}>
          {timeline.map((e, i) => <TimelineItem key={e.year} entry={e} index={i} />)}
        </div>
      </section>

      {/* ══════════ VISUAL BREAK ══════════ */}
      <div style={{ position:"relative",height:"clamp(240px,40vh,400px)",overflow:"hidden",display:"flex",alignItems:"center",justifyContent:"center",background:T.ink,borderTop:`1px solid ${T.borderFaint}`,borderBottom:`1px solid ${T.borderFaint}` }}>
        <div ref={pxBreakBg} style={{ position:"absolute",inset:"-20%",backgroundImage:`radial-gradient(circle, ${T.accent}20 1px, transparent 1px)`,backgroundSize:"48px 48px",pointerEvents:"none" }} />
        {[1,2,3].map(r => (
          <div key={r} style={{ position:"absolute",width:`${r*180}px`,height:`${r*180}px`,borderRadius:"50%",border:`1px solid ${T.accent}${r===1?"50":r===2?"28":"12"}`,animation:`ringPulse ${2+r*.7}s ease-in-out infinite`,animationDelay:`${r*.3}s` }} />
        ))}
        <div style={{ position:"relative",textAlign:"center",zIndex:1 }}>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(.9rem,2.5vw,1.5rem)",letterSpacing:".35em",color:`${T.bg}30`,textTransform:"uppercase" }}>Engineered for</div>
          <div style={{ fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(3rem,8vw,7rem)",lineHeight:1,letterSpacing:"-.01em",color:T.accent }}>Every Mile</div>
        </div>
      </div>

      {/* ══════════ VALUES ══════════ */}
      <section style={{ padding:"clamp(5rem,11vh,9rem) clamp(1.5rem,5vw,6rem)" }}>
        <RevealBlock>
          <div style={{ marginBottom:"3.5rem" }}>
            <div style={{ fontSize:".7rem",letterSpacing:".25em",textTransform:"uppercase",color:T.accent,marginBottom:".8rem" }}>What drives us</div>
            <h2 style={{ fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(2.4rem,5vw,3.8rem)",lineHeight:1.04 }}>
              Three principles.<br /><span style={{ color:T.inkFaint }}>No exceptions.</span>
            </h2>
          </div>
        </RevealBlock>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:"1.2rem" }}>
          {values.map((v, i) => (
            <RevealBlock key={v.title} delay={i * 110}>
              <div className="value-card">
                <div style={{ fontFamily:"monospace",fontSize:"1.9rem",color:T.accent,marginBottom:"1.3rem" }}>{v.glyph}</div>
                <h3 style={{ fontSize:"1rem",fontWeight:600,letterSpacing:".06em",textTransform:"uppercase",marginBottom:".6rem",color:T.ink }}>{v.title}</h3>
                <p style={{ fontSize:".84rem",color:T.inkFaint,lineHeight:1.82 }}>{v.body}</p>
              </div>
            </RevealBlock>
          ))}
        </div>
      </section>

      {/* ══════════ CTA ══════════ */}
      <section style={{ padding:"clamp(5rem,13vh,11rem) clamp(1.5rem,5vw,6rem)",borderTop:`1px solid ${T.borderFaint}`,textAlign:"center",position:"relative",overflow:"hidden",background:T.bgAlt }}>
        <div style={{ position:"absolute",top:"50%",left:"50%",transform:"translate(-50%,-50%)",width:"70vw",height:"70vw",maxWidth:700,maxHeight:700,borderRadius:"50%",background:`radial-gradient(ellipse, ${T.accent}10, transparent 65%)`,pointerEvents:"none" }} />
        <RevealBlock>
          <p style={{ fontSize:".7rem",letterSpacing:".25em",textTransform:"uppercase",color:T.accent,marginBottom:"1.2rem" }}>Ready to move?</p>
          <h2 style={{ fontFamily:"'Bebas Neue',sans-serif",fontSize:"clamp(3rem,8vw,7rem)",lineHeight:.95,letterSpacing:"-.01em",marginBottom:"2.5rem",position:"relative" }}>
            Your fleet.<br /><span style={{ color:T.accent }}>Fully alive.</span>
          </h2>
          <div style={{ display:"flex",gap:"1rem",justifyContent:"center",flexWrap:"wrap",position:"relative" }}>
            <a href="/demo" className="cta-btn">Request a demo <span style={{ fontSize:"1.1em" }}>→</span></a>
            <a href="/contact" className="cta-btn cta-btn-outline">Talk to us</a>
          </div>
        </RevealBlock>
      </section>

      {/* ── Client-side JS for hero chars + marquee ── */}
      <script dangerouslySetInnerHTML={{ __html: `
        (function(){
          var lines=["We built","the OS for","every fleet"];
          var hero=document.getElementById('cms-hero');
          if(hero){
            lines.forEach(function(line,li){
              var span=document.createElement('span');
              span.style.cssText='display:block;overflow:hidden';
              Array.from(line).forEach(function(ch,ci){
                var s=document.createElement('span');
                s.style.cssText='display:inline-block;animation:charUp .65s '+(.45+li*.18+ci*.028)+'s cubic-bezier(.16,1,.3,1) both';
                if(li===2)s.style.color='${T.accent}';
                s.textContent=ch===' '?'\\u00A0':ch;
                span.appendChild(s);
              });
              hero.appendChild(span);
            });
          }
          var mq=document.getElementById('mq-track');
          if(mq){
            var txt="Car Management System  ·  Real-Time Telemetry  ·  Predictive Maintenance  ·  Smart Routing  ·  Fleet Intelligence  ·  ";
            for(var i=0;i<8;i++){
              var s=document.createElement('span');
              s.style.cssText="font-family:'Bebas Neue',sans-serif;font-size:.88rem;letter-spacing:.2em;color:${T.inkFaint};white-space:nowrap";
              s.textContent=txt;
              mq.appendChild(s);
            }
          }
        })();
      ` }} />
    </>
  );
}
