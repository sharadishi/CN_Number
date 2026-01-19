'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

// Asset URLs as provided
const ASSETS = {
  clutch: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/clutch-rating-2.svg",
  g2: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/g2-rating-4_8-3.svg",
  google: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/google-rating-4.svg",
  goodfirms: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/goodfirms-rating-4_9-5.svg"
};

const SERVICE_LINKS = [
  { name: 'AI/ML/GenAI', href: '/ai-ml-development', color: 'hover:border-[#3B82F6] hover:text-[#3B82F6]' }, // Blue
  { name: 'Data', href: '/data-engineering', color: 'hover:border-[#10B981] hover:text-[#10B981]' }, // Green
  { name: 'Cloud', href: '/cloud-engineering', color: 'hover:border-[#F59E0B] hover:text-[#F59E0B]' }, // Yellow/Orange
  { name: 'Software', href: '/custom-software-development', color: 'hover:border-[#EF4444] hover:text-[#EF4444]' }, // Red
  { name: 'UI/UX', href: '/uiux-design', color: 'hover:border-[#8B5CF6] hover:text-[#8B5CF6]' }, // Purple
  { name: 'QA', href: '/testing-qa', color: 'hover:border-[#EC4899] hover:text-[#EC4899]' }, // Pink
  { name: 'E-commerce', href: '/e-commerce', color: 'hover:border-[#06B6D4] hover:text-[#06B6D4]' }, // Cyan
];

export default function HeroBanner() {
  return (
    <section className="relative w-full bg-[#0F3B5C] overflow-hidden">
      {/* Background Gradient Effect - Simulating the top-left green glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#10B981] opacity-10 blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-5 lg:px-8 py-12 lg:py-20 relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 lg:gap-8">
          
          {/* LEFT COLUMN */}
          <div className="flex-1 max-w-2xl pt-4">
            <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.15] tracking-tight mb-10">
              Your Business,<br />
              Reimagined with AI.
            </h1>

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 mb-12">
              <div className="text-white space-y-1">
                <h2 className="text-xl font-bold">Top Rated Development Company</h2>
                <p className="text-[#D1D5DB] text-sm font-medium">
                  300+ Glowing 5-Star Reviews<br className="hidden sm:block" /> Across Top B2B Review Platforms
                </p>
              </div>

              {/* Rating Badges Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="relative w-[100px] aspect-[100/40]">
                  <img 
                    src={ASSETS.clutch} 
                    alt="Clutch Rating 4.8" 
                    className="object-contain object-left"
                  />
                </div>
                <div className="relative w-[100px] aspect-[100/40]">
                  <img 
                    src={ASSETS.g2} 
                    alt="G2 Rating 4.8" 
                    className="object-contain object-left"
                  />
                </div>
                <div className="relative w-[100px] aspect-[100/40]">
                  <img 
                    src={ASSETS.google} 
                    alt="Google Rating 4.6" 
                    className="object-contain object-left"
                  />
                </div>
                <div className="relative w-[100px] aspect-[100/40]">
                  <img 
                    src={ASSETS.goodfirms} 
                    alt="Goodfirms Rating 4.8" 
                    className="object-contain object-left"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8">
            <Button  variant='solid' size="lg" iconPosition="right"  bgColor={"primary"}>
                Get Your Free Consultation
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Button>
            </div>
          </div>

          {/* Vertical Divider (Desktop Only) */}
          <div className="hidden lg:block w-px bg-white/20 self-stretch mx-4 border-l border-dashed border-white/30 h-auto min-h-[400px]"></div>

          {/* RIGHT COLUMN */}
          <div className="flex-none w-full lg:w-[340px] xl:w-[380px] pt-2">
            
            {/* Context Heading */}
            <div className="text-white text-lg font-medium mb-6 flex flex-wrap items-center gap-x-2 gap-y-1">
              <div className="flex flex-col items-start group cursor-pointer">
                <span>Project Based</span>
                <span className="h-[3px] w-full bg-[#FF6B35] mt-0.5 rounded-full"></span>
              </div>
              <span className="text-[#D1D5DB]">And</span>
              <div className="flex flex-col items-start group cursor-pointer">
                <span>Dedicated Teams</span>
                <span className="h-[3px] w-full bg-[#10B981] mt-0.5 rounded-full"></span>
              </div>
              <span className="text-[#D1D5DB]">For:</span>
            </div>

            {/* Service Category Pills */}
            <nav className="flex flex-col space-y-3">
              {SERVICE_LINKS.map((link) => (
                <Button
                  key={link.name}
                  onClick={() => window.location.href = link.href}
                  variant='outline'
                  size="md"
                  bgColor="secondary"
                >
                  <span className="font-medium text-[15px]">{link.name}</span>
                  <ArrowRight className="w-4 h-4 text-current transition-transform duration-300 group-hover:translate-x-1 opacity-80" />
                </Button>
              ))}
            </nav>

          </div>

        </div>
      </div>
    </section>
  );
}