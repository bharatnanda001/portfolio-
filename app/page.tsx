import Navbar from './components/Navbar';
import HeroSection from './components/Hero';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/About';
import SkillsSection from './components/Skills';
import ProjectsSection from './components/Projects';
import ExperienceSection from './components/Experience';
import ContactSection from './components/Contact';
import FloatingNav from './components/FloatingNav';

export default function Home() {
  return (
    <>
      <Navbar />
      <main
        id="main-content"
        className="relative bg-[#0C0C0C] min-h-screen"
        style={{ overflowX: 'clip' }}
      >
        <HeroSection />
        <MarqueeSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
      <FloatingNav />
    </>
  );
}
