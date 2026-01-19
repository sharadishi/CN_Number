"use client";

import React from "react";
import Image from "next/image";
import { User, Mail, Smartphone, Building2, MessageSquare, Paperclip } from "lucide-react";

const ContactSection = () => {
  return (
    <section className="bg-[linear-gradient(135deg,#00b35c_0%,#0b8a8a_47%,#004475_100%)]
 section-padding relative overflow-hidden py-20 font-montserrat">
      {/* Background Pattern - subtle geometric lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="container mx-auto relative z-10 px-4 md:px-0">
        <div className="text-center mb-12">
          <h2 className="text-white text-[32px] md:text-[42px] font-bold leading-tight mb-4">
            We&apos;d Love To Hear From You
          </h2>
          <p className="text-white text-lg md:text-xl font-medium max-w-4xl mx-auto opacity-90">
            Get Custom Solutions, Recommendations, Resumes, or, Estimates.
            <br className="hidden md:block" />
            Confidentiality & Same Day Response Guaranteed!
          </p>
        </div>

        <div className="flex flex-col lg:flex-row shadow-card max-w-[1100px] mx-auto rounded-sm overflow-hidden min-h-[700px]">
          {/* Left Pane - Dark Navy */}
          <div className="lg:w-1/2 bg-[#1d2a37] p-8 md:p-12 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-semibold mb-2">What can we help you with?</h3>
              <p className="text-[#a5abb1] text-sm mb-10">
                Our Consultants Will Reply Back To You Within 8 Hours Or Less
              </p>

              {/* Consultant Headshots */}
              <div className="grid grid-cols-4 gap-4 mb-14">
                {[
                  { name: "Shovan", id: "pm-1-2" },
                  { name: "Dibakar", id: "pm-2-3" },
                  { name: "Indrajit", id: "pm-3-4" },
                  { name: "Avishek", id: "pm-5-5" },
                ].map((consultant) => (
                  <div key={consultant.name} className="flex flex-col items-center">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-2 border-white/20 overflow-hidden mb-3 bg-gray-700">
                      {/* Using the provided SVG icons for the consultants as they appear in the asset list with the same IDs as the consultant count */}
                      <img
                        src={`https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/1d413a82-d756-4a4d-af72-101a0ac64990-capitalnumbers-com/assets/svgs/${consultant.id}.svg`}
                        alt={consultant.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-xs font-medium text-white/90">{consultant.name}</span>
                  </div>
                ))}
              </div>

              {/* Company Stats */}
              <div className="grid grid-cols-2 gap-y-10 gap-x-6">
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <svg className="w-8 h-8 text-[#00b289]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 15.5a3.5 3.5 0 1 1 0-7 3.5 3.5 0 0 1 0 7zM19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">500+</div>
                    <div className="text-sm text-[#a5abb1]">In-House Experts</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <svg className="w-8 h-8 text-[#00b289]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19 5h-2V3H7v2H5c-1.1 0-2 .9-2 2v1c0 2.55 1.92 4.63 4.39 4.94A5.01 5.01 0 0 0 11 15.9V19H7v2h10v-2h-4v-3.1c2.45-.39 4.39-2.47 4.39-4.94V7c0-1.1-.9-2-2-2zM5 7h2v3c0 .8-.56 1.48-1.31 1.83C5.26 11.45 5 10.76 5 10V7zm14 3c0 .76-.26 1.45-.69 1.83-.75-.35-1.31-1.03-1.31-1.83V7h2v3z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">50+</div>
                    <div className="text-sm text-[#a5abb1]">Awards in the last 12 Years</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <svg className="w-8 h-8 text-[#00b289]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">250+</div>
                    <div className="text-sm text-[#a5abb1]">Clients Worldwide</div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <svg className="w-8 h-8 text-[#00b289]" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">300+ Five Star Reviews</div>
                    <div className="text-sm text-[#a5abb1]">On G2, Clutch, Google and GoodFirms</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Pane - White Form */}
          <div className="lg:w-1/2 bg-white p-8 md:p-14">
            <form className="space-y-6">
              {/* Name */}
              <div className="relative border-b border-[#e9e9e9] pb-2 group focus-within:border-brand-orange transition-colors duration-300">
                <div className="flex items-center gap-4">
                  <User className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
                  <input
                    type="text"
                    placeholder="Name *"
                    className="w-full bg-transparent outline-none text-[#2d2d2d] placeholder:text-gray-400 py-1"
                    required
                  />
                </div>
              </div>

              {/* Email */}
              <div className="relative border-b border-[#e9e9e9] pb-2 group focus-within:border-brand-orange transition-colors duration-300">
                <div className="flex items-center gap-4">
                  <Mail className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
                  <input
                    type="email"
                    placeholder="Work Email *"
                    className="w-full bg-transparent outline-none text-[#2d2d2d] placeholder:text-gray-400 py-1"
                    required
                  />
                </div>
              </div>

              {/* Mobile */}
              <div className="relative border-b border-[#e9e9e9] pb-2 group focus-within:border-brand-orange transition-colors duration-300">
                <div className="flex items-center gap-4">
                  <Smartphone className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
                  <input
                    type="tel"
                    placeholder="Mobile number"
                    className="w-full bg-transparent outline-none text-[#2d2d2d] placeholder:text-gray-400 py-1"
                  />
                </div>
              </div>

              {/* Company */}
              <div className="relative border-b border-[#e9e9e9] pb-2 group focus-within:border-brand-orange transition-colors duration-300">
                <div className="flex items-center gap-4">
                  <Building2 className="w-5 h-5 text-gray-400" strokeWidth={1.5} />
                  <input
                    type="text"
                    placeholder="Company"
                    className="w-full bg-transparent outline-none text-[#2d2d2d] placeholder:text-gray-400 py-1"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="relative border-b border-[#e9e9e9] pb-2 group focus-within:border-brand-orange transition-colors duration-300">
                <div className="flex items-start gap-4">
                  <MessageSquare className="w-5 h-5 text-gray-400 mt-2" strokeWidth={1.5} />
                  <textarea
                    placeholder="Your Message / Requirements *"
                    rows={2}
                    className="w-full bg-transparent outline-none text-[#2d2d2d] placeholder:text-gray-400 py-2 resize-none"
                    required
                  ></textarea>
                </div>
              </div>

              {/* File Upload Link */}
              <div className="pt-4">
                <div className="flex items-start gap-2 text-[13px] text-gray-500">
                  <Paperclip className="w-4 h-4 text-accent mt-0.5" />
                  <div>
                    Select files from your <span className="text-blue-600 cursor-pointer hover:underline">Computer</span> or <span className="text-blue-600 cursor-pointer hover:underline">Google Docs</span> or <span className="text-blue-600 cursor-pointer hover:underline">Dropbox URLs</span>
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4 text-center">
                <button
                  type="submit"
                  className=" bg-[#ff5800] border border-[#ff5800] transition-colors duration-300 cursor-pointer text-white font-bold text-lg py-4 px-12 rounded-sm btn-hover-transition hover:border hover:bg-white hover:text-[#ff5800] hover:border-[#e05b10] shadow-md uppercase tracking-wider w-full md:w-auto"
                >
                  Send Now
                </button>
                <div className="mt-4 flex justify-center gap-6 text-[13px] text-gray-500">
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    100% confidential
                  </div>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    We sign NDA
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;