import { Metadata } from "next";

import { SITE_DESCRIPTION, SITE_URL } from "@/config/site";
import { AboutSection } from "@/feature/about/components/about-section/about-section";
import { ContactSection } from "@/feature/contact/components/contact-section/contact-section";
import { ExperienceSection } from "@/feature/experience/components/experience-section/experience-section";
import { HeroSection } from "@/feature/hero/components/hero/hero";
import { ProjectsSection } from "@/feature/projects/components/projects-section/projects-section";
import { TechStackSection } from "@/feature/tech-stack/components/stack-section/tech-stack-section";

export const metadata: Metadata = {
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: `${SITE_URL}/`,
  },
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <TechStackSection />
      <ProjectsSection />
      <ContactSection />
    </>
  );
}
