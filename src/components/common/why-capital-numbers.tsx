import Image from 'next/image';
import { ArrowRight, Trophy } from 'lucide-react';

export default function WhyCapitalNumbers() {
  const features = [
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/why-capital-icon1-40.svg",
      title: "Innovation at the Core",
      description: "We invest in the future, staying ahead with cutting-edge technology and trends.",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/why-capital-icon2-41.svg",
      title: "Unmatched Security and Compliance",
      description: "With ISO certifications, we guarantee the security and integrity of your data.",
    },
    {
      icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/why-capital-icon3-42.svg",
      title: "Client-Centric Partnership",
      description: "We believe in building lasting relationships based on trust, transparency, and mutual success.",
    },
    {
      // Fallback to Lucide icon since 4th asset was not provided in the list
      iconComponent: <Trophy className="w-12 h-12 text-[#1A1A1A]" strokeWidth={1} />,
      title: "Global Recognition",
      description: "Our accolades speak to our commitment to excellence, innovation, and growth in the digital domain.",
    },
  ];

  return (
    <section className="bg-[#2B5B8F] py-[80px] font-sans">
      <div className="container mx-auto px-6 md:px-10 ">
        {/* Section Header */}
        <div className="text-center mb-[50px] md:mb-[60px]">
          <h2 className="text-white text-[32px] md:text-[36px] font-bold leading-[1.3] mb-4">
            Why Capital Numbers?
          </h2>
          <p className="text-white text-[16px] md:text-[18px] leading-[1.6] max-w-[900px] mx-auto opacity-100 font-normal">
            We understand your needs and connect you with the perfect talent. From the first
            call to integrating our staff into your projects, we're with you every step.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-[4px] h-full flex flex-col items-start text-left shadow-sm hover:-translate-y-1 transition-transform duration-300"
            >
              <div className="mb-6 flex-shrink-0">
                {feature.icon ? (
                  <img
                    src={feature.icon}
                    alt={feature.title}
                    width={48}
                    height={48}
                    className="w-12 h-12 object-contain"
                  />
                ) : (
                  feature.iconComponent
                )}
              </div>
              <h3 className="text-[#1A1A1A] text-[20px] font-bold leading-[1.3] mb-3">
                {feature.title}
              </h3>
              <p className="text-[#1A1A1A] text-[15px] leading-[1.6] font-normal">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center">
          <a
            href="#"
            className="inline-flex items-center justify-center bg-[#FF6633] hover:bg-[#E55A1F] text-white text-[16px] font-semibold py-4 px-8 rounded-[4px] transition-colors duration-300 gap-2 group"
          >
            Learn What Sets Us Apart
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}