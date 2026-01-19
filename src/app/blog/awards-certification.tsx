import React from 'react';
import Image from 'next/image';

const AwardsCertification: React.FC = () => {
  const awards = [
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/svgs/ft-award-2024-2.svg",
      alt: "Financial Times High-Growth Companies Asia-Pacific 2024",
      width: 154,
      height: 70,
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/clutch-global-2024-11.png",
      alt: "Clutch Global Spring 2024",
      width: 110,
      height: 110,
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/svgs/btb-2024-3.svg",
      alt: "Best Tech Brands 2024",
      width: 77,
      height: 110,
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/clutch-champion-2024-12.png",
      alt: "Clutch Champion Spring 2024",
      width: 110,
      height: 110,
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/svgs/soc2-logo-4.svg",
      alt: "SOC 2 Type II Certified",
      width: 80,
      height: 110,
    }
  ];

  return (
    <section className="bg-canvas py-[60px] md:py-[80px] border-t border-border">
      <div className="container mx-auto px-[15px]">
        <div className="text-center mb-[45px] md:mb-[65px]">
          <h3 className="font-display text-[22px] md:text-[24px] font-semibold text-text-heading leading-[1.2] tracking-normal">
            Recent Awards & Certifications
          </h3>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-[20px] md:gap-x-[30px] gap-y-[45px] items-center justify-items-center mx-auto">
          {awards.map((award, index) => (
            <div 
              key={index} 
              className="flex justify-center items-center w-full px-2"
            >
              <div className="relative flex items-center justify-center transition-all duration-300 hover:scale-105">
                <img
                  src={award.src}
                  alt={award.alt}
                  width={award.width}
                  height={award.height}
                  className="max-h-[80px] md:max-h-[105px] w-auto object-contain"
                  loading="lazy"
                  // unoptimized={award.src.endsWith('.svg')}
                />
              </div>
            </div>
          ))}
        </div>
        
        {/* Placeholder row for visual consistency with the 2-row layout in screenshots if needed, 
            but omitting as per guidelines since assets for the second row are not provided. */}
      </div>
    </section>
  );
};

export default AwardsCertification;