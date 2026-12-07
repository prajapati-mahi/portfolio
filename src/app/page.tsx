"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { AmbientField } from "@/components/layout/AmbientField";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { Skills } from "@/components/sections/Skills";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <AmbientField />
        <Navbar />
        <main>
          <Hero />
          <About />
          <SelectedWork />
          <Skills />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
