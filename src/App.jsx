import React from 'react';
import { IrrigationProvider } from './context/IrrigationContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProblemSolution from './components/ProblemSolution';
import SystemArchitecture from './components/Architecture/SystemArchitecture';
import LiveDemoSection from './components/LiveDemo/LiveDemoSection';
import TelemetryChart from './components/Charts/TelemetryChart';
import WaterConservation from './components/WaterConservation';
import AiModelSection from './components/AiModel/AiModelSection';
import HardwareSection from './components/Hardware/HardwareSection';
import TinkeringLab from './components/TinkeringLab';
import DemoVideo from './components/DemoVideo';
import FutureScope from './components/FutureScope';
import TeamSection from './components/TeamSection';
import Footer from './components/Footer';
import JudgesModeModal from './components/JudgesMode/JudgesModeModal';

function MainApp() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      <main style={{ flex: 1 }}>
        <Hero />
        <ProblemSolution />
        <SystemArchitecture />
        <LiveDemoSection />
        <TelemetryChart />
        <WaterConservation />
        <AiModelSection />
        <HardwareSection />
        <TinkeringLab />
        <DemoVideo />
        <FutureScope />
        <TeamSection />
      </main>
      <Footer />
      <JudgesModeModal />
    </div>
  );
}

export default function App() {
  return (
    <IrrigationProvider>
      <MainApp />
    </IrrigationProvider>
  );
}
