import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Hero from "./components/sections/Hero.jsx";
import TrustStrip from "./components/sections/TrustStrip.jsx";
import Problem from "./components/sections/Problem.jsx";
import Platform from "./components/sections/Platform.jsx";
import ProductStory from "./components/sections/ProductStory.jsx";
import Technology from "./components/sections/Technology.jsx";
import Transformation from "./components/sections/Transformation.jsx";
import Vision from "./components/sections/Vision.jsx";
import Roadmap from "./components/sections/Roadmap.jsx";
import FinalCta from "./components/sections/FinalCta.jsx";

export default function App() {
  return (
    <div className="relative bg-ink">
      <div className="grain" />
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Problem />
        <Platform />
        <ProductStory />
        <Technology />
        <Transformation />
        <Vision />
        <Roadmap />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
