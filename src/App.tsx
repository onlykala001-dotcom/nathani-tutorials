import { useCallback, useState } from 'react';
import { AnnouncementAndNav } from './components/AnnouncementAndNav';
import { CoursesSection } from './components/CoursesSection';
import { FaqSection } from './components/FaqSection';
import { HallOfFameSection } from './components/HallOfFameSection';
import { HeroSection } from './components/HeroSection';
import { InquirySection } from './components/InquirySection';
import { MapAndFooter } from './components/MapAndFooter';
import { TrustMetricsStrip } from './components/TrustMetricsStrip';
import { VoicesSection } from './components/VoicesSection';
import { WhyUsAndGallery } from './components/WhyUsAndGallery';

export function App() {
  const [preselectedCourse, setPreselectedCourse] = useState('');

  const handleBookDemo = useCallback((course?: string) => {
    if (course) {
      setPreselectedCourse(course);
    }
    const target = document.getElementById('contact');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    // Slight delay so focus settles after smooth scroll starts
    window.setTimeout(() => {
      document.getElementById('studentName')?.focus({ preventScroll: true });
    }, 550);
  }, []);

  const clearPreselectedCourse = useCallback(() => {
    setPreselectedCourse('');
  }, []);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <AnnouncementAndNav onBookDemo={handleBookDemo} />
      <main>
        <HeroSection onBookDemo={handleBookDemo} />
        <TrustMetricsStrip />
        <CoursesSection onSelectForDemo={handleBookDemo} />
        <HallOfFameSection />
        <WhyUsAndGallery />
        <VoicesSection />
        <InquirySection
          preselectedCourse={preselectedCourse}
          onCourseConsumed={clearPreselectedCourse}
        />
        <FaqSection />
      </main>
      <MapAndFooter />
    </div>
  );
}

export default App;
