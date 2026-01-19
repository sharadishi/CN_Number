"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '../ui/button';
import { ArrowRight } from 'lucide-react';

export default function CustomerReviews() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(2);

  const assets = {
    stars: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/custom-review-tittle-star-73.svg",
    badges: [
      { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/award-logo-1-74.svg", alt: "Google 5 Star Rating" },
      { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/clutch-champion-2024-76.svg", alt: "Clutch Champion 2024" },
      { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/award-logo-3-77.svg", alt: "GoodFirms" },
      { src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/g2-2024-75.svg", alt: "G2 Badge" },
    ],
    quote: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/quote-78.svg",
  };

  const testimonials = [
    {
      id: 1,
      text: "They're very willing to assemble the team that we ask for if we have certain preferences.",
      author: "James Burke",
      role: "Managing Partner",
      company: "Consensus Interactive",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/icons/1516174963776-6.jpeg"
    },
    {
      id: 2,
      text: "The workflow between our team and theirs was excellent.",
      author: "Emily Nyaz",
      role: "VP of Operations",
      company: "Up Trending",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/icons/1517760110126-7.jpeg"
    },
    {
      id: 3,
      text: "They invest in the success of their clients which makes them flexible in accomodating the needs of growing companies.",
      author: "Judy Shapiro",
      role: "CEO",
      company: "engageSimply",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/icons/1558534642083-8.jpeg"
    },
    {
      id: 4,
      text: "Their willingness to be flexible impressed us the most.",
      author: "Jon Kayser",
      role: "Owner",
      company: "Insite Marketing Source",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/icons/marcello-min-9.jpg"
    },
    {
      id: 5,
      text: "They respond so quickly to thoughts and always try to do the best they can.",
      author: "Marcello Rongione",
      role: "CEO",
      company: "Company Name", 
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/icons/marcello-min-9.jpg"
    },
    {
      id: 6,
      text: "Capital Numbers is very easy to deal with, quick, and cost-effective.",
      author: "Richard Harper",
      role: "Director",
      company: "Business Ltd",
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/icons/1516174963776-6.jpeg"
    }
  ];

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(1);
      }
    };
    
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = testimonials.length - itemsPerPage;

  const handleNext = () => {
    setActiveIndex(current => current >= maxIndex ? 0 : current + 1);
  };

  const handlePrev = () => {
    setActiveIndex(current => current <= 0 ? maxIndex : current - 1);
  };

  return (
    <section className="bg-[#F9F9F9] py-16 lg:py-24 overflow-hidden font-body">
      <div className="container mx-auto px-4 xl:">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          <div className="col-span-1 lg:col-span-4 flex flex-col items-start gap-6">
            <div className="flex flex-col gap-4">
              <div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={assets.stars} 
                  alt="5 Stars" 
                  width={150} 
                  height={30} 
                  className="h-8 w-auto object-contain"
                />
              </div>

              <h2 className="text-[32px] md:text-[40px] leading-[1.2] font-bold text-[#1F2937] font-display">
                300+ Glowing Customer Reviews
              </h2>

              <p className="text-[18px] leading-[1.6] text-[#1F2937] font-normal max-w-md">
                97 out of 100 Clients Have Given Us a Five Star Rating on Google & Clutch
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4 w-full max-w-[400px]">
              {assets.badges.map((badge, idx) => (
                <div key={idx} className="flex items-center justify-start">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={badge.src} 
                    alt={badge.alt} 
                    width={140} 
                    height={80} 
                    className="h-16 w-auto object-contain" 
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-1 lg:col-span-8 flex flex-col justify-between">
            <div className="relative overflow-hidden w-full px-1">
              <div 
                className="flex transition-transform duration-500 ease-out"
                style={{ transform: `translateX(-${activeIndex * (100 / itemsPerPage)}%)` }}
              >
                {testimonials.map((item) => (
                  <div 
                    key={item.id} 
                    className="flex-shrink-0 w-full lg:w-1/2 px-3 lg:px-4 box-border"
                  >
                    <div className="bg-white border border-gray-200 rounded-lg p-8 h-full flex flex-col shadow-[0_4px_6px_-1px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_15px_-3px_rgba(0,0,0,0.05)] transition-shadow duration-300">
                      
                      <div className="mb-6">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img 
                          src={assets.quote} 
                          alt="Quote" 
                          width={40} 
                          height={40} 
                          className="w-10 h-10 opacity-80"
                        />
                      </div>

                      <blockquote className="flex-grow mb-8">
                        <p className="text-[18px] leading-[1.6] font-medium text-[#1F2937] italic">
                          &ldquo;{item.text}&rdquo;
                        </p>
                      </blockquote>

                      <div className="flex items-center gap-4 mt-auto">
                        <div className="relative w-12 h-12 flex-shrink-0">
                          <img
                            src={item.image}
                            alt={item.author}
                            className="rounded-full object-cover"
                            sizes="48px"
                          />
                        </div>
                        <div className="flex flex-col">
                          <span className="font-bold text-[#1F2937] text-[16px] leading-tight">
                            {item.author}
                          </span>
                          <span className="text-[14px] text-[#6B7280] leading-tight mt-1">
                            {item.role}, <span className="text-[#1F2937] opacity-80">{item.company}</span>
                          </span>
                        </div>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between mt-10 px-4 gap-6 sm:gap-0">
              <div className="flex items-center gap-4">
                <button 
                  onClick={handlePrev}
                  className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-white hover:text-[#FF6B35] hover:border-[#FF6B35] transition-all duration-300 focus:outline-none bg-transparent group"
                  aria-label="Previous Review"
                >
                  <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    className="transform rotate-180"
                  >
                    <path d="M5 12h14" />
                    <path d="M12 5l7 7-7 7" />
                  </svg>
                </button>
                <button 
                  onClick={handleNext}
                  className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-white hover:text-[#FF6B35] hover:border-[#FF6B35] transition-all duration-300 focus:outline-none bg-transparent group"
                  aria-label="Next Review"
                >
                  <svg 
                    width="24" 
                    height="24" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    stroke="currentColor" 
                    strokeWidth="2" 
                    strokeLinecap="round" 
                    strokeLinejoin="round"
                  >
                    <path d="M5 12h14" />
                    <path d="M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <Button
                // href="/success-stories" 
                variant='solid' size="lg" iconPosition="right"  bgColor="primary"
              >
                Join Our Success Stories
                <ArrowRight className="size-5" />
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
