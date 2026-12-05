import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AssistantWidget } from './components/AssistantWidget';
import { ClustersAndDirectory } from './components/ClustersAndDirectory';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { InitiativesAndEvents } from './components/InitiativesAndEvents';
import { LocationMapSection } from './components/LocationMapSection';
import { MembershipModal } from './components/MembershipModal';
import { MembershipSection } from './components/MembershipSection';
import { MissionAndPillars } from './components/MissionAndPillars';
import { Navbar } from './components/Navbar';
import { ResidentModal } from './components/ResidentModal';
import { LanguageProvider } from './i18n/LanguageContext';
import { ResidentCompany } from './types';

export default function App() {
  const [membershipOpen, setMembershipOpen] = useState(false);
  const [selectedResident, setSelectedResident] = useState<ResidentCompany | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="min-h-screen flex flex-col bg-[#F6F7F8] text-[#111827]">
          <Navbar onOpenMembership={() => setMembershipOpen(true)} />

          <main className="flex-1 pt-16 md:pt-[72px]">
            <HeroSection onOpenMembership={() => setMembershipOpen(true)} />
            <MissionAndPillars />
            <ClustersAndDirectory onSelectResident={(company) => setSelectedResident(company)} />
            <InitiativesAndEvents />
            <MembershipSection />
            <LocationMapSection />
          </main>

          <Footer />

          <MembershipModal
            isOpen={membershipOpen}
            onClose={() => setMembershipOpen(false)}
          />

          <ResidentModal
            key={selectedResident?.id ?? 'none'}
            company={selectedResident}
            onClose={() => setSelectedResident(null)}
          />

          <AssistantWidget />
        </div>
      </LanguageProvider>
    </MotionConfig>
  );
}
