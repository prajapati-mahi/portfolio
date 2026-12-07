"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import { AmbientField } from "@/components/layout/AmbientField";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { SelectedWork } from "@/components/sections/SelectedWork";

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
        </main>
      </div>
    </MotionConfig>
  );
}
