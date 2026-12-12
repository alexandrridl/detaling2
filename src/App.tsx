import { useState } from 'react';
import { BookingSection } from './components/BookingSection';
import { CapabilitiesBento } from './components/CapabilitiesBento';
import { CaseStudiesSection } from './components/CaseStudiesSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PaintInspectorSection } from './components/PaintInspectorSection';
import { ProtectionConfigurator } from './components/ProtectionConfigurator';
import type { CaseStudy } from './data/studioData';
import type { EstimateResult } from './utils/detailingConfig';

export default function App() {
  const [selectedEstimate, setSelectedEstimate] = useState<EstimateResult | null>(null);
  const [prefilledCarModel, setPrefilledCarModel] = useState<string>('');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyEstimate = (estimate: EstimateResult) => {
    setSelectedEstimate(estimate);
    scrollToSection('booking');
  };

  const handleBookSimilarCase = (study: CaseStudy) => {
    setPrefilledCarModel(study.car);
    scrollToSection('booking');
  };

  return (
    <div className="min-h-screen bg-[#09090B] text-[#F4F4F0]">
      <Navbar onBookClick={() => scrollToSection('booking')} />

      <main>
        <HeroSection
          onConfigureClick={() => scrollToSection('configurator')}
          onCasesClick={() => scrollToSection('cases')}
        />
        <PaintInspectorSection />
        <CapabilitiesBento />
        <ProtectionConfigurator onApplyEstimate={handleApplyEstimate} />
        <CaseStudiesSection onBookSimilarCase={handleBookSimilarCase} />
        <BookingSection
          selectedEstimate={selectedEstimate}
          prefilledCarModel={prefilledCarModel}
          onClearEstimate={() => setSelectedEstimate(null)}
        />
      </main>

      <Footer />
    </div>
  );
}
