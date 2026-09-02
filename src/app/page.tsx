"use client";

import React, { useState, useEffect } from "react";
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
import { CommandMenu } from "@/components/ui/CommandMenu";

export default function Home() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [commandMenuOpen, setCommandMenuOpen] = useState(false);

  useEffect(() => {
    const handleToggle = () => setCommandMenuOpen((prev) => !prev);
    window.addEventListener("toggle-command-menu", handleToggle);
    return () => window.removeEventListener("toggle-command-menu", handleToggle);
  }, []);

  return (
    <div className="min-h-screen bg-[#07090e] text-[#f1f5f9] relative selection:bg-cyan-500/30 selection:text-white">
      {/* Top Fixed Navbar */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Content Sections */}
      <main className="relative">
        <HeroSection
          onOpenResume={() => setResumeOpen(true)}
          onOpenCommandMenu={() => setCommandMenuOpen(true)}
        />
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

      {/* Interactive Command Palette (Cmd + K) */}
      <CommandMenu
        isOpen={commandMenuOpen}
        onClose={() => setCommandMenuOpen(false)}
        onOpenResume={() => setResumeOpen(true)}
      />

      {/* Resume Viewer & Download Modal */}
      <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
