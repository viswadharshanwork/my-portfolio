"use client";

import { useState } from "react";
import type { DisciplineId } from "@/data/portfolio";
import { BackToTop } from "./BackToTop";
import { ContactModal } from "./ContactModal";
import { DoorsSection } from "./DoorsSection";
import { FooterSection } from "./FooterSection";
import { HeroSection } from "./HeroSection";
import { Navbar } from "./Navbar";
import { ProfileCardModal } from "./ProfileCardModal";
import { ProjectsShowcase } from "./ProjectsShowcase";
import { PullCord } from "./PullCord";
import { SkillsAndCredentialsSection } from "./SkillsAndCredentialsSection";
import { StorySection } from "./StorySection";

export function PortfolioHome() {
  const [selectedDiscipline, setSelectedDiscipline] = useState<
    DisciplineId | "all"
  >("all");
  const [contactOpen, setContactOpen] = useState(false);
  const [profileCardOpen, setProfileCardOpen] = useState(false);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <PullCord />

      <main>
        <HeroSection
          onOpenContact={() => setContactOpen(true)}
          onOpenProfileCard={() => setProfileCardOpen(true)}
        />
        <DoorsSection
          onSelectDiscipline={(id) => setSelectedDiscipline(id)}
        />
        <ProjectsShowcase
          selectedDiscipline={selectedDiscipline}
          onChangeDiscipline={setSelectedDiscipline}
        />
        <StorySection />
        <SkillsAndCredentialsSection />
      </main>

      <FooterSection onOpenContact={() => setContactOpen(true)} />
      <BackToTop />

      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
      />
      <ProfileCardModal
        open={profileCardOpen}
        onClose={() => setProfileCardOpen(false)}
      />
    </div>
  );
}
