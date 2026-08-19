import React from 'react';
import { usePlatform } from './context/PlatformContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CyberTicker } from './components/layout/CyberTicker';
import { FuturisticBackdrop } from './components/common/FuturisticBackdrop';
import { MasterBoardView } from './components/screens/MasterBoardView';
import { HeroScreen } from './components/screens/HeroScreen';
import { AssistantScreen } from './components/screens/AssistantScreen';
import { DashboardScreen } from './components/screens/DashboardScreen';
import { AssessmentScreen } from './components/screens/AssessmentScreen';
import { FinancialScreen } from './components/screens/FinancialScreen';
import { FacilityScreen } from './components/screens/FacilityScreen';
import { TrackingScreen } from './components/screens/TrackingScreen';
import { AnalyzerScreen } from './components/screens/AnalyzerScreen';
import { AdminScreen } from './components/screens/AdminScreen';
import { ApplyModal } from './components/modals/ApplyModal';
import { EmergencyModal } from './components/modals/EmergencyModal';

export const App: React.FC = () => {
  const { activeView } = usePlatform();

  const renderActiveView = () => {
    switch (activeView) {
      case 'board':
        return <MasterBoardView />;
      case 'hero':
        return <HeroScreen isStandalone />;
      case 'assistant':
        return <AssistantScreen isStandalone />;
      case 'dashboard':
        return <DashboardScreen isStandalone />;
      case 'assessment':
        return <AssessmentScreen isStandalone />;
      case 'financial':
        return <FinancialScreen isStandalone />;
      case 'facility':
        return <FacilityScreen isStandalone />;
      case 'tracking':
        return <TrackingScreen isStandalone />;
      case 'analyzer':
        return <AnalyzerScreen isStandalone />;
      case 'admin':
        return <AdminScreen isStandalone />;
      default:
        return <MasterBoardView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#020503] text-[#e4f0ea] flex flex-col justify-between selection:bg-[#00ff88] selection:text-[#020503] relative">
      
      {/* Dynamic Futuristic Canvas Particle Backdrop */}
      <FuturisticBackdrop />

      {/* Cyber Telemetry Ticker Bar */}
      <CyberTicker />

      {/* Top Main Navigation Header */}
      <Header />

      {/* Main Content Area */}
      <main className="flex-1 py-3 px-2 sm:px-4 max-w-[1920px] w-full mx-auto relative z-10">
        {renderActiveView()}
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Interactive Modals */}
      <ApplyModal />
      <EmergencyModal />

    </div>
  );
};

export default App;
