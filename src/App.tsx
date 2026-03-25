import ScrollProgress from './components/ScrollProgress';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import PainPoints from './components/PainPoints';
import Philosophie from './components/Philosophie';
import Programme from './components/Programme';
import Results from './components/Results';
import AboutMe from './components/AboutMe';
import Recipes from './components/Recipes';
import FAQ from './components/FAQ';
import CTASection from './components/CTASection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-bg font-inter">
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero />
        <PainPoints />
        <Philosophie />
        <Programme />
        <Results />
        <AboutMe />
        <Recipes />
        <FAQ />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
