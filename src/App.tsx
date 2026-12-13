/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutAndContact, InquiryMode } from './components/AboutAndContact';
import { BrandIntroSplash } from './components/BrandIntroSplash';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { InventorySection } from './components/InventorySection';
import { MobileBottomBar } from './components/MobileBottomBar';
import { Navbar } from './components/Navbar';
import { ServicesAndFinancing } from './components/ServicesAndFinancing';
import { VehicleDetailModal } from './components/VehicleDetailModal';
import { Language, Vehicle } from './data/showroomData';

const SAVED_STORAGE_KEY = 'classic_autos_bd_shortlist';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [showIntro, setShowIntro] = useState(true);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [emiVehicle, setEmiVehicle] = useState<Vehicle | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SAVED_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [inquiryMode, setInquiryMode] = useState<InquiryMode>('visit');
  const [prefilledVehicle, setPrefilledVehicle] = useState('');
  const [prefilledNotes, setPrefilledNotes] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  const handleIntroFinish = useCallback(() => {
    setShowIntro(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setShowIntro(true);
  }, []);

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookVisit = () => {
    setInquiryMode('visit');
    scrollToElement('contact');
  };

  const handleRequestPreorder = () => {
    setInquiryMode('preorder');
    setPrefilledVehicle('');
    setPrefilledNotes('');
    scrollToElement('contact');
  };

  const handleBookViewingForCar = (vehicle: Vehicle) => {
    setSelectedVehicle(null);
    setInquiryMode('visit');
    setPrefilledVehicle(`${vehicle.year} ${vehicle.make} ${vehicle.model} (${vehicle.trim})`);
    scrollToElement('contact');
  };

  const handleCalculateEmiForCar = (vehicle: Vehicle) => {
    setSelectedVehicle(null);
    setEmiVehicle(vehicle);
    scrollToElement('financing');
  };

  const handleApplyFinancing = (summaryText: string, vehicleName: string) => {
    setInquiryMode('visit');
    setPrefilledVehicle(vehicleName);
    setPrefilledNotes(summaryText);
    scrollToElement('contact');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F5] text-[#111317]">
      <BrandIntroSplash
        visible={showIntro}
        lang={lang}
        onFinish={handleIntroFinish}
      />

      <Navbar lang={lang} onBookVisit={handleBookVisit} />

      <main className="flex-1">
        <Hero
          lang={lang}
          onLanguageChange={setLang}
          onPreorderClick={handleRequestPreorder}
          onSelectVehicle={setSelectedVehicle}
        />

        <InventorySection
          lang={lang}
          savedIds={savedIds}
          onToggleSave={handleToggleSave}
          onSelectVehicle={setSelectedVehicle}
          onRequestPreorder={handleRequestPreorder}
        />

        <ServicesAndFinancing
          lang={lang}
          presetVehicle={emiVehicle}
          onApplyFinancing={handleApplyFinancing}
        />

        <AboutAndContact
          lang={lang}
          inquiryMode={inquiryMode}
          onInquiryModeChange={setInquiryMode}
          prefilledVehicle={prefilledVehicle}
          prefilledNotes={prefilledNotes}
        />
      </main>

      <Footer lang={lang} onReplayIntro={handleReplayIntro} />

      <MobileBottomBar
        lang={lang}
        savedCount={savedIds.length}
        onBookVisit={handleBookVisit}
      />

      <VehicleDetailModal
        vehicle={selectedVehicle}
        lang={lang}
        isSaved={selectedVehicle ? savedIds.includes(selectedVehicle.id) : false}
        onToggleSave={handleToggleSave}
        onClose={() => setSelectedVehicle(null)}
        onBookViewing={handleBookViewingForCar}
        onCalculateEmi={handleCalculateEmiForCar}
      />
    </div>
  );
}
