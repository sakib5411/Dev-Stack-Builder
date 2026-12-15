import React from 'react';
import bannerStack from '../assets/banner-stack.png';

export const Banner: React.FC = () => {
  return (
    <section id="home" className="relative py-14 md:py-20 lg:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* Left Text */}
          <div className="space-y-6 text-center md:text-left">
            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-slate-900 tracking-tight leading-[1.12]">
              Build Your Ideal <br />
              <span className="text-brand">Development Stack</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-500 max-w-lg mx-auto md:mx-0 leading-relaxed">
              Explore frontend, backend, database, and tooling options, compare them side by side, and put together the stack that fits your next project.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-3.5 pt-1">
              <a
                href="#technologies"
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand text-white text-sm font-semibold shadow-lg shadow-pink-500/20 hover:opacity-90 transition-all text-center"
              >
                Explore Technologies
              </a>
              <a
                href="#technologies"
                className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 hover:border-slate-300 transition-all text-center"
              >
                Learn More
              </a>
            </div>
          </div>

          {/* Right Banner Illustration */}
          <div className="relative flex justify-center md:justify-end items-center">
            <img
              src={bannerStack}
              alt="Layered 3D development stack illustration"
              className="w-full max-w-md lg:max-w-[480px] h-auto object-contain hover:scale-[1.02] transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
};