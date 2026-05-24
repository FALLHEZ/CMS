"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CarScene = dynamic(() => import("@/components/sections/CarScene"), {
  ssr: false,
  loading: () => (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
      <div style={{ width: 40, height: 40, borderRadius: "50%", border: "2px solid rgba(29,158,117,0.2)", borderTop: "2px solid #1D9E75", animation: "spin 1s linear infinite" }} />
      <p style={{ fontSize: 9, letterSpacing: 4, textTransform: "uppercase", color: "#9aacb8" }}>Loading model</p>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  ),
});

// ─── Calendar Panel ───────────────────────────────────────────────────────────
function CalendarPanel() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [selected, setSelected] = useState(14);
  const services: Record<number, string> = { 7: "Tyre rotation", 14: "Oil change + brake check", 21: "Full inspection", 28: "Filter replacement" };

  return (
    <div style={{ width: 340, background: "rgba(255,255,255,0.6)", borderRadius: 20, border: "1px solid rgba(255,255,255,0.9)", backdropFilter: "blur(20px)", padding: 28, boxShadow: "0 8px 40px rgba(29,158,117,0.1), inset 0 1px 0 rgba(255,255,255,0.9)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
        <p style={{ fontWeight: 800, color: "#0f1f18", fontSize: 15, margin: 0 }}>May 2025</p>
        <span style={{ fontSize: 9, letterSpacing: 3, textTransform: "uppercase", color: "#1D9E75" }}>3 upcoming</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 3, textAlign: "center", marginBottom: 12 }}>
        {["M","T","W","T","F","S","S"].map((d, i) => <div key={i} style={{ fontSize: 9, color: "#9aacb8", padding: 4, letterSpacing: 1 }}>{d}</div>)}
        {Array.from({ length: 31 }, (_, i) => i + 1).map((d) => {
          const isSvc = d in services, isSel = d === selected, isHov = d === hovered;
          return (
            <div key={d} onMouseEnter={() => setHovered(d)} onMouseLeave={() => setHovered(null)} onClick={() => isSvc && setSelected(d)}
              style={{ fontSize: 11, padding: "6px 2px", borderRadius: 7, cursor: isSvc ? "pointer" : "default", background: isSel ? "#1D9E75" : isHov && isSvc ? "rgba(29,158,117,0.18)" : isSvc ? "rgba(29,158,117,0.08)" : "transparent", color: isSel ? "#fff" : isSvc ? "#1D9E75" : "#0f1f18", fontWeight: isSel || isSvc ? 700 : 400, transition: "all 0.2s ease", transform: isHov && isSvc ? "scale(1.15)" : "scale(1)", boxShadow: isSel ? "0 4px 12px rgba(29,158,117,0.35)" : "none", position: "relative" }}>
              {d}
              {isSvc && !isSel && <div style={{ position: "absolute", bottom: 2, left: "50%", transform: "translateX(-50%)", width: 3, height: 3, borderRadius: "50%", background: "#1D9E75" }} />}
            </div>
          );
        })}
      </div>
      <div style={{ padding: "14px 16px", borderRadius: 12, background: selected in services ? "rgba(29,158,117,0.08)" : "rgba(0,0,0,0.03)", border: `1px solid ${selected in services ? "rgba(29,158,117,0.2)" : "rgba(0,0,0,0.06)"}`, transition: "all 0.3s ease", minHeight: 56 }}>
        {selected in services ? (<><p style={{ fontSize: 9, color: "#1D9E75", letterSpacing: 3, textTransform: "uppercase", margin: "0 0 4px" }}>May {selected} — Scheduled</p><p style={{ fontSize: 13, fontWeight: 700, color: "#0f1f18", margin: 0 }}>{services[selected]}</p></>) : (<p style={{ fontSize: 12, color: "#9aacb8", margin: 0 }}>No service on this date</p>)}
      </div>
    </div>
  );
}

// ─── Trip Panel ───────────────────────────────────────────────────────────────
function TripPanel() {
  const [active, setActive] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const stops = [
    { label: "Pickup", location: "Bole International Airport", time: "08:00 AM" },
    { label: "Via", location: "Meskel Square", time: "09:15 AM" },
    { label: "Dropoff", location: "Hilton Addis Ababa", time: "10:00 AM" },
  ];
  return (
    <div onMouseMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setTilt({ x: ((e.clientX-r.left)/r.width-0.5)*10, y: ((e.clientY-r.top)/r.height-0.5)*-10 }); }} onMouseLeave={() => setTilt({ x: 0, y: 0 })} style={{ width: 360, transition: "transform 0.15s ease", transform: `perspective(800px) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)` }}>
      <div style={{ background: "rgba(255,255,255,0.6)", borderRadius: 20, border: "1px solid rgba(255,255,255,0.9)", backdropFilter: "blur(20px)", padding: 24, boxShadow: "0 8px 40px rgba(29,158,117,0.06), inset 0 1px 0 rgba(255,255,255,0.9)", marginBottom: 12 }}>
        {stops.map((s, i) => (
          <div key={i} onClick={() => setActive(i)} style={{ display: "flex", gap: 14, alignItems: "flex-start", cursor: "pointer" }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <div style={{ width: 10, height: 10, borderRadius: "50%", marginTop: 5, flexShrink: 0, background: active===i ? "#1D9E75" : "rgba(29,158,117,0.25)", boxShadow: active===i ? "0 0 0 4px rgba(29,158,117,0.15)" : "none", transition: "all 0.3s ease" }} />
              {i < 2 && <div style={{ width: 1.5, height: 36, background: active===i ? "rgba(29,158,117,0.5)" : "rgba(29,158,117,0.15)", transition: "all 0.3s ease" }} />}
            </div>
            <div style={{ paddingBottom: i<2?16:0, flex: 1 }}>
              <p style={{ fontSize: 9, color: active===i?"#1D9E75":"#9aacb8", letterSpacing: 3, textTransform: "uppercase", margin: "0 0 2px", transition: "color 0.3s" }}>{s.label}</p>
              <p style={{ fontSize: 13, fontWeight: active===i?700:500, color: active===i?"#0f1f18":"#6a8a80", margin: "0 0 1px", transition: "all 0.3s" }}>{s.location}</p>
              <p style={{ fontSize: 10, color: "#9aacb8", margin: 0 }}>{s.time}</p>
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10 }}>
        {[{label:"Distance",val:"24 km",a:true},{label:"Duration",val:"2h 00m",a:false},{label:"Vehicle",val:"GTR R35",a:false}].map((s,i)=>(
          <div key={i} style={{ flex:1, padding:"12px 14px", borderRadius:12, background:s.a?"#1D9E75":"rgba(255,255,255,0.6)", border:`1px solid ${s.a?"#1D9E75":"rgba(255,255,255,0.9)"}`, backdropFilter:"blur(12px)", boxShadow:s.a?"0 4px 16px rgba(29,158,117,0.3)":"none" }}>
            <p style={{ fontSize:8, letterSpacing:2, textTransform:"uppercase", color:s.a?"rgba(255,255,255,0.65)":"#9aacb8", margin:"0 0 3px" }}>{s.label}</p>
            <p style={{ fontSize:14, fontWeight:800, color:s.a?"#fff":"#0f1f18", margin:0 }}>{s.val}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Report Panel ─────────────────────────────────────────────────────────────
function ReportPanel({ visible }: { visible: boolean }) {
  const [counts, setCounts] = useState([0,0,0,0]);
  const [bars, setBars] = useState([0,0,0,0,0,0]);
  const targets = [248,99,3,0];
  const barTargets = [85,72,94,61,88,76];
  const barLabels = ["Jan","Feb","Mar","Apr","May","Jun"];
  const labels = ["Vehicles Tracked","Uptime %","Avg Booking (s)","Missed Services"];

  useEffect(() => {
    if (!visible) return;
    targets.forEach((t, i) => {
      let v = 0; const step = t/40;
      const timer = setInterval(() => { v=Math.min(v+step,t); setCounts(p=>{const n=[...p];n[i]=Math.floor(v);return n;}); if(v>=t)clearInterval(timer); }, 30);
    });
    barTargets.forEach((t, i) => {
      setTimeout(() => {
        let h=0;
        const timer = setInterval(()=>{h=Math.min(h+t/20,t);setBars(p=>{const n=[...p];n[i]=h;return n;});if(h>=t)clearInterval(timer);},20);
      }, i*80);
    });
  }, [visible]);

  return (
    <div style={{ width: 400 }}>
      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:16 }}>
        {counts.map((c,i)=>(
          <div key={i} style={{ padding:"20px 18px", borderRadius:16, background:i===0?"#1D9E75":"rgba(255,255,255,0.6)", border:`1px solid ${i===0?"#1D9E75":"rgba(255,255,255,0.9)"}`, backdropFilter:"blur(12px)", boxShadow:i===0?"0 4px 20px rgba(29,158,117,0.35)":"none" }}>
            <p style={{ fontSize:30, fontWeight:900, color:i===0?"#fff":"#0f1f18", margin:"0 0 4px", letterSpacing:-1 }}>{c}{i===1?"%":i===2?"s":""}</p>
            <p style={{ fontSize:9, letterSpacing:2, textTransform:"uppercase", color:i===0?"rgba(255,255,255,0.65)":"#9aacb8", margin:0 }}>{labels[i]}</p>
          </div>
        ))}
      </div>
      <div style={{ background:"rgba(255,255,255,0.6)", borderRadius:16, border:"1px solid rgba(255,255,255,0.9)", backdropFilter:"blur(12px)", padding:20 }}>
        <p style={{ fontSize:9, letterSpacing:3, textTransform:"uppercase", color:"#1D9E75", margin:"0 0 16px", fontWeight:600 }}>Fleet Utilization</p>
        <div style={{ display:"flex", gap:10, alignItems:"flex-end", height:80 }}>
          {bars.map((h,i)=>(
            <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:6 }}>
              <div style={{ width:"100%", height:`${h*0.8}px`, background:i===4?"#1D9E75":"rgba(29,158,117,0.2)", borderRadius:"4px 4px 0 0", transition:"height 0.05s ease", boxShadow:i===4?"0 0 12px rgba(29,158,117,0.4)":"none" }} />
              <p style={{ fontSize:8, color:"#9aacb8", margin:0, letterSpacing:1 }}>{barLabels[i]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main ─────────────────────────────────────────────────────────────────────
export default function Features() {
  // ── Refs for the car section ──
  const carSectionRef = useRef<HTMLDivElement>(null);
  const carTitleRef   = useRef<HTMLDivElement>(null);
  const carSceneRef   = useRef<HTMLDivElement>(null);
  const carLabelsRef  = useRef<HTMLDivElement>(null);
  const carOverlayRef = useRef<HTMLDivElement>(null);

  // ── Refs for the horizontal section ──
  const horizSectionRef = useRef<HTMLDivElement>(null);
  const trackRef        = useRef<HTMLDivElement>(null);
  const panelRefs       = useRef<HTMLDivElement[]>([]);
  const [reportVisible, setReportVisible] = useState(false);

  // ── Car section scroll ──
  useEffect(() => {
    const section = carSectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "+=3500",
          scrub: 1.4,
          pin: true,
        },
      });

      // Phase 1 (0→0.25): Title fades up, car scales in from small
      tl.fromTo(carTitleRef.current,
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.5 },
        0
      );
      tl.fromTo(carSceneRef.current,
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "power2.out" },
        0
      );

      // Phase 2 (0.25→0.65): Scroll zooms "into" the car — scale up to massive, title fades away
      tl.to(carTitleRef.current,
        { opacity: 0, y: -30, duration: 0.3 },
        0.25
      );
      tl.to(
  {},
  {
    duration: 0.7,
    onUpdate() {
      const progress = this.progress();

      const rig = (window as any).__cameraTarget;

      if (rig) {
        rig.current = 12 - progress * 9;
      }
    },
  },
  0.28
);

      // Phase 3 (0.65→1.0): Labels animate in, scene dims slightly
      tl.fromTo(carLabelsRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.4 },
        0.68
      );

    }, section);

    return () => ctx.revert();
  }, []);

  // ── Horizontal section scroll ──
  useEffect(() => {
    const section = horizSectionRef.current;
    const track   = trackRef.current;
    if (!section || !track) return;

    const timeout = setTimeout(() => {
      const totalScroll = track.scrollWidth - window.innerWidth;

      const horizontalTween = gsap.to(track, {
        x: -totalScroll,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${totalScroll * 1.4}`,
          pin: true,
          anticipatePin: 1,
          scrub: 1.8,
        },
      });

      panelRefs.current.forEach((panel, i) => {
        if (!panel) return;
        const label  = panel.querySelector(".panel-label");
        const num    = panel.querySelector(".panel-num");
        const sub    = panel.querySelector(".panel-sub");
        const line   = panel.querySelector(".panel-line");
        const visual = panel.querySelector(".panel-visual");

        gsap.fromTo(num,   { opacity:0 },              { opacity:1, scrollTrigger:{ trigger:panel, containerAnimation:horizontalTween, start:"left 95%", end:"left 65%", scrub:1 }});
        gsap.fromTo(label, { opacity:0, skewX:10, x:80 }, { opacity:1, skewX:0, x:0, ease:"power3.out", scrollTrigger:{ trigger:panel, containerAnimation:horizontalTween, start:"left 90%", end:"left 30%", scrub:1.2 }});
        gsap.fromTo(sub,   { opacity:0, y:20 },        { opacity:1, y:0, scrollTrigger:{ trigger:panel, containerAnimation:horizontalTween, start:"left 80%", end:"left 25%", scrub:1 }});
        gsap.fromTo(line,  { scaleX:0 },               { scaleX:1, transformOrigin:"left center", scrollTrigger:{ trigger:panel, containerAnimation:horizontalTween, start:"left 85%", end:"left 20%", scrub:1 }});
        if (visual) gsap.fromTo(visual, { opacity:0, scale:0.88, y:24 }, { opacity:1, scale:1, y:0, ease:"power2.out", scrollTrigger:{ trigger:panel, containerAnimation:horizontalTween, start:"left 80%", end:"left 20%", scrub:1 }});

        if (i === 2) {
          ScrollTrigger.create({ trigger:panel, containerAnimation:horizontalTween, start:"left 60%", onEnter:()=>setReportVisible(true) });
        }
      });
    }, 60);

    return () => {
      clearTimeout(timeout);
      ScrollTrigger.getAll().forEach(t => t.kill());
      gsap.set(track, { clearProps:"all" });
    };
  }, []);

  const panels = [
    { num:"01", label:"Schedule Service", sub:"Never miss a maintenance window",   bgWord:"SVC"  },
    { num:"02", label:"Book a Trip",      sub:"Seamless reservations, real-time",  bgWord:"TRIP" },
    { num:"03", label:"View Report",      sub:"Data that drives decisions",        bgWord:"DATA" },
  ];

  return (
    <>
      {/* ══════════════════════════════════════════════════════════
          SECTION A — Car zoom-in & explode (pinned)
      ══════════════════════════════════════════════════════════ */}
      

      {/* ══════════════════════════════════════════════════════════
          SECTION B — Horizontal scroll: Schedule / Trip / Report
      ══════════════════════════════════════════════════════════ */}
      
    </>
  );
}
