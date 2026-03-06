import CursorGlow from "@/components/CursorGlow";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ToolsSection from "@/components/ToolsSection";
import GitHubSection from "@/components/GitHubSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background cyber-grid-bg scanlines relative rgb-sweep-bg">
      <CursorGlow />
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ToolsSection />
      <GitHubSection />
      <ContactSection />
      <footer className="py-8 text-center font-mono text-xs text-muted-foreground border-t border-border">
        © 2026 Aryan Singh. Built to serve a purpose.
      </footer>
    </div>
  );
};

export default Index;
