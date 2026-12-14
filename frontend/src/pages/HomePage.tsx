import Navbar from "../components/layout/Navbar";
import HeroSection from "../components/home/HeroSection";
import SupportedModel from "../components/home/SupportedModels";
import FeaturesSection from "../components/home/FeaturesSection";
import HowItWorksSection from "../components/home/HowItWorksSection";
import CallToAction from "../components/home/CallToAction";
import Footer from "../components/layout/Footer";
const HomePage = () => {
  return (
    <>
      <div className="px-2 space-y-5 md:px-10 md:space-y-10">
        <Navbar />

        <div className="space-y-10">
          <HeroSection />
          <SupportedModel />
          <FeaturesSection />
          <HowItWorksSection />
          <CallToAction />
          <Footer />
        </div>
      </div>
    </>
  );
};

export default HomePage;
