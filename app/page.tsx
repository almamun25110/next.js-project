import Cards from "./components/Cards";
import FeaturesSection from "./components/FeaturesSection";
import HeroSection from "./components/HeroSection";
import UpcomingWebinars from "./components/UpcomingWebinars";


export default function Home() {
  return (
    <main className=" min-h-screen bg-black/96 antialiased bg-grid-white/[0.02]">
      <HeroSection />
      <FeaturesSection />
      <Cards />
      <UpcomingWebinars />
    </main>
  );
}
