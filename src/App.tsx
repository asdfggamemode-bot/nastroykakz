import AmbientBackground from "./components/effects/AmbientBackground";
import CursorGlow from "./components/effects/CursorGlow";
import ScrollProgress from "./components/effects/ScrollProgress";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Hero from "./components/sections/Hero";
import MarqueeTicker from "./components/sections/MarqueeTicker";
import SensitivityLab from "./components/sections/SensitivityLab";
import HudEditor from "./components/sections/HudEditor";
import DpiSection from "./components/sections/DpiSection";
import PresetsSection from "./components/sections/PresetsSection";
import WeaponsSection from "./components/sections/WeaponsSection";
import MapsSection from "./components/sections/MapsSection";
import TipsSection from "./components/sections/TipsSection";
import FaqSection from "./components/sections/FaqSection";
import CtaSection from "./components/sections/CtaSection";
import { ToastProvider } from "./components/ui/ToastSystem";

/**
 * FF Nastroika KZ — премиум-инструмент настройки Free Fire.
 * Композиция всех секций и глобальных эффектов.
 */
export default function App() {
  return (
    <ToastProvider>
      <div style={{ position: "relative", minHeight: "100vh" }}>
        <AmbientBackground />
        <ScrollProgress />
        <CursorGlow />
        <Navbar />

        <main>
          <Hero />
          <MarqueeTicker />
          <SensitivityLab />
          <HudEditor />
          <DpiSection />
          <PresetsSection />
          <WeaponsSection />
          <MapsSection />
          <TipsSection />
          <FaqSection />
          <CtaSection />
        </main>

        <Footer />
      </div>
    </ToastProvider>
  );
}
