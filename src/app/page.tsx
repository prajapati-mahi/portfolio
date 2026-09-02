"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/hero/HeroSection";
import { WhatIBuild } from "@/components/sections/WhatIBuild";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { EngineeringTimeline } from "@/components/sections/EngineeringTimeline";
import { TechConstellation } from "@/components/sections/TechConstellation";
import { InteractiveTerminal } from "@/components/sections/InteractiveTerminal";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { ProblemSolving } from "@/components/sections/ProblemSolving";
import { BeyondCode } from "@/components/sections/BeyondCode";
import { EducationCertifications } from "@/components/sections/EducationCertifications";
import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ResumeModal } from "@/components/sections/ResumeModal";

export default function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#090a10] text-[#f1f5f9] relative selection:bg-indigo-500/30 selection:text-white">
      {/* Top Fixed Navbar */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative">
        <HeroSection onOpenResume={() => setResumeOpen(true)} />
        <AboutSection />
        <WhatIBuild />
        <FeaturedProjects />
        <TechConstellation />
        <EngineeringTimeline />
        <InteractiveTerminal />
        <GitHubActivity />
        <ProblemSolving />
        <EducationCertifications />
        <BeyondCode />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Resume Viewer & Download Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
