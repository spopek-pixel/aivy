import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import About from './components/About';
import PlantConnection from './components/PlantConnection';
import Ecosystem from './components/Ecosystem';
import RootFeature from './components/RootFeature';
import VineFeature from './components/VineFeature';
import CanopyFeature from './components/CanopyFeature';
import HowItWorks from './components/HowItWorks';
import GrowingTogether from './components/GrowingTogether';
import DayInLife from './components/DayInLife';
import Relationship from './components/Relationship';
import FutureVision from './components/FutureVision';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Intro />
        <About />
        <PlantConnection />
        <Ecosystem />
        <RootFeature />
        <VineFeature />
        <CanopyFeature />
        <HowItWorks />
        <GrowingTogether />
        <DayInLife />
        <Relationship />
        <FutureVision />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}

export default App;
