
import React from 'react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: '1',
    title: 'A-Z Typing Services',
    description: 'Professional data entry, academic paper formatting, CV preparation, and manuscript typing with lightning speed.',
    icon: '⌨️'
  },
  {
    id: '2',
    title: 'English to Tamil',
    description: 'Precise translation of documents, letters, and technical content from English to natural-sounding Tamil.',
    icon: '🌏'
  },
  {
    id: '3',
    title: 'Tamil to English',
    description: 'Expert conversion of Tamil source materials into professional English, maintaining tone and context.',
    icon: '📝'
  },
  {
    id: '4',
    title: 'Proofreading',
    description: 'Detailed check for grammar, spelling, and stylistic errors in both English and Tamil documents.',
    icon: '🔍'
  },
  {
    id: '5',
    title: 'Document Formatting',
    description: 'Standardized formatting for legal, academic, and business documents ensuring professional presentation.',
    icon: '📁'
  },
  {
    id: '6',
    title: 'Graphic Typography',
    description: 'Artistic Tamil and English font arrangements for flyers, invitations, and posters.',
    icon: '🎨'
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white/5 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Specialized Services</h2>
          <div className="h-1.5 w-24 bg-blue-500 mx-auto rounded-full"></div>
          <p className="mt-6 text-slate-400 max-w-xl mx-auto">
            From quick memos to massive manuscripts, we handle everything with extreme precision.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id} 
              className="bg-[#001f3f] p-8 rounded-3xl border border-white/10 hover:border-blue-500/50 transition-all group hover:-translate-y-2"
            >
              <div className="text-5xl mb-6 bg-slate-800 w-20 h-20 flex items-center justify-center rounded-2xl group-hover:bg-blue-600 transition-colors">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-slate-400 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
