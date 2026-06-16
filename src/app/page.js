"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Import all premium components
import ThreeBackground from "@/components/ThreeBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Gallery from "@/components/Gallery";
import Pricing from "@/components/Pricing";
import Reviews from "@/components/Reviews";
import Offers from "@/components/Offers";
import Booking from "@/components/Booking";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Register ScrollTrigger inside useEffect so it only runs on the client side
    gsap.registerPlugin(ScrollTrigger);

    if (!containerRef.current) return;

    // Grab all sections for viewport entrance animations
    const sections = containerRef.current.querySelectorAll("section");

    sections.forEach((section) => {
      // Hero gets an immediate timeline animation on page mount
      if (section.id === "home") {
        const title = section.querySelector(`h1`);
        const tag = section.querySelector(`span`);
        const desc = section.querySelector(`p`);
        const cta = section.querySelector(`div`);
        const img = section.querySelector(`img`);

        const tl = gsap.timeline({ defaults: { ease: "power4.out", duration: 1.4 } });
        tl.fromTo(tag, { opacity: 0, y: 20 }, { opacity: 1, y: 0, delay: 0.1 })
          .fromTo(title, { opacity: 0, y: 30 }, { opacity: 1, y: 0 }, "-=1.1")
          .fromTo(desc, { opacity: 0, y: 20 }, { opacity: 1, y: 0 }, "-=1.0")
          .fromTo(cta, { opacity: 0, y: 15 }, { opacity: 1, y: 0 }, "-=0.9")
          .fromTo(img, { opacity: 0, scale: 0.97 }, { opacity: 1, scale: 1 }, "-=1.1");

        return;
      }

      // Standard fade-reveal scroll animations for subsequent sections
      const header = section.querySelector(`[class*="header"]`);
      const grid = section.querySelector(`[class*="grid"]`);
      const text = section.querySelector(`[class*="textContent"]`);
      const imgContent = section.querySelector(`[class*="imageContent"]`);

      const targets = [];
      if (header) targets.push(header);
      if (text) targets.push(text);
      if (imgContent) targets.push(imgContent);
      if (grid) targets.push(grid);

      if (targets.length > 0) {
        gsap.fromTo(
          targets,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            ease: "power3.out",
            stagger: 0.15,
            scrollTrigger: {
              trigger: section,
              start: "top 85%", // trigger animation when top of section is 85% down viewport
              toggleActions: "play none none none",
            },
          }
        );
      }
    });

    // Clean up ScrollTriggers on component unmount
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <div ref={containerRef} style={{ position: "relative" }}>
      {/* Background Interactive canvas */}
      <ThreeBackground />

      {/* Navigation Header */}
      <Navbar />

      {/* Main page layout flow */}
      <main>
        <Hero />
        <About />
        <Services />
        <WhyChooseUs />
        <Gallery />
        <Pricing />
        <Reviews />
        <Offers />
        <Booking />
        <Contact />
      </main>

      {/* Minimal Footer */}
      <Footer />
    </div>
  );
}
