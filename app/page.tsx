"use client";

import { useEffect } from "react";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Verse from "@/components/Verse";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Mission from "@/components/Mission";
import Values from "@/components/Values";
import Creed from "@/components/Creed";
import Speakers from "@/components/Speakers";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function HomePage() {
  // CSS var for viewport height (mobile address bar)
  useEffect(() => {
    const setVh = () => {
      document.documentElement.style.setProperty(
        "--vh",
        `${window.innerHeight * 0.01}px`
      );
    };
    setVh();
    window.addEventListener("resize", setVh);
    return () => window.removeEventListener("resize", setVh);
  }, []);

  return (
    <>
      <SmoothScroll />
      <Nav />
      <main>
        <Hero />
        <Verse />
        <Mission />
        <Experience />
        <About />
        <Values />
        <Creed />
        <Speakers />
        <FAQ />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
