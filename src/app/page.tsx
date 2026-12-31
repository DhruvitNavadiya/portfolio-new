import type { Metadata } from "next";
import { Hero3D } from "@/components/Hero3D";
import { AboutSection } from "@/components/AboutSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

import { ChatAssistant } from "@/components/ChatAssistant";
import { SiteNav } from "@/components/SiteNav";

const SITE_URL = "https://dhruvitnavadiya.vercel.app";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Dhruvit Navadiya",
    jobTitle: "AI Automation Engineer",
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/portrait.png`,
    address: { "@type": "PostalAddress", addressLocality: "Surat", addressCountry: "IN" },
    sameAs: [
      "https://github.com/DhruvitNavadiya",
      "https://www.linkedin.com/in/dhruvit-navadiya/",
      "https://www.upwork.com/freelancers/~01c62dbeb138533025",
    ],
  },
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteNav />
      <Hero3D />
      <div className="h-12 md:h-16 bg-black" />
      <AboutSection />
      <ServicesSection />
      <ProjectsSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />
      <Footer />
      <ChatAssistant />
    </main>
  );
}
