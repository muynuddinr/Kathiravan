import Navbar from './Components/Navbar';
import HeroSection from './Components/Herosection';
import ProjectsSection from './Components/ProjectsSection';
import Clients from './Components/Clients';
import Footer from './Components/Footer';

export default function Home() {
  return (
    <div>
      <Navbar />
      <HeroSection />
      <ProjectsSection />
      <Clients />
      <Footer />
    </div>
  );
}