import BackgroundFlow from "@/components/BackgroundFlow";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SkillsNode from "@/components/SkillsNode";
import ProjectGrid from "@/components/ProjectGrid";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main className="min-h-screen selection:bg-n8n-orange/30">
      <BackgroundFlow />
      <Hero />
      <About />
      <SkillsNode />
      <ProjectGrid />
      <Contact />
    </main>
  );
}
