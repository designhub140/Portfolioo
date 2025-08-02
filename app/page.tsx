'use client';

import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import VisionSection from '../components/VisionSection';
import ProjectHighlights from '../components/ProjectHighlights';
import ContactForm from '../components/ContactForm';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <AboutSection />
      <VisionSection />
      <ProjectHighlights />
      <ContactForm />
      <Footer />
    </main>
  );
}