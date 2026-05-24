"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRouter } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

const CARS = [
  { id: "porsche", label: "Porsche 911 GT3", price: 450, tag: "Sports" },
  { id: "aston", label: "Aston Martin DB11", price: 380, tag: "Grand Tourer" },
  { id: "lancia", label: "Lancia 037", price: 320, tag: "Rally Classic" },
];

export default function BookTrip() {
  const router = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const [selectedCar, setSelectedCar] = useState(0);
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [days, setDays] = useState<number | null>(null);

  // Calculate days between dates
  useEffect(() => {
    if (pickupDate && returnDate) {
      const diff =
        (new Date(returnDate).getTime() - new Date(pickupDate).getTime()) /
        (1000 * 60 * 60 * 24);
      setDays(diff > 0 ? diff : null);
    } else {
      setDays(null);
    }
  }, [pickupDate, returnDate]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headingRef.current, {
        opacity: 0,
        y: 60,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: headingRef.current, start: "top 80%" },
      });
      gsap.from(formRef.current, {
        opacity: 0,
        x: 50,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: formRef.current, start: "top 78%" },
      });
      gsap.from(statsRef.current, {
        opacity: 0,
        x: -50,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: statsRef.current, start: "top 78%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const car = CARS[selectedCar];
  const total = days ? days * car.price : car.price;
  const totalLabel = days ? `$${total.toLocaleString()} total` : `$${car.price}/day`;

  return (
    <section id="bookings"
      ref={sectionRef}
      style={{
        background: "#080d14",
        padding: "140px 48px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Grid bg */}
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
          width: "700px",
          height: "700px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(193,122,58,0.06) 0%, transparent 70%)",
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
        <div ref={headingRef} style={{ marginBottom: "80px" }}>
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
            04 — Book a Trip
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
            Reserve your
            <br />
            <span style={{ color: "#C17A3A" }}>ride.</span>
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "72px",
            alignItems: "start",
          }}
        >
          {/* Left */}
          <div ref={statsRef}>
            {/* Car selector */}
            <div style={{ marginBottom: "52px" }}>
              <p
                style={{
                  fontSize: "10px",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#3a5a74",
                  marginBottom: "16px",
                }}
              >
                Select Vehicle
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {CARS.map((c, i) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCar(i)}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "18px 24px",
                      background: i === selectedCar ? "#0f1a2a" : "transparent",
                      border: `1px solid ${i === selectedCar ? "#C17A3A55" : "#1a2a3a"}`,
                      borderRadius: "12px",
                      cursor: "pointer",
                      transition: "all 0.25s ease",
                      textAlign: "left",
                    }}
                    onMouseEnter={(e) => {
                      if (i !== selectedCar)
                        e.currentTarget.style.borderColor = "#2a3a4a";
                    }}
                    onMouseLeave={(e) => {
                      if (i !== selectedCar)
                        e.currentTarget.style.borderColor = "#1a2a3a";
                    }}
                  >
                    <div>
                      <p
                        style={{
                          fontSize: "15px",
                          fontWeight: 700,
                          color: i === selectedCar ? "#e8e6e0" : "#4a6a8a",
                          letterSpacing: "-0.01em",
                          marginBottom: "2px",
                          transition: "color 0.25s",
                        }}
                      >
                        {c.label}
                      </p>
                      <p
                        style={{
                          fontSize: "11px",
                          color: "#3a5a74",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                        }}
                      >
                        {c.tag}
                      </p>
                    </div>
                    <span
                      style={{
                        fontSize: "18px",
                        fontWeight: 700,
                        color: i === selectedCar ? "#C17A3A" : "#2a3a4a",
                        letterSpacing: "-0.02em",
                        transition: "color 0.25s",
                      }}
                    >
                      ${c.price}
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 400,
                          color: "#3a5a74",
                        }}
                      >
                        /day
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Stats */}
            {[
              { val: "48", label: "Vehicles available" },
              { val: "3.2s", label: "Fastest 0–60 in fleet" },
              { val: "$0", label: "Hidden fees" },
            ].map((s) => (
              <div
                key={s.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  padding: "20px 0",
                  borderBottom: "1px solid #0d1828",
                }}
              >
                <span
                  style={{
                    fontFamily: "'Bebas Neue', 'Impact', sans-serif",
                    fontSize: "42px",
                    color: "#C17A3A",
                    letterSpacing: "0.02em",
                    lineHeight: 1,
                    minWidth: "80px",
                  }}
                >
                  {s.val}
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    color: "#4a6a8a",
                    letterSpacing: "0.04em",
                  }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>

          {/* Right — form */}
          <div
            ref={formRef}
            style={{
              background: "#0a1020",
              border: "1px solid #1a2a3a",
              borderRadius: "20px",
              padding: "44px",
            }}
          >
            {/* Dates */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "16px",
                marginBottom: "20px",
              }}
            >
              <div>
                <label style={labelStyle}>Pick-up Date</label>
                <input
                  type="date"
                  value={pickupDate}
                  onChange={(e) => setPickupDate(e.target.value)}
                  style={inputStyle}
                />
              </div>
              <div>
                <label style={labelStyle}>Return Date</label>
                <input
                  type="date"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  style={inputStyle}
                />
              </div>
            </div>

            {/* Name */}
            <div style={{ marginBottom: "20px" }}>
              <label style={labelStyle}>Full Name</label>
              <input
                type="text"
                placeholder="John Doe"
                style={{ ...inputStyle, color: "#e8e6e0" }}
              />
            </div>

            {/* Email */}
            <div style={{ marginBottom: "20px" }}>
              <label style={labelStyle}>Email Address</label>
              <input
                type="email"
                placeholder="john@example.com"
                style={{ ...inputStyle, color: "#e8e6e0" }}
              />
            </div>

            {/* Phone */}
            <div style={{ marginBottom: "32px" }}>
              <label style={labelStyle}>Phone Number</label>
              <input
                type="tel"
                placeholder="+1 (555) 000-0000"
                style={{ ...inputStyle, color: "#e8e6e0" }}
              />
            </div>

            {/* Price breakdown */}
            <div
              style={{
                background: "#080d14",
                borderRadius: "12px",
                padding: "20px 24px",
                marginBottom: "24px",
                border: "1px solid #1a2a3a",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: days ? "10px" : "0",
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    color: "#3a5a74",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  {car.label}
                </span>
                <span
                  style={{
                    fontSize: "13px",
                    color: "#4a6a8a",
                  }}
                >
                  ${car.price}/day
                </span>
              </div>
              {days && (
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                  }}
                >
                  <span
                    style={{ fontSize: "11px", color: "#3a5a74", letterSpacing: "0.08em", textTransform: "uppercase" }}
                  >
                    Duration
                  </span>
                  <span style={{ fontSize: "13px", color: "#4a6a8a" }}>
                    {days} day{days !== 1 ? "s" : ""}
                  </span>
                </div>
              )}
              <div
                style={{
                  borderTop: "1px solid #1a2a3a",
                  paddingTop: "14px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <span
                  style={{
                    fontSize: "11px",
                    color: "#3a5a74",
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  Estimated Total
                </span>
                <span
                  style={{
                    fontSize: "26px",
                    fontWeight: 700,
                    color: "#C17A3A",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {totalLabel}
                </span>
              </div>
            </div>

            {/* CTA */}
            <button

                  onClick={()=>{
if(!pickupDate || !returnDate){
alert("Select dates first");
return;
}

router.push(
`/bookings?car=${car.id}&pickup=${pickupDate}&return=${returnDate}`
);
                  }}

              style={{
                width: "100%",
                background: "#C17A3A",
                border: "none",
                borderRadius: "12px",
                color: "#080d14",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                padding: "18px",
                cursor: "pointer",
                transition: "background 0.2s, transform 0.15s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#d4924f";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#C17A3A";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              Check Availability →
            </button>

            <p
              style={{
                textAlign: "center",
                fontSize: "11px",
                color: "#2a3a4a",
                marginTop: "16px",
                letterSpacing: "0.04em",
              }}
            >
              Full insurance & roadside included · No hidden fees
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "10px",
  fontWeight: 700,
  letterSpacing: "0.1em",
  textTransform: "uppercase",
  color: "#3a5a74",
  marginBottom: "8px",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "#080d14",
  border: "1px solid #1a2a3a",
  borderRadius: "10px",
  color: "#e8e6e0",
  fontSize: "14px",
  padding: "13px 16px",
  outline: "none",
  colorScheme: "dark",
  appearance: "none",
  fontFamily: "inherit",
  boxSizing: "border-box",
};
