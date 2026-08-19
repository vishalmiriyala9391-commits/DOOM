import React from 'react';
import { HeroScreen } from './HeroScreen';
import { AssistantScreen } from './AssistantScreen';
import { DashboardScreen } from './DashboardScreen';
import { AssessmentScreen } from './AssessmentScreen';
import { FinancialScreen } from './FinancialScreen';
import { FacilityScreen } from './FacilityScreen';
import { TrackingScreen } from './TrackingScreen';
import { AnalyzerScreen } from './AnalyzerScreen';
import { AdminScreen } from './AdminScreen';
import { MobileScreen } from './MobileScreen';

export const MasterBoardView: React.FC = () => {
  return (
    <div className="w-full max-w-[1880px] mx-auto px-2 sm:px-4 lg:px-6 py-2 space-y-4">
      
      {/* Row 1: Top 3 Screens (Hero, AI Health Assistant, Dashboard) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        
        {/* Screen 1: Hero / Landing Page (approx 42% width) */}
        <div className="lg:col-span-5 h-full">
          <HeroScreen />
        </div>

        {/* Screen 2: AI Health Assistant (approx 34% width) */}
        <div className="lg:col-span-4 h-full">
          <AssistantScreen />
        </div>

        {/* Screen 3: User Dashboard (approx 24% width) */}
        <div className="lg:col-span-3 h-full">
          <DashboardScreen />
        </div>

      </div>

      {/* Row 2: Middle 3 Screens (Health Assessment, Financial Matcher, Facility Finder) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        
        {/* Screen 4: Health Assessment (approx 33% width) */}
        <div className="lg:col-span-4 h-full">
          <AssessmentScreen />
        </div>

        {/* Screen 5: Financial Assistance Matcher (approx 34% width) */}
        <div className="lg:col-span-4 h-full">
          <FinancialScreen />
        </div>

        {/* Screen 6: Healthcare Facility Finder (approx 33% width) */}
        <div className="lg:col-span-4 h-full">
          <FacilityScreen />
        </div>

      </div>

      {/* Row 3: Bottom 4 Screens (Application Tracking, Document Analyzer, Admin Dashboard, Mobile App) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-stretch">
        
        {/* Screen 7: Application Tracking (approx 33% width) */}
        <div className="lg:col-span-4 h-full">
          <TrackingScreen />
        </div>

        {/* Screen 8: Document Analyzer (approx 25% width) */}
        <div className="lg:col-span-3 h-full">
          <AnalyzerScreen />
        </div>

        {/* Screen 9: Admin Dashboard (approx 25% width) */}
        <div className="lg:col-span-3 h-full">
          <AdminScreen />
        </div>

        {/* Screen 10: Mobile App (approx 17% width) */}
        <div className="lg:col-span-2 flex items-center justify-center h-full">
          <MobileScreen />
        </div>

      </div>

    </div>
  );
};
