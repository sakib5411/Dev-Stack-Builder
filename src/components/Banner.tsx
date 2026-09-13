import React from 'react';
import bannerStack from '../assets/banner-stack.png';

export const Banner: React.FC = () => {
  return (
    <section id="home" className="relative py-16 md:py-24 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Text */}
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Build Your Ideal <br />
              <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent">
                Development Stack
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 max-w-lg mx-auto md:mx-0 leading-relaxed">
              Explore frontend, backend, database, and tooling options, compare them side by side, and put together the stack that fits your next project.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-2">
              <a
                href="#technologies"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 text-white font-semibold shadow-lg shadow-pink-500/25 hover:opacity-95 transition-all text-center"
              >
                Explore Technologies
              </a>
              <button className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-300 text-slate-700 font-semibold hover:bg-slate-50 transition-all">
                Learn More
              </button>
            </div>
          </div>

          {/* Right Image/Graphic */}
          <div className="relative flex justify-center items-center">
            <div className="relative w-full max-w-md aspect-square rounded-3xl bg-gradient-to-tr from-orange-100 via-pink-100 to-purple-100 p-8 flex items-center justify-center shadow-inner">
              <img
                src={bannerStack} alt="Banner Stack"
                
                className="w-full h-auto object-contain drop-shadow-xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};