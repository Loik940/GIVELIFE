/**
 * Point d'entrée principal de l'application (Main Layout).
 * Ce composant assemble toutes les sections de la landing page GiveLife dans l'ordre chronologique du parcours utilisateur.
 */
import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { HeroSection } from "./sections/HeroSection";
import { EligibilitySection } from "./sections/EligibilitySection";
import { WhyDonateSection } from "./sections/WhyDonateSection";
import { DonationStepsSection } from "./sections/DonationStepsSection";
import { CentersSection } from "./sections/CentersSection";
import { ReservesSection } from "./sections/ReservesSection";
import { FAQSection } from "./sections/FAQSection";
import { FinalCTA } from "./sections/FinalCTA";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <HeroSection />
        <WhyDonateSection />
        <DonationStepsSection />
        <EligibilitySection />
        <CentersSection />
        <ReservesSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
