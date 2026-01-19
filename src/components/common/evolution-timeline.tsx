"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

const milestones = [
  {
    id: '2012',
    year: '2012',
    title: '2012',
    description: "The journey began, specialising in WordPress and Magento, planting our roots in the digital solution space.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/picture-2012-16.jpg"
  },
  {
    id: '2013-2014',
    year: '2013-2014',
    title: '2013-2014',
    description: "Our swift expansion into web, mobile, and e-commerce solutions doubled our team and marked significant revenue growth.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/picture-2013-17.jpg"
  },
  {
    id: '2015-2016',
    year: '2015-2016',
    title: '2015-2016',
    description: "Stepping onto the global stage with operations in the US and Australia, our team reached 100+, showcasing our expanding global footprint.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/picture-2015-18.jpg"
  },
  {
    id: '2018',
    year: '2018',
    title: '2018',
    description: "Celebrating ISO 9001 Certification and the inauguration of our state-of-the-art Kolkata facility as we reached new financial milestones.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/picture-2018-19.jpg"
  },
  {
    id: '2019-2020',
    year: '2019-2020',
    title: '2019-2020',
    description: "Gaining recognition as a digital solutions leader, celebrated with numerous awards and a growing team of 250+ professionals.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/picture-2019-20.jpg"
  },
  {
    id: '2021-2023',
    year: '2021-2023',
    title: '2021-2023',
    description: "Strategic partnerships and launching AI/ML services, with our team swelling to 500+, highlighting our relentless innovation.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/picture-2021-21.jpg"
  },
  {
    id: '2024',
    year: '2024',
    title: '2024',
    description: "Transitioning to a public limited company and achieving SOC 2 Type II Certification, embarking on a new chapter of security and trust. Achieved 100 Cr revenue.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/picture-2024-22.jpg"
  },
  {
    id: '2025',
    year: '2025',
    title: '2025',
    description: "Launched development center in Gurgaon, expanded with Netherlands office, and successfully went public on the BSE.",
    image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/picture-2025-23.jpg"
  }
];

export default function EvolutionTimeline() {
  const [activeId, setActiveId] = useState(milestones[0].id);

  const activeMilestone = milestones.find((m) => m.id === activeId) || milestones[0];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 md:px-10 max-w-[1280px]">
        <div className="mb-14 text-center">
          <h3 className="text-[#1FBC6E] font-bold text-xl md:text-2xl mb-4">
            Our Evolution
          </h3>
          <h2 className="text-[#1A1A1A] font-bold text-3xl md:text-4xl lg:text-[42px] leading-tight mb-4">
            A Decade of Driving Digital Excellence
          </h2>
          <p className="text-[#666666] text-base md:text-lg">
            2012-2025: From Humble Beginnings to Global Influence
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          <div className="relative flex-shrink-0 lg:w-1/4">
            <div className="absolute left-[7px] top-2 bottom-2 w-[2px] bg-[#E0E0E0] md:left-[7px]"></div>
            
            <ul className="relative space-y-8">
              {milestones.map((milestone) => {
                const isActive = activeId === milestone.id;
                
                return (
                  <li 
                    key={milestone.id} 
                    className="group relative pl-8 cursor-pointer"
                    onClick={() => setActiveId(milestone.id)}
                  >
                    <div 
                      className={`absolute left-0 top-1.5 h-4 w-4 rounded-full border-2 transition-colors duration-300 z-10 ${
                        isActive 
                          ? 'border-[#4A90E2] bg-[#4A90E2]' 
                          : 'border-[#CCCCCC] bg-white group-hover:border-[#4A90E2]'
                      }`} 
                    />
                    
                    <span 
                      className={`text-lg font-medium transition-colors duration-300 ${
                        isActive 
                          ? 'text-[#4A90E2] font-bold' 
                          : 'text-[#666666] group-hover:text-[#4A90E2]'
                      }`}
                    >
                      {milestone.year}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex-grow lg:w-3/4">
            <div className="flex flex-col md:flex-row gap-10 items-start">
              <div className="md:w-1/2 lg:w-5/12 pt-2 animate-fade-in">
                <h3 className="text-3xl font-bold text-[#1A1A1A] mb-6">
                  {activeMilestone.title}
                </h3>
                <p className="text-[#1A1A1A] text-lg leading-relaxed">
                  {activeMilestone.description}
                </p>
              </div>

              <div className="md:w-1/2 lg:w-7/12 w-full">
                <div className="relative w-full aspect-[4/3] md:aspect-[3/2] rounded-lg overflow-hidden shadow-sm border border-[#f0f0f0]">
                  <img
                    src={activeMilestone.image}
                    alt={`${activeMilestone.year} milestone`}
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
                    // priority={true}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <button className="inline-flex items-center justify-center bg-[#FF6633] hover:bg-[#E55A1F] text-white font-semibold py-4 px-8 rounded opacity-100 transition-all duration-300 shadow-sm hover:translate-y-[-2px] hover:shadow-md">
            Explore Our Milestones
            <ArrowRight className="ml-2 w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
