"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { Paperclip, ArrowRight } from 'lucide-react';

export default function ContactFormSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section className="bg-[#003D5B] py-16 md:py-20 lg:py-24 relative overflow-hidden text-white">
      <div className="container mx-auto px-4 md:px-10 ">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column - Contact Form */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-[40px] font-bold leading-tight mb-2 text-white">
                Get Custom Software Solutions, Recommendations, Resumes, or, Estimates.
              </h2>
              <p className="text-lg md:text-xl font-semibold text-[#61DAFB] mb-6">
                Confidentiality & Same Day Response Guaranteed!
              </p>
              <p className="text-base text-gray-300 font-normal">
                Fill Out the Form and We Will Contact You.
              </p>
            </div>

            <form className="flex flex-col gap-5 mt-2" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Full Name *"
                    className="w-full bg-transparent border border-gray-400/50 rounded-sm px-4 py-3 placeholder-gray-300 text-white focus:outline-none focus:border-[#4A90E2] focus:ring-1 focus:ring-[#4A90E2] transition-colors"
                    required
                  />
                </div>
                <div className="relative">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Work Email *"
                    className="w-full bg-transparent border border-gray-400/50 rounded-sm px-4 py-3 placeholder-gray-300 text-white focus:outline-none focus:border-[#4A90E2] focus:ring-1 focus:ring-[#4A90E2] transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Phone Number"
                    className="w-full bg-transparent border border-gray-400/50 rounded-sm px-4 py-3 placeholder-gray-300 text-white focus:outline-none focus:border-[#4A90E2] focus:ring-1 focus:ring-[#4A90E2] transition-colors"
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Company"
                    className="w-full bg-transparent border border-gray-400/50 rounded-sm px-4 py-3 placeholder-gray-300 text-white focus:outline-none focus:border-[#4A90E2] focus:ring-1 focus:ring-[#4A90E2] transition-colors"
                  />
                </div>
              </div>

              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Your Message *"
                  rows={4}
                  className="w-full bg-transparent border border-gray-400/50 rounded-sm px-4 py-3 placeholder-gray-300 text-white focus:outline-none focus:border-[#4A90E2] focus:ring-1 focus:ring-[#4A90E2] transition-colors resize-y min-h-[120px]"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex items-start md:items-center gap-2 text-sm text-gray-300">
                  <Paperclip className="w-4 h-4 mt-1 md:mt-0 text-white" />
                  <span className="leading-relaxed">
                    Select Files From Your <button type="button" className="underline hover:text-white transition-colors">Computer</button> or <button type="button" className="underline hover:text-white transition-colors">Google Docs</button> or <button type="button" className="underline hover:text-white transition-colors">Dropbox URLs</button>
                  </span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mt-4">
                <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                  <div className="flex items-center gap-2">
                    <img 
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/checkmark-icon-green-72.svg" 
                      alt="Checkmark" 
                      width={20} 
                      height={20} 
                      className="w-5 h-5"
                    />
                    <span className="text-sm font-medium">100% Confidential</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <img 
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/checkmark-icon-green-72.svg" 
                      alt="Checkmark" 
                      width={20} 
                      height={20} 
                      className="w-5 h-5"
                    />
                    <span className="text-sm font-medium">We Sign NDA</span>
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="bg-[#FF6633] hover:bg-[#E55A1F] text-white text-base font-semibold py-3 px-8 rounded flex items-center gap-2 transition-all duration-300 shadow-md hover:shadow-lg w-full md:w-auto justify-center"
                >
                  Send Your Query
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </form>
          </div>

          {/* Right Column - Info & Stats */}
          <div className="lg:col-span-5 flex flex-col gap-10 lg:pl-8 mt-4 lg:mt-0 border-t lg:border-t-0 border-white/10 pt-10 lg:pt-0">
            
            {/* What's Next Section */}
            <div className="flex flex-col gap-5">
              <h3 className="text-2xl font-bold">What&apos;s Next?</h3>
              <p className="text-gray-300 leading-relaxed">
                Our Consultants Will Reply Back to You Within 8 Hours or Less
              </p>
              
              <div className="flex flex-col gap-4 mt-2">
                <p className="text-white font-medium">Or, Email Us Your Needs At</p>
                <a href="mailto:info@capitalnumbers.com" className="flex items-center gap-3 text-[#58A5FF] hover:text-white transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-[#1A4F6A] flex items-center justify-center group-hover:bg-[#FF6633] transition-colors">
                    <img 
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/mail-icon-73.svg" 
                      alt="Mail" 
                      width={18} 
                      height={18} 
                    />
                  </div>
                  <span className="text-lg underline underline-offset-4 decoration-1">info@capitalnumbers.com</span>
                </a>
              </div>
            </div>

            {/* Expert Guidance Box */}
            <div className="bg-[#0D4B6E]/40 border border-[#2B5B8F]/50 rounded-lg p-6 backdrop-blur-sm">
              <h4 className="text-lg font-bold text-white mb-1">Expert Guidance You Can Trust.</h4>
              <p className="text-sm text-gray-300">No Pitch, Just Expert Solutions.</p>
            </div>

            {/* Awards Section */}
            <div className="flex flex-col gap-5 mt-2">
              <h5 className="text-sm font-semibold text-gray-400 tracking-wide uppercase">
                +25 More Awards in Past Decade
              </h5>
              
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center">
                  <img 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/times-business-awards-2025-white-74.svg" 
                    alt="Times Business Awards" 
                    width={120} 
                    height={60} 
                    className="object-contain h-16 w-auto opacity-90 hover:opacity-100 transition-opacity"
                  />
                </div>
                <div className="flex items-center">
                   <img 
                    src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/g2-2024-white-75.svg" 
                    alt="G2 2024" 
                    width={100} 
                    height={60} 
                    className="object-contain h-16 w-auto opacity-90 hover:opacity-100 transition-opacity"
                  />
                </div>
                {/* Placeholders for other badges visible in design but not in assets list */}
                 <div className="flex flex-col justify-center gap-1 opacity-80 hover:opacity-100 transition-opacity">
                   <div className="flex items-center gap-1">
                     <span className="text-[#F4B400] text-xl">★★★★★</span>
                   </div>
                   <div className="text-xs font-bold leading-tight">
                     Google <br/> <span className="font-normal text-[10px]">5 Star Customer Rating</span>
                   </div>
                </div>
                <div className="flex flex-col justify-center opacity-80 hover:opacity-100 transition-opacity">
                   <div className="bg-white/10 px-3 py-1 rounded text-xs text-center border border-white/20 font-semibold mb-1 w-fit">
                     CLUTCH
                   </div>
                   <span className="text-[10px] text-gray-300">Top Global B2B Companies</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}