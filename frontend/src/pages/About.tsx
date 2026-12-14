import HeroSection from "../components/about/Herosection";
import Information from "../components/about/Information";
import Navbar from "../components/layout/Navbar";
function About() {
  return (
    <>
      <div className="px-2 space-y-5 md:px-10 md:space-y-10">
        <Navbar />
        <HeroSection />
        <Information />
      </div>
    </>
  );
}

export default About;
