import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsStrip from "@/components/StatsStrip";
import About from "@/components/About";
import ProjectSection from "@/components/ProjectSection";
import ResearchSection from "@/components/ResearchSection";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import SkillsSection from "@/components/SkillsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import CursorGlow from "@/components/CursorGlow";

export default function Page() {
  return (
    <>
      <CursorGlow />
      <Navbar />
      <main id="main">
        <Hero />
        <StatsStrip />
        <About />
        <ProjectSection />
        <ResearchSection />
        <ExperienceTimeline />
        <SkillsSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
