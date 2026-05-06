import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { LearningSection } from './components/LearningSection';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <EducationSection />
      <ExperienceSection />
      <SkillsSection />
      <LearningSection />

      <footer className="py-10 border-t border-border text-center text-sm text-muted-foreground">
        <p className="mb-1">
          邱绮婷 · Qiu Qiting &nbsp;|&nbsp; BA @ ECNU &nbsp;|&nbsp; Growth Hacker
        </p>
        <p className="text-xs">
          Built with Figma Make + Vibe Coding · © 2026
        </p>
      </footer>
    </div>
  );
}
