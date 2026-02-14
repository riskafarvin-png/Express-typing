
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center pt-20 overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 z-0 opacity-20">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-blue-600 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-indigo-700 rounded-full blur-[100px]"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 tracking-tight animate-fade-in">
          Speedy <span className="text-blue-500">Typing</span>,<br />
          Perfect <span className="text-blue-400">Translations</span>.
        </h1>
        <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mb-10 leading-relaxed font-light">
          Your bridge between English and Tamil. From A-Z typing services to expert linguistic translations, we deliver excellence in every word.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a href="#services" className="px-10 py-4 bg-white text-[#001f3f] font-bold rounded-full text-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-xl shadow-blue-500/20">
            View Services
          </a>
          <a href="#translate" className="px-10 py-4 border-2 border-white/20 text-white font-bold rounded-full text-lg hover:bg-white/10 transition-all">
            Try Free Demo
          </a>
        </div>
        
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-60">
          <div className="text-center">
            <p className="text-3xl font-bold">100%</p>
            <p className="text-sm uppercase tracking-widest">Accuracy</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">A-Z</p>
            <p className="text-sm uppercase tracking-widest">Typing</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">EN-TA</p>
            <p className="text-sm uppercase tracking-widest">Experts</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold">Fast</p>
            <p className="text-sm uppercase tracking-widest">Delivery</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
