import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import CinematicBackground from "@/components/CinematicBackground";
import HeroSection from "@/components/HeroSection";
import EvolutionSection from "@/components/EvolutionSection";
import InsideBoxSection from "@/components/InsideBoxSection";
import IconicMomentsSection from "@/components/IconicMomentsSection";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative w-full min-h-screen">
      <SmoothScroll />
      <CinematicBackground />
      <Navbar />
      <HeroSection />
      <EvolutionSection />
      <InsideBoxSection />
      <IconicMomentsSection />
      <CallToAction />
      <Footer />
    </div>
  );
}
