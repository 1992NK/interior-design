import Header from "@/components/header/Header";
import HeroSlider from "@/components/home/heroSlider/HeroSlider";
import WhoWeAre from "@/components/home/whoWeAre/WhoWeAre";
import AboutSpaces from "@/components/home/aboutSpaces/AboutSpaces";
import ServicesSection from "@/components/home/services/ServicesSection";
import Stats from "@/components/home/stats/Stats";
import ProcessSection from "@/components/home/process/ProcessSection";
import Projects from "@/components/home/projects/Projects";
import Footer from "@/components/footer/Footer";

const HomePage = () => (
  <main>
    <Header />
    <HeroSlider />
    <WhoWeAre />
<AboutSpaces />
<ServicesSection />
<Stats />
<ProcessSection />
<Projects />
<Footer />


  
  </main>
);

export default HomePage;