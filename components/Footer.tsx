
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-[#001f3f] border-t border-white/10 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <span className="text-3xl font-black tracking-tighter text-white mb-6 block">
              EXPRESS<span className="text-blue-400">TYPING</span>
            </span>
            <p className="text-slate-400 leading-relaxed">
              Leading provider of multilingual typing and professional translation services. We bridge language gaps with speed and precision.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest border-b border-blue-500 w-fit pb-1">Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li className="hover:text-white transition-colors cursor-pointer">A-Z English Typing</li>
              <li className="hover:text-white transition-colors cursor-pointer">A-Z Tamil Typing</li>
              <li className="hover:text-white transition-colors cursor-pointer">Translation EN to TA</li>
              <li className="hover:text-white transition-colors cursor-pointer">Translation TA to EN</li>
            </ul>
          </div>

          <div className="md:col-span-2 lg:col-span-2">
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest border-b border-blue-500 w-fit pb-1">Our Details</h4>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-blue-600/20 p-3 rounded-xl text-blue-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-white">Address</p>
                  <p className="text-slate-400">No-21, Al-Aqsha Road<br />(infront of Al-Aqsha masjid)</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-600/20 p-3 rounded-xl text-blue-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-white">Phone</p>
                  <a href="tel:0752247415" className="text-slate-400 hover:text-blue-400 transition-colors">0752247415</a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-600/20 p-3 rounded-xl text-blue-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="font-bold text-white">Email</p>
                  <a href="mailto:expresstyping@gmail.com" className="text-slate-400 hover:text-blue-400 transition-colors">expresstyping@gmail.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} ExpressTyping. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
