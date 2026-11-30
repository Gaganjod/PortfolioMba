import { CinematicLoader } from '@/components/motion/CinematicLoader';
import { FloatingNavbar } from '@/components/navigation/FloatingNavbar';
import { HeroSection } from '@/components/hero/HeroSection';
import { AboutSection } from '@/components/about/AboutSection';
import { ExperienceSection } from '@/components/experience/ExperienceSection';
import { EducationSection } from '@/components/education/EducationSection';
import { ExpertiseSection } from '@/components/skills/ExpertiseSection';
import { FinancialDashboardsSection } from '@/components/dashboards/FinancialDashboardsSection';
import { CertificationsSection } from '@/components/certifications/CertificationsSection';
import { ContactSection } from '@/components/contact/ContactSection';
import { Footer } from '@/components/contact/Footer';

export default function HomePage() {
  return (
    <>
      <CinematicLoader />
      <FloatingNavbar />
      <main id="main-content" className="relative flex flex-col">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <ExpertiseSection />
        <FinancialDashboardsSection />
        <CertificationsSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
