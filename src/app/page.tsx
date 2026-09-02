"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/hero/HeroSection";
import { FeaturedWorkEditorial } from "@/components/sections/FeaturedWorkEditorial";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { CoolStuffSection } from "@/components/sections/CoolStuffSection";
import { AboutMinimal } from "@/components/sections/AboutMinimal";
import { ContactMinimal } from "@/components/sections/ContactMinimal";
import { ResumeModal } from "@/components/sections/ResumeModal";

export default function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0e0f14] text-[#f3f4f6] relative">
      {/* Top Floating Navbar */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <FeaturedWorkEditorial />
        <ExperienceSection />
        <CoolStuffSection />
        <AboutMinimal />
        <ContactMinimal />
      </main>

      {/* Resume Viewer & Download Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
