import HeroSection from './components/Hero';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/About';
import SkillsSection from './components/Skills';
import ProjectsSection from './components/Projects';
import ContactSection from './components/Contact';

export default function Home() {
  return (
    <main className="relative bg-[#0C0C0C] min-h-screen" style={{ overflowX: 'clip' }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
