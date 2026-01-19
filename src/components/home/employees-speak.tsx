import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Play, Star } from 'lucide-react';
import { Button } from '../ui/button';

export default function EmployeesSpeakSection() {
  const videos = [
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/images/employees-video-thumbnail1-24.jpg",
      alt: "Employee Testimonial - James Burke"
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/images/employees-video-thumbnail2-25.jpg",
      alt: "Employee Testimonial - Emily Nyaz"
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/images/employees-video-thumbnail3-26.jpg",
      alt: "Employee Testimonial - Judy Shapiro"
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/images/employees-video-thumbnail4-27.jpg",
      alt: "Employee Testimonial - Jon Kayser"
    }
  ];

  return (
    <section className="bg-[#0F3B5C] py-16 md:py-20 lg:py-24 relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 ">
        
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-12 gap-8 lg:gap-4">
          <div className="flex-1 max-w-3xl">
            <h2 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white mb-4 leading-tight tracking-tight">
              Employees Speak
            </h2>
            <p className="text-[#10B981] text-lg md:text-xl lg:text-2xl font-semibold leading-relaxed">
              Hear What Our Satisfied Employees Have To Say
            </p>
          </div>

          {/* Ratings Badge */}
          <div className="w-full lg:w-auto">
            <div className="relative bg-[#1A4568] border border-[#2A5A84] rounded-lg p-5 lg:px-8 shadow-xl overflow-hidden">
              {/* Decorative skew effect background */}
              <div className="absolute top-0 right-0 w-24 h-full bg-white/5 skew-x-12 transform translate-x-10 pointer-events-none"></div>
              
              <div className="relative z-10 flex flex-col items-center lg:items-start">
                <h3 className="text-white font-medium text-base mb-4 tracking-wide text-center lg:text-left w-full border-b border-white/10 pb-3">
                  Our Employees Love Us Too!
                </h3>
                
                <div className="flex flex-wrap justify-center lg:justify-start gap-4 sm:gap-6 lg:gap-8 items-center w-full">
                  {/* AmbitionBox */}
                  <div className="flex items-center gap-3">
                    <div className="relative w-8 h-8 flex-shrink-0">
                      <img 
                        src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/ambition-box-79.svg" 
                        alt="AmbitionBox Logo" 
                        className="object-contain"
                      />
                    </div>
                    <div className="flex flex-col leading-none">
                      <span className="text-white text-[10px] opacity-70 uppercase tracking-wider mb-0.5">Rating</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-white font-bold text-xl">4.6</span>
                        <Star className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                      </div>
                    </div>
                  </div>

                  <div className="h-8 w-px bg-white/20 hidden sm:block"></div>

                  {/* Glassdoor */}
                  <div className="flex items-center gap-3">
                    <div className="relative w-8 h-8 flex-shrink-0">
                      <img 
                        src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/glassdoor-80.svg" 
                        alt="Glassdoor Logo" 
                        className="object-contain"
                      />
                    </div>
                    <div className="flex flex-col leading-none">
                      <span className="text-white text-[10px] opacity-70 uppercase tracking-wider mb-0.5">Rating</span>
                      <div className="flex items-center gap-1.5">
                        <span className="text-white font-bold text-xl">4.4</span>
                        <Star className="w-4 h-4 text-[#FBBF24] fill-[#FBBF24]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
            {videos.map((video, index) => (
                <div key={index} className="group relative rounded-xl overflow-hidden cursor-pointer aspect-[16/10] bg-[#0A2A44] shadow-lg border border-white/5 hover:border-[#10B981]/50 transition-all duration-300">
                    <img 
                        src={video.src}
                        alt={video.alt}
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    
                    {/* Dark Overlay on Hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                    
                    {/* Play Button */}
                    <div className="absolute bottom-4 right-4 bg-[#10B981] w-12 h-12 rounded-full flex items-center justify-center shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:bg-[#059669]">
                        <Play className="w-5 h-5 text-white fill-white ml-1" />
                    </div>
                </div>
            ))}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
            <Button variant='solid' size="lg" iconPosition="right"  bgColor={"primary"}
                // onClick={() => window.location.href = "/careers"}
            >
                Explore Careers
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Button>
        </div>
      </div>
    </section>
  );
}