import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { AppointmentSection } from '@/features/appointments/AppointmentSection';
import { HeroSection } from '@/features/profile/HeroSection';
import { ProfileSection } from '@/features/profile/ProfileSection';
import { ServicesSection } from '@/features/services/ServicesSection';

export function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <ProfileSection />
        <ServicesSection />
        <AppointmentSection />
      </main>
      <Footer />
    </div>
  );
}
