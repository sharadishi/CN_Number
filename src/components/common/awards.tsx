import Image from 'next/image';

/**
 * AwardsSection Component
 * Clones the "Recent Awards & Certifications" section with pixel-perfect accuracy.
 * Features a horizontal row of industry logos against a white background.
 */
const AwardsSection = () => {
  const awards = [
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/1d413a82-d756-4a4d-af72-101a0ac64990-capitalnumbers-com/assets/images/nasscom-sme-inspire-2025-14.png",
      alt: "Nasscom SME Inspire 2025",
      width: 90,
      height: 90,
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/1d413a82-d756-4a4d-af72-101a0ac64990-capitalnumbers-com/assets/svgs/times-business-awards-2025-12.svg",
      alt: "Times Business Awards 2025",
      width: 106,
      height: 90,
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/1d413a82-d756-4a4d-af72-101a0ac64990-capitalnumbers-com/assets/svgs/clutch-1000-2024-13.svg",
      alt: "Clutch 1000 2024",
      width: 90,
      height: 90,
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/1d413a82-d756-4a4d-af72-101a0ac64990-capitalnumbers-com/assets/svgs/btb-2025-14.svg",
      alt: "Best Tech Brands 2025",
      width: 82,
      height: 82,
    },
    {
      src: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/1d413a82-d756-4a4d-af72-101a0ac64990-capitalnumbers-com/assets/svgs/dun-bradstreet-15.svg",
      alt: "Dun & Bradstreet Leading SMEs of India",
      width: 156,
      height: 52,
    },
  ];

  return (
    <section className="bg-white py-[80px] w-full">
      <div className="container mx-auto  px-[15px]">
        {/* Section Heading */}
        <h2 className="text-[36px] font-semibold text-[#2D2D2D] text-center mb-[50px] font-montserrat leading-[1.3]">
          Recent Awards & Certifications
        </h2>

        {/* Logos Container */}
        <div className="flex flex-wrap justify-center items-center gap-x-[40px] gap-y-[30px] md:gap-x-[60px] lg:gap-x-[80px]">
          {awards.map((award, index) => (
            <div 
              key={index} 
              className="flex items-center justify-center transition-opacity duration-300 hover:opacity-80"
            >
              <img
                src={award.src}
                alt={award.alt}
                width={award.width}
                height={award.height}
                className="h-auto object-contain"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AwardsSection;