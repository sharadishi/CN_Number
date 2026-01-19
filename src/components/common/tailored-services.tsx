import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface Service {
  title: string;
  description: string;
  icon: string;
  alt: string;
}

const services: Service[] = [
  {
    title: "Digital Engineering",
    description: "Custom software development, web development, mobile app development, and quality assurance, leveraging the latest technologies and frameworks.",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/tailored-services-icon1-32.svg",
    alt: "Digital Engineering Icon"
  },
  {
    title: "Cloud Engineering",
    description: "Expertise in cloud migration, cloud infrastructure management, and serverless technologies to optimise your cloud strategy.",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/tailored-services-icon2-33.svg",
    alt: "Cloud Engineering Icon"
  },
  {
    title: "Data Engineering and Analytics",
    description: "From data integration to predictive analytics, we turn data into actionable insights.",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/tailored-services-icon3-34.svg",
    alt: "Data Engineering and Analytics Icon"
  },
  {
    title: "AI/ML/GenAI",
    description: "We harness the power of AI and machine learning to create intelligent, automated systems that add value to your business.",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/tailored-services-icon4-35.svg",
    alt: "AI/ML/GenAI Icon"
  },
  {
    title: "UI/UX Design",
    description: "Our design team focuses on creating engaging user experiences, ensuring your customers remain at the heart of your digital solutions.",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/tailored-services-icon5-36.svg",
    alt: "UI/UX Design Icon"
  },
  {
    title: "Emerging Tech",
    description: "We’re always ahead, exploring and implementing solutions in AR/VR and blockchain technologies to keep you at the forefront of innovation.",
    icon: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/6cc84427-1961-49f6-bb4f-70a604f376f9-capitalnumbers-com/assets/svgs/tailored-services-icon6-37.svg",
    alt: "Emerging Tech Icon"
  }
];

export default function TailoredServices() {
  return (
    <section className="bg-[#F5F5F5] py-16 md:py-24 font-sans text-[#1A1A1A]">
      <div className="container mx-auto px-6 lg:px-10 max-w-[1280px]">
        
        {/* Section Heading */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-[36px] font-bold leading-tight md:leading-[1.3] text-[#1A1A1A]">
            Tailored Services for Your Digital Success
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-white border border-[#E0E0E0] rounded-[6px] p-8 hover:-translate-y-1 hover:shadow-[0px_8px_16px_rgba(0,0,0,0.15)] transition-all duration-300 ease-in-out group flex flex-col items-start h-full"
            >
              <div className="mb-6">
                <img
                  src={service.icon}
                  alt={service.alt}
                  width={54}
                  height={54}
                  className="w-[48px] h-[48px] md:w-[54px] md:h-[54px] object-contain"
                />
              </div>
              <h3 className="text-xl md:text-[22px] font-semibold mb-3 text-[#1A1A1A] group-hover:text-[#FF6633] transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-[15px] md:text-[16px] leading-[1.6] text-[#333333]">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="mt-12 md:mt-16 flex justify-center">
          <Link 
            href="/our-services" 
            className="inline-flex items-center justify-center bg-[#FF6633] hover:bg-[#E55A1F] text-white text-[16px] font-semibold py-4 px-10 rounded-[4px] transition-all duration-300 gap-2 group"
          >
            Discover Our Services
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}