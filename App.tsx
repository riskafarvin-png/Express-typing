
import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import TranslationDemo from './components/TranslationDemo';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#001f3f] text-white selection:bg-blue-500 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        
        <div id="stats" className="bg-blue-600 py-12">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <p className="text-xl md:text-2xl font-semibold">
              Serving our community with 20+ years of collective experience in documentation.
            </p>
          </div>
        </div>

        <Services />
        
        <TranslationDemo />

        <section className="py-24 bg-slate-900 relative">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="bg-blue-600/10 p-12 rounded-[3rem] border border-blue-500/20">
              <h2 className="text-4xl font-bold mb-6 italic">"Words are only as powerful as their accuracy."</h2>
              <p className="text-xl text-slate-300">
                At ExpressTyping, we don't just type; we translate your vision with cultural nuance and technical precision.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
