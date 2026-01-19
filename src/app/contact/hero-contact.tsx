"use client";

import React from "react";
import Image from "next/image";
import { Check, Paperclip, ChevronDown, ArrowRight } from "lucide-react";

const HeroContact = () => {
  const logos = [
    { src: "https://www.capitalnumbers.com/images/new-contact/reuters.svg", alt: "Reuters" },
    { src: "https://www.capitalnumbers.com/images/new-contact/psychriatrist.svg", alt: "Psychriatrist" },
    { src: "https://www.capitalnumbers.com/images/new-contact/swiggy.svg", alt: "Swiggy" },
    { src: "https://www.capitalnumbers.com/images/new-contact/stoneacre.svg", alt: "Stoneacre" },
    { src: "https://www.capitalnumbers.com/images/new-contact/tipalti.svg", alt: "Tipalti" },
    { src: "https://www.capitalnumbers.com/images/new-contact/mphasis.svg", alt: "Mphasis" },
    { src: "https://www.capitalnumbers.com/images/new-contact/renmoney.svg", alt: "RenMoney" },
    { src: "https://www.capitalnumbers.com/images/new-contact/kargo.svg", alt: "Kargo" },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-brand-navy min-h-[700px] lg:min-h-[800px] flex items-center pt-[100px] pb-[80px]">
      {/* Background Overlay - Mirroring the dark blue gradient style */}
      <div 
        className="absolute inset-0 z-0 opacity-40 bg-[url('https://www.capitalnumbers.com/images/new-contact/contact-bg.webp')] bg-cover bg-center"
        aria-hidden="true"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-brand-navy via-brand-navy/90 to-transparent" />

      <div className="container relative z-20 px-4 mx-auto max-w-[1140px]">
        <div className="flex flex-wrap lg:flex-nowrap gap-10 lg:gap-8 items-start">
          
          {/* Left Content Side */}
          <div className="w-full lg:w-1/2 pt-4">
            <h1 className="text-white text-[32px] md:text-[42px] lg:text-[48px] font-extrabold leading-[1.2] mb-8">
              Contact Us for a Quote, CVS, or Any Inquiries.{" "}
              <span className="text-secondary">We’ll Revert Within 8 Hours.</span>
            </h1>
            
            <div className="mt-12">
              <h3 className="text-white text-[20px] md:text-[24px] font-semibold mb-8">
                You Are in Good Company
              </h3>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-8 items-center max-w-[500px]">
                {logos.map((logo, idx) => (
                  <div key={idx} className="flex justify-start opacity-70 hover:opacity-100 transition-opacity duration-300">
                    <img 
                      src={logo.src} 
                      alt={logo.alt} 
                      className="h-auto max-w-[100px] md:max-w-[120px] object-contain brightness-0 invert" 
                    />
                  </div>
                ))}
              </div>
              <p className="text-white/60 mt-6 text-sm italic">and more...</p>
            </div>
          </div>

          {/* Right Form Card Side */}
          <div className="w-full lg:w-1/2 relative">
            {/* Same Day Response Badge */}
            <div className="absolute -top-12 -right-4 md:right-4 z-30 transform rotate-[-5deg]">
              <div className="bg-[#1D2545] border-2 border-white rounded-lg shadow-xl overflow-hidden min-w-[160px]">
                <div className="bg-[#1D2545] text-white text-[10px] font-bold py-1 px-3 uppercase tracking-wider text-center border-b border-white/20">
                  Same Day Response
                </div>
                <div className="bg-[#72BF44] text-white py-2 px-3 text-center">
                  <div className="text-[12px] font-extrabold uppercase leading-none">Guaranteed</div>
                  <div className="flex justify-center gap-0.5 mt-1">
                    {[1, 2, 3].map((s) => (
                      <svg key={s} className="w-2.5 h-2.5 fill-white" viewBox="0 0 24 24">
                        <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                      </svg>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[4px] p-6 md:p-10 shadow-[0_10px_30px_rgba(0,0,0,0.15)] relative">
              <h2 className="text-[#333333] text-[32px] md:text-[36px] font-bold mb-8">Let's Talk</h2>
              
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="Full Name *" 
                    className="w-full h-[50px] px-4 bg-[#F4F4F4] border-none focus:ring-2 focus:ring-primary outline-none transition-all text-sm"
                  />
                  <input 
                    type="email" 
                    placeholder="Work Email *" 
                    className="w-full h-[50px] px-4 bg-[#F4F4F4] border-none focus:ring-2 focus:ring-primary outline-none transition-all text-sm"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    type="tel" 
                    placeholder="Phone Number" 
                    className="w-full h-[50px] px-4 bg-[#F4F4F4] border-none focus:ring-2 focus:ring-primary outline-none transition-all text-sm"
                  />
                  <input 
                    type="text" 
                    placeholder="Company" 
                    className="w-full h-[50px] px-4 bg-[#F4F4F4] border-none focus:ring-2 focus:ring-primary outline-none transition-all text-sm"
                  />
                </div>

                <div className="relative">
                  <select className="w-full h-[50px] px-4 bg-[#F4F4F4] border-none focus:ring-2 focus:ring-primary outline-none appearance-none transition-all text-sm text-[#4A4A4A]">
                    <option value="">I'd like to chat about...</option>
                    <option value="hiring">Hiring dedicated developer/team</option>
                    <option value="project">Project based delivery</option>
                    <option value="scoping">Scoping requirements</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                </div>

                <textarea 
                  placeholder="Your Message / Requirements *" 
                  className="w-full h-[120px] p-4 bg-[#F4F4F4] border-none focus:ring-2 focus:ring-primary outline-none transition-all text-sm resize-none"
                />

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 py-2">
                  <button type="button" className="flex items-center gap-2 text-[#3359B2] hover:text-primary transition-colors text-xs font-semibold">
                    <Paperclip className="w-4 h-4" />
                    Select Files From Your <span className="underline">Computer</span> or <span className="underline">Google Docs</span> or <span className="underline">Dropbox URLs</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-4 pt-4 border-t border-gray-100 mt-6">
                  <div className="flex items-center gap-2 text-[#4A4A4A] text-xs">
                    <Check className="w-4 h-4 text-secondary" strokeWidth={3} />
                    100% Confidential
                  </div>
                  <div className="flex items-center gap-2 text-[#4A4A4A] text-xs">
                    <Check className="w-4 h-4 text-secondary" strokeWidth={3} />
                    We Sign NDA
                  </div>
                  
                  <button 
                    type="submit" 
                    className="ml-auto bg-primary hover:bg-[#e85600] text-white font-bold py-3.5 px-8 rounded-md flex items-center gap-3 transition-all transform hover:scale-[1.02] shadow-lg shadow-primary/20"
                  >
                    Send Your Query
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Contact Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-wrap justify-center md:justify-start gap-y-6 md:gap-x-20">
          <div className="text-center md:text-left">
            <p className="text-white/60 text-xs uppercase tracking-widest mb-1">Prefer Email? You Can Also Reach Us At:</p>
            <a href="mailto:info@capitalnumbers.com" className="text-white text-lg md:text-xl font-bold hover:text-primary transition-colors border-b-2 border-primary pb-0.5">
              info@capitalnumbers.com
            </a>
          </div>
          <div className="text-center md:text-left">
            <p className="text-white/60 text-xs uppercase tracking-widest mb-1">Want To Join Our Team?</p>
            <a href="mailto:jobs@capitalnumbers.com" className="text-white text-lg md:text-xl font-bold hover:text-primary transition-colors border-b-2 border-primary pb-0.5">
              jobs@capitalnumbers.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroContact;