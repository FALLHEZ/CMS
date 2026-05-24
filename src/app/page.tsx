"use client";

import Navbar from "@/components/sections/Navbar";
import Hero from "@/components/sections/Hero";
import CarShowcase from "@/components/hero/CarShowcase";
import Schedule from "@/components/sections/Schedule";
import BookTrip from "@/components/sections/BookTrip";
import Features from "@/components/sections/Features";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="w-full bg-white">
      <Navbar />
      <Hero />
      
      {/* Car Showcase - simple horizontal scroll */}
      <CarShowcase />
      
      {/* Smooth transition to Schedule section */}
      <Schedule />
      
      {/* Book Trip section */}
      <BookTrip />
      
      {/* Additional sections */}
      <Features />
      <Footer />
    </main>
  );
}
