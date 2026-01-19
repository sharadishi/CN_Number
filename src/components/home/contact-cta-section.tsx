import Image from 'next/image';
import Link from 'next/link';
import { Paperclip, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

export default function ContactCTASection() {
  return (
    <section className="relative w-full py-16 lg:py-24 bg-[#0F3B5C] bg-[linear-gradient(90deg,#0F3B5C_0%,#134e78_100%)] text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 ">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Column - Form Section */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl md:text-[40px] leading-[1.2] font-bold mb-4">
              Get Custom Software Solutions, Recommendations, Resumes, or, Estimates. Confidentiality & Same Day Response Guaranteed!
            </h2>
            <p className="text-[#10B981] text-lg font-semibold mb-8">
              Fill Out the Form and We Will Contact You.
            </p>

            <form className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Full Name *"
                    className="w-full bg-transparent border border-white/30 rounded px-4 py-3 text-white placeholder:text-gray-300 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors"
                  />
                </div>
                <div className="relative">
                  <input
                    type="email"
                    placeholder="Work Email *"
                    className="w-full bg-transparent border border-white/30 rounded px-4 py-3 text-white placeholder:text-gray-300 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <input
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full bg-transparent border border-white/30 rounded px-4 py-3 text-white placeholder:text-gray-300 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors"
                  />
                </div>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Company"
                    className="w-full bg-transparent border border-white/30 rounded px-4 py-3 text-white placeholder:text-gray-300 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors"
                  />
                </div>
              </div>

              <div className="relative">
                <textarea
                  rows={4}
                  placeholder="Your Message *"
                  className="w-full bg-transparent border border-white/30 rounded px-4 py-3 text-white placeholder:text-gray-300 focus:outline-none focus:border-white focus:ring-1 focus:ring-white transition-colors resize-y min-h-[120px]"
                ></textarea>
              </div>

              {/* File Upload Section */}
              <div className="flex flex-wrap items-center gap-2 text-sm text-gray-300 pt-1">
                <Paperclip className="w-4 h-4 text-[#10B981] -rotate-45" />
                <span>Select Files From Your</span>
                <button type="button" className="underline hover:text-white transition-colors">Computer</button>
                <span>or</span>
                <button type="button" className="underline hover:text-white transition-colors">Google Docs</button>
                <span>or</span>
                <button type="button" className="underline hover:text-white transition-colors">Dropbox URLs</button>
              </div>

              {/* Trust Indicators / Checkboxes */}
              <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 pt-4 pb-2">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 flex-shrink-0">
                    <img 
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/checkmark-icon-green-81.svg"
                      alt="Checkmark"
                      width={20}
                      height={20}
                      className="w-full h-full"
                    />
                  </div>
                  <span className="text-white font-medium">100% Confidential</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 flex-shrink-0">
                    <img 
                      src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/checkmark-icon-green-81.svg"
                      alt="Checkmark"
                      width={20}
                      height={20}
                      className="w-full h-full"
                    />
                  </div>
                  <span className="text-white font-medium">We Sign NDA</span>
                </div>
              </div>

              <button 
                type="submit"
                className="inline-flex items-center gap-2 bg-[#FF6B35] hover:bg-[#e65a25] text-white font-bold py-3.5 px-8 rounded transition-all duration-300 mt-2 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Send Your Query <ArrowRight className="w-5 h-5" />
              </button>
            </form>
          </div>

          {/* Right Column - Info Section */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full pt-4 lg:pl-8 space-y-10 lg:space-y-12">
            
            {/* What's Next Block */}
            <div>
              <h3 className="text-2xl font-bold mb-3 border-l-4 border-[#FF6B35] pl-4">
                What's Next?
              </h3>
              <p className="text-lg text-gray-200 pl-5">
                Our Consultants Will Reply Back to You Within 8 Hours or Less
              </p>
            </div>

            {/* Email Block */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 flex-shrink-0 mt-1">
                <img
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/mail-icon-82.svg"
                  alt="Email Icon"
                  width={48}
                  height={48}
                  className="w-full h-full"
                />
              </div>
              <div>
                <span className="block text-gray-300 text-sm mb-1 uppercase tracking-wide font-medium">
                  Or, Email Us Your Needs At
                </span>
                <a 
                  href="mailto:info@capitalnumbers.com" 
                  className="text-xl md:text-2xl font-bold text-white hover:text-[#FF6B35] transition-colors break-all sm:break-normal"
                >
                  info@capitalnumbers.com
                </a>
              </div>
            </div>

            {/* Expert Guidance & Badges */}
            <div className=" pt-6 border-t border-white/10">
              <h4 className="text-lg md:text-xl font-semibold mb-6">
                Expert Guidance You Can Trust. <br className="hidden xl:block" />
                No Pitch, Just Expert Solutions.
              </h4>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 md:gap-6">
                {/* Award Placeholders - Representing functionality without custom assets */}
                <div className="relative bg-white rounded-lg p-2 h-20 flex items-center justify-center">
                   <span className="text-gray-800 font-bold text-xs text-center leading-tight">NASSCOM<br/>SME Inspire<br/>2025</span>
                </div>
                <div className="relative bg-white rounded-lg p-2 h-20 flex items-center justify-center">
                   <span className="text-gray-800 font-bold text-xs text-center leading-tight">TIMES<br/>BUSINESS<br/>AWARDS</span>
                </div>
                <div className="relative bg-white rounded-lg p-2 h-20 flex items-center justify-center">
                   <span className="text-gray-800 font-bold text-xs text-center leading-tight">Clutch<br/>1000<br/>2024</span>
                </div>
                <div className="relative bg-white rounded-lg p-2 h-20 flex items-center justify-center">
                   <span className="text-gray-800 font-bold text-xs text-center leading-tight">G2<br/>High<br/>Performer</span>
                </div>
                <div className="relative bg-white rounded-lg p-2 h-20 flex items-center justify-center">
                   <span className="text-gray-800 font-bold text-xs text-center leading-tight">Google<br/>5-Star<br/>Rating</span>
                </div>
                <div className="relative bg-white rounded-lg p-2 h-20 flex items-center justify-center">
                   <span className="text-gray-800 font-bold text-xs text-center leading-tight">Trustpilot<br/>Reviews</span>
                </div>
              </div>

              <div className="mt-6 text-right">
                <Button variant='solid' size="lg" iconPosition="right"  bgColor={"primary"}>
                  +25 More Awards in Past Decade <ArrowRight className="w-3 h-3 ml-1" />
                </Button>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}