import { useState } from 'react';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { ScrollProgress } from '@/components/ui/Motion';
import { AppointmentSection } from '@/features/appointments/AppointmentSection';
import { FaqSection } from '@/features/faq/FaqSection';
import { LeadershipSection } from '@/features/leadership/LeadershipSection';
import { HeroSection } from '@/features/profile/HeroSection';
import { ProfileSection } from '@/features/profile/ProfileSection';
import { ServicesSection } from '@/features/services/ServicesSection';

export function HomePage() {
  const [selectedServiceId, setSelectedServiceId] = useState<string | undefined>(undefined);

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F6] text-slate-900 transition-colors duration-300 dark:bg-obsidian-950 dark:text-[#F4F2EC]">
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProfileSection />
        <ServicesSection onSelectService={setSelectedServiceId} />
        <LeadershipSection />
        <FaqSection />
        <AppointmentSection selectedServiceId={selectedServiceId} />
      </main>
      <Footer />
    </div>
  );
}
