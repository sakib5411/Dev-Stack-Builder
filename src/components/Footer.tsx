import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white text-slate-500 text-sm pt-14 pb-8 border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-10 pb-12 border-b border-slate-100">
          {/* Brand Col */}
          <div className="sm:col-span-2 space-y-4">
            <a href="#home" className="inline-flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center text-white font-extrabold text-xs tracking-tight">
                DS
              </div>
              <span className="font-bold text-lg tracking-tight text-slate-900">
                Dev <span className="text-brand">Stack</span>
              </span>
            </a>
            <p className="text-slate-500 text-[13px] leading-relaxed max-w-xs">
              Curated tools, technologies, and resources for developers building modern software.
            </p>
            <div className="flex items-center space-x-5 pt-1 text-xs font-semibold text-slate-700">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-slate-950 transition-colors">
                GitHub
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-slate-950 transition-colors">
                Twitter
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-slate-950 transition-colors">
                LinkedIn
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-4">Product</h4>
            <ul className="space-y-2.5 text-[13px]">
              <li><a href="#home" className="hover:text-slate-900 transition-colors">Home</a></li>
              <li><a href="#technologies" className="hover:text-slate-900 transition-colors">Technologies</a></li>
              <li><a href="#projects" className="hover:text-slate-900 transition-colors">Projects</a></li>
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-4">Company</h4>
            <ul className="space-y-2.5 text-[13px]">
              <li><a href="#about" className="hover:text-slate-900 transition-colors">About</a></li>
              <li><a href="#contact" className="hover:text-slate-900 transition-colors">Contact</a></li>
              <li><a href="#careers" className="hover:text-slate-900 transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Legal Links */}
          <div>
            <h4 className="text-[11px] font-bold text-slate-900 uppercase tracking-wider mb-4">Legal</h4>
            <ul className="space-y-2.5 text-[13px]">
              <li><a href="#privacy" className="hover:text-slate-900 transition-colors">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-slate-900 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>© 2026 Dev Stack. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#privacy" className="hover:text-slate-700 transition-colors">Privacy</a>
            <a href="#terms" className="hover:text-slate-700 transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};