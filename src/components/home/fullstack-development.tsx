import Image from 'next/image';
import Link from 'next/link';
import { Layers, ArrowRight } from 'lucide-react';
import { Button } from '../ui/button';

const technologies = [
  { name: 'Full-stack', icon: 'lucide-layers' },
  { name: 'Web', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/web-icon-27.svg' },
  { name: 'Cloud', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/cloud-icon-28.svg' },
  { name: 'Frontend', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/frontend-icon-29.svg' },
  { name: 'Mobile', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/mobile-icon-30.svg' },
  { name: 'Shopify', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/shopify-icon-31.svg' },
  { name: 'ReactJS', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/react-icon-32.svg' },
  { name: 'WordPress', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/wordpress-icon-33.svg' },
  { name: 'Backend', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/backend-icon-34.svg' },
  { name: 'BI', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/bi-icon-35.svg' },
  { name: 'Java', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/java-icon-36.svg' },
  { name: '.NET', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/net-core-icon-37.svg' },
  { name: 'Python', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/python-icon-38.svg' },
  { name: 'UI/UX', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/ui-ux-icon-39.svg' },
  { name: 'AI/ML', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/ai-icon-40.svg' },
  { name: 'Open AI', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/open-ai-icon-41.svg' },
  { name: 'Data Engineering', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/data-engineering-icon-42.svg' },
  { name: 'AWS', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/aws-43.svg' },
  { name: 'Magento', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/megento-icon-44.svg' },
  { name: 'Flutter', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/flutter-icon-45.svg' },
  { name: 'PHP', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/php-icon-46.svg' },
  { name: 'AR/VR', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/vr-icon-47.svg' },
  { name: 'Blockchain', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/blockchain-icon-48.svg' },
  { name: 'QA', icon: 'https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/qa-icon-49.svg' },
];

export default function FullStackDevelopment() {
  return (
    <section className="py-20 bg-[#ffffff] text-gray-900 border-t border-gray-100/50">
      <div className="container mx-auto px-4 md:px-8 ">
        {/* Header Section */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-[40px] font-bold text-[#1F2937] leading-[1.2] tracking-tight mb-3">
            Design. Develop. Maintain. Scale.
            <span className="block mt-1">Your Full-Stack Development Partner</span>
          </h2>
          <p className="text-[#10B981] font-semibold text-lg md:text-xl max-w-3xl mx-auto mt-4 tracking-tight">
            500+ Team of Experts Skilled in 50+ Cutting-Edge Technologies
          </p>
        </div>

        {/* Technology Badges Grid */}
        <div className="flex flex-wrap justify-center gap-[14px] md:gap-[18px] max-w-[1100px] mx-auto mb-16">
          {technologies.map((tech, index) => (
            <div
              key={index}
              className="group flex items-center gap-3 bg-white border border-[#D1D5DB] rounded-lg px-5 py-3 md:px-6 md:py-3.5 hover:shadow-md hover:border-[#10B981] transition-all duration-300 transform hover:-translate-y-1 cursor-default select-none min-w-[140px] md:min-w-[auto]"
            >
              <div className="relative w-6 h-6 flex-shrink-0 flex items-center justify-center text-[#1F2937]/80 group-hover:text-[#10B981] transition-colors">
                {tech.icon === 'lucide-layers' ? (
                  <Layers className="w-5 h-5" strokeWidth={1.5} />
                ) : (
                  <img
                    src={tech.icon}
                    alt={`${tech.name} icon`}
                    width={24}
                    height={24}
                    className="w-full h-full object-contain"
                  />
                )}
              </div>
              <span className="text-[15px] font-medium text-[#374151] whitespace-nowrap">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
          <Button
            // onClick={() => window.location.href = "/get-quote"}
            variant='solid' size="lg" iconPosition="right"  bgColor={"primary"}
          >
            Get A Quote
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            // onClick={() => window.location.href = "/technologies"}
            variant='outline' size="lg" iconPosition="right"  bgColor='secondary'
          >
            See All Technologies
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}