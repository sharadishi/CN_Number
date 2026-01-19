import Image from "next/image";
import Link from "next/link";
import { MoveRight } from "lucide-react";

export default function PartnershipModels() {
  return (
    <section className="py-20 bg-white" id="partnership-models">
      <div className="container mx-auto px-4 md:px-10 ">
        {/* Section Heading */}
        <h2 className="text-[32px] md:text-[36px] font-bold text-[#1A1A1A] text-center mb-12 md:mb-[60px] leading-tight font-display">
          Partner with Us for Your Digital Needs
        </h2>

        {/* Cards Container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-[30px] max-w-5xl mx-auto mb-14">
          
          {/* Left Card - Project-Based Development */}
          <div className="group bg-white rounded-lg p-8 md:p-10 shadow-[0px_2px_8px_rgba(0,0,0,0.1)] hover:shadow-[0px_8px_16px_rgba(0,0,0,0.15)] transition-all duration-300 relative overflow-hidden flex flex-col items-center text-center border border-[#E0E0E0] border-b-0">
            {/* Bottom Accent Line - Blue */}
            <div className="absolute bottom-0 left-0 w-full h-[5px] bg-[#4691e1]"></div>
            
            <div className="mb-6 w-[85px] h-[85px] flex items-center justify-center">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/project-base-icon-38.svg"
                alt="Project-Based Development Icon"
                width={85}
                height={85}
                className="w-full h-full object-contain"
              />
            </div>

            <h3 className="text-[22px] md:text-[24px] font-bold text-[#1A1A1A] mb-4 font-display">
              Project-Based
              <br />
              Development
            </h3>

            <p className="text-[#666666] text-base leading-[1.6] mb-8 max-w-[340px]">
              Perfect for concise, goal-oriented projects. We promise high-quality solutions delivered on time and within budget.
            </p>

            <div className="mt-auto">
              <Link 
                href="#" 
                className="inline-flex items-center justify-center h-12 px-8 border border-[#1A1A1A] text-[#1A1A1A] font-semibold text-base rounded hover:bg-[#1A1A1A] hover:text-white transition-colors duration-300 group-hover:-translate-y-0.5"
              >
                Learn More
                <MoveRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>

          {/* Right Card - Dedicated Development Teams */}
          <div className="group bg-white rounded-lg p-8 md:p-10 shadow-[0px_2px_8px_rgba(0,0,0,0.1)] hover:shadow-[0px_8px_16px_rgba(0,0,0,0.15)] transition-all duration-300 relative overflow-hidden flex flex-col items-center text-center border border-[#E0E0E0] border-b-0">
            {/* Bottom Accent Line - Green */}
            <div className="absolute bottom-0 left-0 w-full h-[5px] bg-[#1FBC6E]"></div>

            <div className="mb-6 w-[85px] h-[85px] flex items-center justify-center">
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/dedicated-icon-39.svg"
                alt="Dedicated Development Teams Icon"
                width={85}
                height={85}
                className="w-full h-full object-contain"
              />
            </div>

            <h3 className="text-[22px] md:text-[24px] font-bold text-[#1A1A1A] mb-4 font-display">
              Dedicated
              <br />
              Development Teams
            </h3>

            <p className="text-[#666666] text-base leading-[1.6] mb-8 max-w-[340px]">
              Enjoy the benefits of a scalable, integrated team, providing continuous support and deep expertise tailored to your long-term needs.
            </p>

            <div className="mt-auto">
              <Link 
                href="#" 
                className="inline-flex items-center justify-center h-12 px-8 border border-[#1A1A1A] text-[#1A1A1A] font-semibold text-base rounded hover:bg-[#1A1A1A] hover:text-white transition-colors duration-300 group-hover:-translate-y-0.5"
              >
                Learn More
                <MoveRight className="ml-2 w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom CTA Button */}
        <div className="text-center">
          <Link
            href="#"
            className="inline-flex items-center justify-center bg-[#FF6633] text-white font-semibold text-base h-[54px] px-10 rounded hover:bg-[#E55A1F] transition-all duration-300 shadow-sm"
          >
            Partner With Us
            <MoveRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}