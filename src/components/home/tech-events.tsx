import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "../ui/button";

export default function TechEvents() {
  return (
    <section className="bg-white w-full py-16 md:py-20 lg:py-24">
      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col items-center justify-center text-center">
          
          {/* Section Heading */}
          <h2 className="text-[#1F2937] text-3xl md:text-4xl lg:text-[40px] font-bold mb-6 tracking-tight leading-tight">
            Join Us at Leading Tech Events Worldwide
          </h2>
          
          {/* Section Subheading - Green Text */}
          <p className="text-[#10B981] text-lg md:text-[20px] font-semibold max-w-4xl mx-auto leading-relaxed mb-12 lg:mb-16">
            Discover how our digital solutions can drive your business forward.
            <br className="hidden md:block" />{" "}
            Join Capital Numbers at Leading Tech Events Worldwide.
          </p>
          
          {/* Carousel Navigation Arrows */}
          {/* Note: In the reference design, these arrows are centered below the text when the carousel is loaded or in its current state */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <button 
              className="w-[50px] h-[50px] rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:ring-offset-2"
              aria-label="Previous event"
            >
              <ChevronLeft className="w-6 h-6 stroke-[1.5]" />
            </button>
            <button 
              className="w-[50px] h-[50px] rounded-full border border-gray-300 bg-white flex items-center justify-center text-gray-500 hover:bg-gray-50 hover:text-gray-900 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#FF6B35] focus:ring-offset-2"
              aria-label="Next event"
            >
              <ChevronRight className="w-6 h-6 stroke-[1.5]" />
            </button>
          </div>
          
          {/* CTA Button */}
          <Button 
            // onClick={() => window.location.href = "#"} 
           variant='solid' size="lg" iconPosition="right"  bgColor={"primary"}
          >
            View All Events
            <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Button>
          
        </div>
      </div>
    </section>
  );
}