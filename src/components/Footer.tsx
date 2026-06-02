import React from 'react';
import { ShieldCheck, HelpCircle, MapPin, Sparkles } from 'lucide-react';

interface FooterProps {
  setView: (view: string) => void;
}

export default function Footer({ setView }: FooterProps) {
  return (
    <footer className="bg-neutral-950 text-neutral-400 font-sans border-t border-neutral-800">
      
      {/* Brand Value Accents Drawer */}
      <div className="border-b border-neutral-800/60 bg-neutral-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left divide-y md:divide-y-0 md:divide-x divide-neutral-800">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4 pb-6 md:pb-0 md:pr-8">
              <ShieldCheck className="w-8 h-8 text-white/90 shrink-0" />
              <div>
                <h4 className="text-sm font-semibold tracking-wider text-white">30-DAY COMFORT ASSURANCE</h4>
                <p className="text-xs text-neutral-500 mt-1">
                  Try any frame completely risk-free. Complimentary custom lens modifications or exchanges within 30 days.
                </p>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4 pt-6 md:pt-0 md:px-8">
              <Sparkles className="w-8 h-8 text-amber-500 shrink-0" />
              <div>
                <h4 className="text-sm font-semibold tracking-wider text-white">AI-DRIVEN SCAN OPTIMIZATION</h4>
                <p className="text-xs text-neutral-500 mt-1">
                  Our advanced facial symmetry modeling targets frames corresponding exactly to facial length ratios.
                </p>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center md:items-start space-y-3 md:space-y-0 md:space-x-4 pt-6 md:pt-0 md:pl-8">
              <HelpCircle className="w-8 h-8 text-white/90 shrink-0" />
              <div>
                <h4 className="text-sm font-semibold tracking-wider text-white">OPTOMETRIST INSIGHTS</h4>
                <p className="text-xs text-neutral-500 mt-1">
                  All prescription orders are individually validated by a licensed ocular specialist prior to optical fabrication.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand Intro info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <svg className="w-10 h-7 text-white" viewBox="0 0 160 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g>
                  <path d="M 40 64 C 40 52, 50 42, 62 42 C 74 42, 84 52, 84 64 Z" fill="#E2AF4B" />
                </g>
                <path 
                  d="M 18 36 C 26 26, 52 26, 68 40 C 84 26, 110 26, 118 36 C 130 50, 134 68, 122 84 C 110 100, 86 100, 78 94 C 78 94, 76 96, 74 97 C 70 100, 56 100, 44 94 C 32 84, 10 72, 18 36 Z" 
                  stroke="white" 
                  strokeWidth="10" 
                  strokeLinejoin="round" 
                  strokeLinecap="round"
                  fill="none" 
                />
                <path d="M 68 49 C 72 45, 80 45, 84 49" stroke="white" strokeWidth="8" strokeLinecap="round" />
              </svg>
              <span className="text-xl font-bold tracking-tight text-white">Lenskraft</span>
            </div>
            <p className="text-xs leading-relaxed text-neutral-500">
              India's premium digital spectacles and sunglasses experience. Combining custom size scanning models and instant 3D Try-On with first-tier hand-polished acetate.
            </p>
            <div className="flex items-center space-x-2 text-xs text-neutral-400 bg-neutral-900 border border-neutral-800 p-2.5 rounded-lg w-fit">
              <MapPin className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
              <span>🇮🇳 Delivered PAN-India</span>
            </div>
          </div>

          {/* Shop category navigation */}
          <div>
            <h5 className="text-sm font-bold text-white tracking-wider mb-4 uppercase">Collections</h5>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={() => setView('collection')} className="hover:text-white transition-colors">All Eyeglasses</button></li>
              <li><button onClick={() => setView('collection')} className="hover:text-white transition-colors">New Runway Releases</button></li>
              <li><button onClick={() => setView('collection')} className="hover:text-white transition-colors">Premium Acetate</button></li>
              <li><button onClick={() => setView('collection')} className="hover:text-white transition-colors">Titanium Rimless Series</button></li>
            </ul>
          </div>

          {/* Custom Services */}
          <div>
            <h5 className="text-sm font-bold text-white tracking-wider mb-4 uppercase font-sans">AI & Innovations</h5>
            <ul className="space-y-2.5 text-xs">
              <li><button onClick={() => setView('face-analysis')} className="hover:text-white transition-colors flex items-center gap-1">AI Face Shape Quiz <span className="bg-emerald-900 text-emerald-300 text-[9px] font-mono px-1.5 rounded">NEW</span></button></li>
              <li><button onClick={() => setView('try-on')} className="hover:text-white transition-colors">Interactive Try-On Studio</button></li>
              <li><button onClick={() => alert("Optical blue light block coatings are pre-infused in all frames.")} className="hover:text-white transition-colors">Blue-Light Optimization</button></li>
              <li><button onClick={() => alert("Please consult a lens practitioner or upload prescription during checkout.")} className="hover:text-white transition-colors">Prescription Guidance</button></li>
            </ul>
          </div>

          {/* Support and Assurance details */}
          <div className="space-y-4">
            <h5 className="text-sm font-bold text-white tracking-wider uppercase font-sans">Contact & Support</h5>
            <div className="space-y-2 text-xs">
              <p className="text-neutral-500 leading-normal">
                Any questions about spectacles, custom blue-light lenses, or home trials? Ring or text us directly:
              </p>
              <div className="pt-1.5 space-y-3 font-sans">
                <div className="block">
                  <span className="text-[10px] text-neutral-500 uppercase block font-mono">📱 Call & WhatsApp Support</span>
                  <a href="tel:+918210342257" className="text-white hover:text-emerald-400 font-bold transition-colors text-sm">
                    +91 821 034 2257
                  </a>
                </div>
                <div className="block">
                  <span className="text-[10px] text-neutral-500 uppercase block font-mono">✉️ Email Support</span>
                  <a href="mailto:lenskraft90875@gmail.com" className="text-white hover:text-emerald-400 font-medium transition-colors break-all">
                    lenskraft90875@gmail.com
                  </a>
                </div>
                <div className="block">
                  <span className="text-[10px] text-neutral-500 uppercase block font-mono">📸 Instagram handle</span>
                  <a href="https://instagram.com/lenskraft_01" target="_blank" rel="noreferrer" className="text-white hover:text-emerald-400 font-medium transition-colors">
                    @lenskraft_01
                  </a>
                </div>
              </div>
            </div>
            <button 
              id="footer_concierge_btn"
              onClick={() => alert("Speak with an expert! Call or text us on +91 821 034 2257 or email lenskraft90875@gmail.com for lightning fast help.")} 
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-[#112A46] font-bold rounded text-xs font-sans w-full transition-colors"
            >
              Consult an Optical Expert
            </button>
          </div>

        </div>

        {/* Bottom copyright notice and design rules */}
        <div className="border-t border-neutral-900 mt-16 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-neutral-600">
          <p>© 2026 Lenskraft India. All Rights Reserved. Sculpted high-precision optical systems.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <span className="hover:text-neutral-400 cursor-pointer">Terms of Service</span>
            <span className="hover:text-neutral-400 cursor-pointer">Privacy Charter</span>
            <span className="hover:text-neutral-400 cursor-pointer">SSL Vault Security</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
