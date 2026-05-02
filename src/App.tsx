import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import PremiumNavbar from './components/PremiumNavbar';
import Hero3D from './components/Hero3D';
import ProjectShowcase from './components/ProjectShowcase';
import PersonalBrand from './components/PersonalBrand';
import PremiumContact from './components/PremiumContact';
import PremiumFooter from './components/PremiumFooter';
import AdvancedLoadingScreen from './components/AdvancedLoadingScreen';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
      document.documentElement.classList.add('loaded');
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Prevent scroll during loading
    if (isLoading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }, [isLoading]);

  return (
    <>
      {/* Custom Cursor */}
      <CustomCursor />

      {/* Loading Screen */}
      <AnimatePresence mode="wait">
        {isLoading && <AdvancedLoadingScreen key="loading" />}
      </AnimatePresence>

      {/* Main Content */}
      {!isLoading && (
        <div className="relative bg-[#0a0a0f]">
          <PremiumNavbar />
          <Hero3D />
          <ProjectShowcase />
          <PersonalBrand />
          <PremiumContact />
          <PremiumFooter />
        </div>
      )}
    </>
  );
}

export default App;
