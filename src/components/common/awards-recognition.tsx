"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Award {
  id: string;
  title: string;
  imageSrc: string;
  year: string;
  isAsset?: boolean;
}

const awardsData: Record<string, Award[]> = {
  "2024-25": [
    {
      id: "a1",
      title: "Clutch Global Leaders 2024",
      imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/clutch-champion-2024-46.svg",
      year: "2024-25",
      isAsset: true
    },
    {
      id: "a2",
      title: "NASSCOM SME Inspire 2025",
      imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/images/nasscom-sme-inspire-2025-4.png",
      year: "2024-25",
      isAsset: true
    },
    {
      id: "a3",
      title: "Times Business Awards 2025",
      imageSrc: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/times-business-awards-2025-white-74.svg",
      year: "2024-25",
      isAsset: true
    },
    {
      id: "a4",
      title: "Top Global B2B Companies 2024",
      imageSrc: "/placeholder-award.svg",
      year: "2024-25",
      isAsset: false
    },
    {
       id: "a5",
       title: "Best Tech Brands 2025",
       imageSrc: "/placeholder-award.svg",
       year: "2024-25",
       isAsset: false
    }
  ],
  "2023": [
    {
      id: "b1",
      title: "The Economic Times India's Growth Champions 2023",
      imageSrc: "/placeholder-award.svg",
      year: "2023",
      isAsset: false
    },
    {
      id: "b2",
      title: "Clutch Champion Awards 2023",
      imageSrc: "/placeholder-award.svg",
      year: "2023",
      isAsset: false
    },
    {
      id: "b3",
      title: "Clutch Global Leaders 2023",
      imageSrc: "/placeholder-award.svg",
      year: "2023",
      isAsset: false
    },
    {
      id: "b4",
      title: "GoodFirms: Trusted Choice Awards 2023",
      imageSrc: "/placeholder-award.svg",
      year: "2023",
      isAsset: false
    },
    {
      id: "b5",
      title: "Manifest Global Awards 2023",
      imageSrc: "/placeholder-award.svg",
      year: "2023",
      isAsset: false
    }
  ],
  "2022": [
    {
        id: "c1",
        title: "G2 Best Software Development Company 2022",
        imageSrc: "/placeholder-award.svg",
        year: "2022",
        isAsset: false
    },
    {
        id: "c2",
        title: "Dun & Bradstreet Leading SMEs of India 2022",
        imageSrc: "/placeholder-award.svg",
        year: "2022",
        isAsset: false
    },
    {
        id: "c3",
        title: "ISO 9001 & 27001",
        imageSrc: "/placeholder-award.svg",
        year: "2022",
        isAsset: false
    },
    {
        id: "c4",
        title: "The economic times Promising Brand 2022",
        imageSrc: "/placeholder-award.svg",
        year: "2022",
        isAsset: false
    }
  ],
  "2021": [
     {
        id: "d1",
        title: "Bengal Entrepreneurship Conclave and Awards 2021",
        imageSrc: "/placeholder-award.svg",
        year: "2021",
        isAsset: false
    },
    {
        id: "d2",
        title: "The Economic Times India's Growth Champions 2021",
        imageSrc: "/placeholder-award.svg",
        year: "2021",
        isAsset: false
    },
    {
        id: "d3",
        title: "CNBC TV-18 Most Trusted Brands India 2021",
        imageSrc: "/placeholder-award.svg",
        year: "2021",
        isAsset: false
    },
    {
        id: "d4",
        title: "World HRD Congress, Best Employer Brand in 2021",
        imageSrc: "/placeholder-award.svg",
        year: "2021",
        isAsset: false
    }
  ]
};

const years = ["2024-25", "2023", "2022", "2021"];

function AwardsTabs() {
  const [activeTab, setActiveTab] = useState("2024-25");
  const [startIndex, setStartIndex] = useState(0);
  const itemsPerPage = 4;

  const handleTabChange = (year: string) => {
    setActiveTab(year);
    setStartIndex(0);
  };

  const currentAwards = awardsData[activeTab] || [];
  const maxIndex = Math.max(0, currentAwards.length - itemsPerPage);

  const nextSlide = () => {
    if (startIndex < maxIndex) {
      setStartIndex((prev) => Math.min(prev + 1, maxIndex));
    }
  };

  const prevSlide = () => {
    if (startIndex > 0) {
      setStartIndex((prev) => Math.max(prev - 1, 0));
    }
  };

  return (
    <div className="w-full">
      <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4 mb-10 border-b border-gray-200">
        {years.map((year) => (
          <button
            key={year}
            onClick={() => handleTabChange(year)}
            className={`pb-3 px-1 text-lg font-medium transition-all duration-300 relative ${
              activeTab === year
                ? "text-[#1A1A1A] font-semibold"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            {year}
            {activeTab === year && (
              <span className="absolute bottom-0 left-0 w-full h-[3px] bg-[#4A90E2] rounded-t-sm" />
            )}
          </button>
        ))}
      </div>

      <div className="relative group">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {currentAwards.slice(startIndex, startIndex + itemsPerPage).map((award, index) => (
            <AwardCard key={`${award.id}-${index}`} award={award} />
          ))}
        </div>

        {currentAwards.length > itemsPerPage && (
          <>
            <button
              onClick={prevSlide}
              disabled={startIndex === 0}
              className={`absolute top-1/2 -left-4 md:-left-12 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:bg-gray-50 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-sm ${
                startIndex === 0 ? "text-gray-300" : "text-[#1A1A1A]"
              }`}
              aria-label="Previous awards"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              disabled={startIndex >= maxIndex}
              className={`absolute top-1/2 -right-4 md:-right-12 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center border border-gray-200 bg-white shadow-sm transition-all duration-200 hover:bg-gray-50 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-sm ${
                startIndex >= maxIndex ? "text-gray-300" : "text-[#1A1A1A]"
              }`}
              aria-label="Next awards"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}

function AwardCard({ award }: { award: Award }) {
  const isTimesAward = award.title.includes("Times Business Awards");

  return (
    <div className="bg-white border border-[#E0E0E0] rounded-lg p-6 flex flex-col items-center justify-center text-center h-[240px] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group">
      <div className="h-[120px] w-full flex items-center justify-center mb-4 relative">
        {award.isAsset ? (
           <div className={`relative w-full h-full flex items-center justify-center ${isTimesAward ? "p-4" : ""}`}>
             <img
              src={award.imageSrc}
              alt={award.title}
              width={160}
              height={120}
              className={`max-w-full max-h-full object-contain ${
                isTimesAward ? "max-h-[90px]" : ""
              }`}
            />
           </div>
        ) : (
          <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center text-gray-300">
             <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
               <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
               <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
               <path d="M4 22h16" />
               <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
               <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
               <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
             </svg>
          </div>
        )}
      </div>
      <h5 className="text-[#1A1A1A] text-sm font-semibold leading-relaxed line-clamp-2 px-2">
        {award.title}
      </h5>
    </div>
  );
}

export default function AwardsRecognition() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-10 ">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1A1A1A] mb-4">
            Awards & Recognition
          </h2>
        </div>
        <AwardsTabs />
      </div>
    </section>
  );
}
