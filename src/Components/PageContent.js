import React from 'react';
import HeroSection from './HeroSection/HeroSection';
import HistorySection from './HistorySection/HistorySection';
import TimelineContent from '../Components/TimelineContent/TimelineContent'
import LegendsFamilySection from './FamilySection/LegendsFamilySection';
const PageContent = () => {
  return (
    <main className="page-content">
      <HeroSection />
      <LegendsFamilySection />
      <HistorySection />
      <TimelineContent />
      
    </main>
  );
};

export default PageContent;
