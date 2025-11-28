import React from 'react';
import Navbar from './components/Navbar';
import SocialProof from './components/SocialProof';
import Problem from './components/Problem';
import Features from './components/Features';

import UseCases from './components/UseCases';
import Pricing from './components/Pricing';
import Security from './components/Security';

import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Hero from './components/Hero';

function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-taxly-100 selection:text-taxly-900">
      <Navbar />
      <main>
        <Hero />
        <SocialProof />
        <Problem />
        <Features />
        <UseCases />
        <Pricing />
        <Security />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
