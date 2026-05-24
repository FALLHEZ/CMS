"use client";

import { useEffect } from "react";
import gsap from "gsap";

export default function ScrollCamera() {
  useEffect(() => {
    gsap.to(document.body, {
      "--scroll": 1,
      ease: "none",
      scrollTrigger: {
        trigger: document.body,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
      },
    });
  }, []);

  return null;
}