"use client";

import React, {
  useEffect,
  useRef,
} from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(
  ScrollTrigger
);

type Props = {
  children: React.ReactNode;
};

export default function ScrollReveal({
  children,
}: Props) {

  const ref =
    useRef<HTMLDivElement>(null);

  useEffect(() => {

    if (!ref.current) return;

    gsap.fromTo(

      ref.current,

      {
        opacity: 0,
        y: 100,
      },

      {
        opacity: 1,
        y: 0,

        duration: 1.2,

        ease: "power3.out",

        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
      }

    );

  }, []);

  return (
    <div ref={ref}>
      {children}
    </div>
  );
}